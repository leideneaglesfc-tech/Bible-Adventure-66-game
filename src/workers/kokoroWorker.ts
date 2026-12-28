interface KokoroGenerateResult {
  audio: Float32Array;
  sampling_rate?: number;
}

interface KokoroTTSInstance {
  generate: (text: string, options: { voice: string; speed?: number }) => Promise<KokoroGenerateResult>;
}

const KOKORO_CDN_URL = 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';

export type LocalMaleVoiceId = 'bm_george' | 'am_michael' | 'am_fenrir' | 'am_adam';
export type LocalFemaleVoiceId = 'af_heart' | 'af_bella' | 'bf_emma' | 'af_nova';
export type LocalVoiceId = LocalMaleVoiceId | LocalFemaleVoiceId;

interface WorkerSynthesizeMessage {
  type: 'synthesize';
  requestId: number;
  text: string;
  voice: LocalVoiceId;
  speed?: number;
}

interface WorkerPreloadMessage {
  type: 'preload';
}

interface WorkerCancelMessage {
  type: 'cancel';
  requestId?: number;
}

type WorkerInMessage = WorkerSynthesizeMessage | WorkerPreloadMessage | WorkerCancelMessage;

const MODEL_ID = 'onnx-community/Kokoro-82M-v1.0-ONNX';
const MALE_VOICE_IDS: LocalMaleVoiceId[] = ['bm_george', 'am_michael', 'am_fenrir', 'am_adam'];

let ttsPromise: Promise<KokoroTTSInstance> | null = null;
let ttsInstance: KokoroTTSInstance | null = null;
let activeCancelId = 0;

function formatMB(bytes: number): string {
  return (bytes / (1024 * 1024)).toFixed(1);
}

function sendProgress(progress: number, statusText: string) {
  self.postMessage({ type: 'progress', progress, statusText });
}

async function precacheMaleVoices(): Promise<void> {
  if (typeof caches === 'undefined') return;
  try {
    const cache = await caches.open('kokoro-voices');
    await Promise.all(
      MALE_VOICE_IDS.map(async (voiceId) => {
        const url = `https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/voices/${voiceId}.bin`;
        const hit = await cache.match(url);
        if (hit) return;
        const res = await fetch(url);
        if (res.ok) {
          await cache.put(url, res.clone());
        }
      })
    );
  } catch {
    // Non-fatal: kokoro-js fetches each voice on demand if caching fails
  }
}

async function ensureModelLoaded(): Promise<KokoroTTSInstance> {
  if (ttsInstance) return ttsInstance;
  if (ttsPromise) return ttsPromise;

  sendProgress(1, 'Connecting to voice server…');
  ttsPromise = (async () => {
    const { KokoroTTS } = (await import(/* @vite-ignore */ KOKORO_CDN_URL)) as {
      KokoroTTS: {
        from_pretrained: (
          modelId: string,
          opts: {
            dtype: string;
            device: string;
            progress_callback?: (info: {
              status?: string;
              file?: string;
              loaded?: number;
              total?: number;
            }) => void;
          }
        ) => Promise<KokoroTTSInstance>;
      };
    };
    const fileTotals = new Map<string, { loaded: number; total: number; done: boolean }>();
    let lastEmitAt = 0;
    let lastEmitPct = -1;
    let largestFile = '';

    const emitAggregate = (force = false) => {
      const now = performance.now();
      if (!force && now - lastEmitAt < 140) return;

      let loadedSum = 0;
      let totalSum = 0;
      let allDone = fileTotals.size > 0;
      let maxTotal = 0;
      fileTotals.forEach((v, file) => {
        loadedSum += v.loaded;
        totalSum += v.total;
        if (!v.done) allDone = false;
        if (v.total > maxTotal) {
          maxTotal = v.total;
          largestFile = file;
        }
      });

      if (totalSum <= 0) return;

      const rawPct = Math.min(95, Math.max(1, Math.round((loadedSum / totalSum) * 95)));
      if (!force && rawPct === lastEmitPct && now - lastEmitAt < 600) return;
      lastEmitAt = now;
      lastEmitPct = rawPct;

      if (allDone && maxTotal > 10_000_000) {
        sendProgress(96, 'Initializing WASM voice engine (10–30s)…');
      } else if (largestFile.endsWith('.onnx') && maxTotal > 1_000_000) {
        const entry = fileTotals.get(largestFile)!;
        const pct = Math.min(95, Math.max(1, Math.round((entry.loaded / entry.total) * 95)));
        sendProgress(
          pct,
          `Downloading Kokoro-82M (${formatMB(entry.loaded)} / ${formatMB(entry.total)} MB)…`
        );
      } else {
        sendProgress(rawPct, `Downloading voice files (${formatMB(loadedSum)} MB)…`);
      }
    };

    const instance = await KokoroTTS.from_pretrained(MODEL_ID, {
      dtype: 'q8',
      device: 'wasm',
      progress_callback: (info: {
        status?: string;
        file?: string;
        loaded?: number;
        total?: number;
      }) => {
        if (!info.file) return;
        const prev = fileTotals.get(info.file);
        if (info.status === 'initiate') {
          if (!prev) {
            fileTotals.set(info.file, { loaded: 0, total: 0, done: false });
          }
          return;
        }
        if (info.status === 'progress') {
          const total = Math.max(prev?.total ?? 0, info.total ?? 0);
          const loaded = Math.min(total || Number.MAX_SAFE_INTEGER, Math.max(prev?.loaded ?? 0, info.loaded ?? 0));
          fileTotals.set(info.file, { loaded, total, done: false });
          emitAggregate(false);
        } else if (info.status === 'done') {
          const finalSize = Math.max(prev?.total ?? 0, prev?.loaded ?? 0, info.total ?? 0);
          fileTotals.set(info.file, { loaded: finalSize, total: finalSize, done: true });
          // Only switch to "Initializing" once ALL tracked files (including the 92 MB .onnx) finish!
          emitAggregate(true);
        }
      },
    });

    sendProgress(98, 'Caching all 4 male voices offline…');
    await precacheMaleVoices();

    ttsInstance = instance;
    sendProgress(100, 'Ready');
    self.postMessage({ type: 'ready' });
    return instance;
  })().catch((err) => {
    ttsPromise = null;
    throw err;
  });

  return ttsPromise;
}

self.onmessage = async (event: MessageEvent<WorkerInMessage>) => {
  const msg = event.data;
  if (msg.type === 'cancel') {
    if (typeof msg.requestId === 'number') {
      activeCancelId = Math.max(activeCancelId, msg.requestId);
    }
    return;
  }

  if (msg.type === 'preload') {
    try {
      await ensureModelLoaded();
    } catch (err) {
      self.postMessage({
        type: 'error',
        requestId: 0,
        error: err instanceof Error ? err.message : 'Unable to load local voice model.',
      });
    }
    return;
  }

  if (msg.type === 'synthesize') {
    const { requestId, text, voice, speed = 0.94 } = msg;
    if (requestId <= activeCancelId) return;

    try {
      const tts = await ensureModelLoaded();
      if (requestId <= activeCancelId) return;

      const raw = await tts.generate(text, {
        voice,
        speed,
      });

      if (requestId <= activeCancelId) return;

      // Copy into transferable Float32Array to avoid zeroing shared WASM memory
      const samples = new Float32Array(raw.audio);
      self.postMessage(
        {
          type: 'audio',
          requestId,
          samples,
          samplingRate: raw.sampling_rate || 24000,
        },
        // @ts-expect-error DedicatedWorkerGlobalScope transfer list overload
        [samples.buffer]
      );
    } catch (err) {
      if (requestId <= activeCancelId) return;
      self.postMessage({
        type: 'error',
        requestId,
        error: err instanceof Error ? err.message : 'Local voice synthesis failed.',
      });
    }
  }
};
