import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_VOICES = new Set(['Charon', 'Fenrir', 'Puck']);
const MAX_TEXT_LENGTH = 5500;
const CACHE_LIMIT = 40;

// Audio TTS requires apiVersion: "v1beta"
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const TTS_MODELS = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'] as const;
const audioCache = new Map<string, string>();
const modelCooldownUntil = new Map<string, number>();

function parseRetryAfterSeconds(message: string): number {
  const match = message.match(/retry in\s+(?:(\d+)h)?\s*(?:(\d+)m)?\s*(?:(\d+)s)?/i);
  if (match) {
    const h = Number(match[1] || 0);
    const m = Number(match[2] || 0);
    const s = Number(match[3] || 0);
    const total = h * 3600 + m * 60 + s;
    if (total > 0) return Math.min(86400, Math.max(60, total));
  }
  return 900; // default 15 minutes
}

function setCachedAudio(key: string, base64Wav: string): void {
  if (audioCache.has(key)) {
    audioCache.delete(key);
  }
  audioCache.set(key, base64Wav);
  if (audioCache.size > CACHE_LIMIT) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) {
      audioCache.delete(oldestKey);
    }
  }
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/tts', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          fallback: 'browser',
          code: 'NO_API_KEY',
          retryAfterSeconds: 300,
        });
      }

      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const requestedVoice = typeof req.body?.voice === 'string' ? req.body.voice : 'Charon';
      const voice = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : 'Charon';

      if (!rawText) {
        return res.status(400).json({ error: 'Please provide text to narrate.' });
      }

      // Clean inline verse digits so the narrator speaks naturally without reading numbers aloud
      const speakableText = rawText
        .replace(/(^|\s)(\d{1,3})([A-Za-z“"‘'])/g, '$1$3')
        .replace(/(^|\n)\s*\d{1,3}[.):\s]+/g, '$1')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, MAX_TEXT_LENGTH);

      if (!speakableText) {
        return res.status(400).json({ error: 'No readable text found to narrate.' });
      }

      const cacheKey = `${voice}::${speakableText}`;
      const cached = audioCache.get(cacheKey);
      if (cached) {
        return res.json({
          audioBase64: cached,
          mimeType: 'audio/wav',
          voice,
          cached: true,
        });
      }

      let shortestRetrySec = 900;
      let sawRateLimit = false;
      let sawAuthError = false;
      const now = Date.now();

      for (const model of TTS_MODELS) {
        const until = modelCooldownUntil.get(model) ?? 0;
        if (until > now) {
          sawRateLimit = true;
          shortestRetrySec = Math.min(shortestRetrySec, Math.ceil((until - now) / 1000));
          continue;
        }

        try {
          const interaction = await audioAi.interactions.create({
            model,
            input: [
              {
                type: 'text',
                text: speakableText,
                annotations: [
                  {
                    type: 'speech_metadata',
                    style:
                      'Warm, deep, expressive male scripture narrator and storyteller. Speak naturally with gentle pacing, subtle human warmth, calm reverence, and natural pauses between sentences—never rushed, flat, or robotic.',
                  },
                ],
              },
            ],
            response_format: { type: 'audio' },
            generation_config: {
              speech_config: [
                {
                  language: 'en-US',
                  voice,
                },
              ],
            },
            store: false,
          });

          const audio = interaction.output_audio;
          if (!audio?.data) {
            continue;
          }

          setCachedAudio(cacheKey, audio.data);

          return res.json({
            audioBase64: audio.data,
            mimeType: audio.mime_type || 'audio/wav',
            voice,
            model,
          });
        } catch (modelErr: unknown) {
          const message =
            modelErr instanceof Error ? modelErr.message : 'Unable to generate voice narration.';
          if (/429|RESOURCE_EXHAUSTED|Rate limit/i.test(message)) {
            sawRateLimit = true;
            const retryAfterSeconds = parseRetryAfterSeconds(message);
            modelCooldownUntil.set(model, Date.now() + retryAfterSeconds * 1000);
            shortestRetrySec = Math.min(shortestRetrySec, retryAfterSeconds);
            console.warn(
              `TTS quota reached for ${model}; cooling down for ${Math.ceil(retryAfterSeconds / 60)}m.`
            );
            continue;
          }
          if (/403|PERMISSION_DENIED|API_KEY_INVALID/i.test(message)) {
            sawAuthError = true;
            console.warn(`TTS auth error for ${model}:`, message);
            break;
          }
          console.warn(`TTS error for ${model}:`, message);
        }
      }

      if (sawAuthError) {
        return res.json({
          fallback: 'browser',
          code: 'AUTH_ERROR',
          retryAfterSeconds: 120,
        });
      }

      if (sawRateLimit) {
        return res.json({
          fallback: 'browser',
          code: 'RATE_LIMITED',
          retryAfterSeconds: Math.max(60, shortestRetrySec),
        });
      }

      return res.json({
        fallback: 'browser',
        code: 'UNAVAILABLE',
        retryAfterSeconds: 120,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to generate voice narration.';
      console.warn('TTS generation fallback:', message);
      return res.json({
        fallback: 'browser',
        code: 'UNAVAILABLE',
        retryAfterSeconds: 120,
      });
    }
  });

  const escapeHtmlAttr = (val: string): string =>
    val
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const resolveRequestOrigin = (req: express.Request): string => {
    const envUrl = process.env.APP_URL?.trim();
    if (envUrl && /^https?:\/\//i.test(envUrl)) {
      return envUrl.replace(/\/+$/, '');
    }
    const rawProto = (req.get('x-forwarded-proto') || req.protocol || 'https').split(',')[0].trim();
    const proto = rawProto === 'http' ? 'http' : 'https';
    const rawHost = (req.get('x-forwarded-host') || req.get('host') || 'localhost:3000').split(',')[0].trim();
    const host = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost) ? rawHost : 'localhost:3000';
    return `${proto}://${host}`;
  };

  const injectAbsoluteLinkIcons = (html: string, origin: string, reqPath: string): string => {
    const safeOrigin = origin.replace(/\/+$/, '');
    const cleanPath = reqPath.startsWith('/') ? reqPath : `/${reqPath}`;
    const pageUrl = escapeHtmlAttr(`${safeOrigin}${cleanPath}`);
    const absoluteIconUrl = escapeHtmlAttr(`${safeOrigin}/og-icon.jpg`);
    const metaTags =
      `    <link rel="canonical" href="${pageUrl}" />\n` +
      `    <meta property="og:url" content="${pageUrl}" />\n`;
    return html
      .replace(/content="\/og-icon\.jpg"/g, `content="${absoluteIconUrl}"`)
      .replace(/"image": "\/og-icon\.jpg"/g, `"image": "${absoluteIconUrl}"`)
      .replace('</head>', `${metaTags}  </head>`);
  };

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.get('*', async (req, res, next) => {
      const accept = req.headers.accept || '';
      const isHtmlRequest =
        accept.includes('text/html') &&
        !req.path.startsWith('/api/') &&
        !req.path.startsWith('/@') &&
        !req.path.startsWith('/src/') &&
        !req.path.startsWith('/node_modules/') &&
        !path.extname(req.path);
      if (!isHtmlRequest) {
        return next();
      }
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        const template = fs.readFileSync(indexPath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, template);
        const withIcons = injectAbsoluteLinkIcons(
          transformed,
          resolveRequestOrigin(req),
          req.path
        );
        res.status(200).set({ 'Content-Type': 'text/html' }).end(withIcons);
      } catch (err) {
        next(err);
      }
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        const html = fs.readFileSync(indexFile, 'utf-8');
        const withIcons = injectAbsoluteLinkIcons(
          html,
          resolveRequestOrigin(req),
          req.path
        );
        res.status(200).set({ 'Content-Type': 'text/html' }).end(withIcons);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Bible Adventures 66 server listening on http://localhost:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
