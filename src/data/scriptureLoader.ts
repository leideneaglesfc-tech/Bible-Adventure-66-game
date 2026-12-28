// Lazy-loaded, chunked scripture reader & cache for all 66 books / 1,189 chapters.
// Keeps mobile RAM minimal by caching only the most recently viewed chapters.
//
// Licensed NKJV text files can be placed at:
//   public/scripture/<bookId>/<chapter>.json
// with format: { "label": "NKJV", "text": "1 In the beginning..." }
// and they will load automatically on demand without increasing the initial bundle.

import {
  GENESIS_1_FULL_TEXT,
  getBookById,
  getChapterStudyContent,
  getGlobalChapterIndex,
} from './bibleCatalog';
import { getBookConfig } from './chapters';
import { SceneManager } from '../engine/SceneManager';

export interface LoadedChapterScripture {
  globalIndex: number;
  nkjvRef: string;
  label: string;
  text: string;
  source: 'user' | 'external-chunk' | 'builtin' | 'study-outline';
}

const MAX_CACHE_ENTRIES = 8;
const chapterCache = new Map<string, LoadedChapterScripture>();

function remember(key: string, value: LoadedChapterScripture): LoadedChapterScripture {
  if (chapterCache.size >= MAX_CACHE_ENTRIES) {
    const oldest = chapterCache.keys().next().value;
    if (oldest) chapterCache.delete(oldest);
  }
  chapterCache.set(key, value);
  return value;
}

let genesisCacheRelease: (() => void) | null = null;
let genesis12to16CacheRelease: (() => void) | null = null;
let genesis17to23CacheRelease: (() => void) | null = null;
let genesis24to30CacheRelease: (() => void) | null = null;
let genesis31to41CacheRelease: (() => void) | null = null;
let genesis42to50CacheRelease: (() => void) | null = null;

export function releaseScriptureCache(): void {
  chapterCache.clear();
  if (genesisCacheRelease) {
    genesisCacheRelease();
  }
  if (genesis12to16CacheRelease) {
    genesis12to16CacheRelease();
  }
  if (genesis17to23CacheRelease) {
    genesis17to23CacheRelease();
  }
  if (genesis24to30CacheRelease) {
    genesis24to30CacheRelease();
  }
  if (genesis31to41CacheRelease) {
    genesis31to41CacheRelease();
  }
  if (genesis42to50CacheRelease) {
    genesis42to50CacheRelease();
  }
}

// Automatically release cached scripture text when SceneManager clears memory
SceneManager.registerAudioCleanup(() => releaseScriptureCache());

/**
 * Fetches full public-domain chapter text (World English Bible) on demand from bible-api.com.
 * Returns null if offline, timed out, or unavailable so the caller can fall back gracefully.
 */
async function fetchPublicDomainChapter(
  bookId: string,
  chapter: number,
  globalIndex: number,
  nkjvRef: string
): Promise<LoadedChapterScripture | null> {
  if (typeof fetch !== 'function') return null;
  const book = getBookById(bookId);
  const queryRef =
    book.chapters === 1 ? `${book.name} 1` : `${book.name} ${chapter}`;
  const url = `https://bible-api.com/${encodeURIComponent(queryRef)}?translation=web`;

  const controller =
    typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer =
    controller && typeof window !== 'undefined'
      ? window.setTimeout(() => controller.abort(), 6500)
      : null;

  try {
    const res = await fetch(url, {
      signal: controller?.signal,
      cache: 'force-cache',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      reference?: string;
      text?: string;
      verses?: { verse: number; text: string }[];
    };

    let formatted = '';
    if (Array.isArray(data.verses) && data.verses.length > 0) {
      formatted = data.verses
        .map((v) => `${v.verse} ${v.text.replace(/\s+/g, ' ').trim()}`)
        .join('\n');
    } else if (typeof data.text === 'string' && data.text.trim().length > 0) {
      formatted = data.text.trim();
    }

    if (!formatted) return null;

    const verseCount = Array.isArray(data.verses) ? data.verses.length : 0;
    const refLabel =
      data.reference ||
      (verseCount > 0 ? `${book.name} ${chapter}:1–${verseCount}` : nkjvRef);

    return {
      globalIndex,
      nkjvRef: `${refLabel} (WEB)`,
      label: `${book.name} ${chapter} · World English Bible`,
      text: formatted,
      source: 'external-chunk',
    };
  } catch {
    return null;
  } finally {
    if (timer !== null && typeof window !== 'undefined') {
      window.clearTimeout(timer);
    }
  }
}

/**
 * Generates a reverent, structured chapter reading passage for any chapter
 * when a licensed verbatim NKJV JSON chunk, online verse fetch, or user-pasted text is unavailable.
 */
export function buildFallbackChapterPassage(bookId: string, chapter: number): LoadedChapterScripture {
  const book = getBookById(bookId);
  const config = getBookConfig(bookId);
  const study = getChapterStudyContent(bookId, chapter);
  const globalIndex = getGlobalChapterIndex(bookId, chapter);

  const text = [
    `${book.name} Chapter ${chapter} — ${book.theme}`,
    `1 ${study.summary}`,
    `2 Key anchor verse from ${config.verseReference}: “${config.scriptureVerse}”`,
    `3 Chapter focus: ${study.objectives[0] ?? `Explore the story and teaching of ${book.name} Chapter ${chapter}.`}`,
    `4 Reflection: ${study.objectives[1] ?? `Consider how God speaks and guides faithfully in ${book.name}.`}`,
    `5 Readiness: Complete all six story stations in this chapter world, then pass the quiz to unlock the next chapter of Scripture.`,
  ].join('\n');

  return {
    globalIndex,
    nkjvRef: study.nkjvRef,
    label: `${book.name} ${chapter} (Guided Summary)`,
    text,
    source: 'study-outline',
  };
}

/**
 * Lazily loads scripture text for a single chapter on demand.
 */
export async function loadChapterScripture(
  bookId: string,
  chapter: number
): Promise<LoadedChapterScripture> {
  const cacheKey = `${bookId}:${chapter}`;
  const cached = chapterCache.get(cacheKey);
  if (cached) return cached;

  const globalIndex = getGlobalChapterIndex(bookId, chapter);
  const study = getChapterStudyContent(bookId, chapter);

  // Built-in Genesis Chapter 1 (user-provided verbatim text)
  if (bookId === 'genesis' && chapter === 1) {
    return remember(cacheKey, {
      globalIndex,
      nkjvRef: 'Genesis 1:1–31 (NKJV)',
      label: 'Genesis 1 (Provided Text)',
      text: GENESIS_1_FULL_TEXT,
      source: 'builtin',
    });
  }

  // Lazy-loaded Genesis Chapters 2–11 dedicated module
  if (bookId === 'genesis' && chapter >= 2 && chapter <= 11) {
    const mod = await import('./genesis2to11');
    genesisCacheRelease = mod.releaseGenesis2to11Cache;
    const parsed = mod.getGenesis2to11Chapter(chapter);
    if (parsed) {
      return remember(cacheKey, {
        globalIndex,
        nkjvRef: `Genesis ${chapter}:1–${parsed.verses.length} (NKJV)`,
        label: `Genesis ${chapter} · ${parsed.title}`,
        text: parsed.rawText,
        source: 'builtin',
      });
    }
  }

  // Lazy-loaded Genesis Chapters 12–16 dedicated module (user-provided verbatim NKJV text)
  if (bookId === 'genesis' && chapter >= 12 && chapter <= 16) {
    const mod = await import('./genesis12to16');
    genesis12to16CacheRelease = mod.releaseGenesis12to16Cache;
    const parsed = mod.getGenesis12to16Chapter(chapter);
    if (parsed) {
      return remember(cacheKey, {
        globalIndex,
        nkjvRef: `Genesis ${chapter}:1–${parsed.verses.length} (NKJV)`,
        label: `Genesis ${chapter} · ${parsed.title}`,
        text: parsed.rawText,
        source: 'builtin',
      });
    }
  }

  // Lazy-loaded Genesis Chapters 17–23 dedicated module (user-provided verbatim NKJV text)
  if (bookId === 'genesis' && chapter >= 17 && chapter <= 23) {
    const mod = await import('./genesis17to23');
    genesis17to23CacheRelease = mod.releaseGenesis17to23Cache;
    const parsed = mod.getGenesis17to23Chapter(chapter);
    if (parsed) {
      return remember(cacheKey, {
        globalIndex,
        nkjvRef: `Genesis ${chapter}:1–${parsed.verses.length} (NKJV)`,
        label: `Genesis ${chapter} · ${parsed.title}`,
        text: parsed.rawText,
        source: 'builtin',
      });
    }
  }

  // Lazy-loaded Genesis Chapters 24–30 dedicated module (user-provided verbatim NKJV text)
  if (bookId === 'genesis' && chapter >= 24 && chapter <= 30) {
    const mod = await import('./genesis24to30');
    genesis24to30CacheRelease = mod.releaseGenesis24to30Cache;
    const parsed = mod.getGenesis24to30Chapter(chapter);
    if (parsed) {
      return remember(cacheKey, {
        globalIndex,
        nkjvRef: `Genesis ${chapter}:1–${parsed.verses.length} (NKJV)`,
        label: `Genesis ${chapter} · ${parsed.title}`,
        text: parsed.rawText,
        source: 'builtin',
      });
    }
  }

  // Lazy-loaded Genesis Chapters 31–41 dedicated module (user-provided verbatim NKJV text)
  if (bookId === 'genesis' && chapter >= 31 && chapter <= 41) {
    const mod = await import('./genesis31to41');
    genesis31to41CacheRelease = mod.releaseGenesis31to41Cache;
    const parsed = mod.getGenesis31to41Chapter(chapter);
    if (parsed) {
      return remember(cacheKey, {
        globalIndex,
        nkjvRef: `Genesis ${chapter}:1–${parsed.verses.length} (NKJV)`,
        label: `Genesis ${chapter} · ${parsed.title}`,
        text: parsed.rawText,
        source: 'builtin',
      });
    }
  }

  // Lazy-loaded Genesis Chapters 42–50 dedicated module (Ch. 42–46 & 48–50 verbatim NKJV text; Ch. 47 falls through)
  if (bookId === 'genesis' && chapter >= 42 && chapter <= 50 && chapter !== 47) {
    const mod = await import('./genesis42to50');
    genesis42to50CacheRelease = mod.releaseGenesis42to50Cache;
    const parsed = mod.getGenesis42to50Chapter(chapter);
    if (parsed) {
      return remember(cacheKey, {
        globalIndex,
        nkjvRef: `Genesis ${chapter}:1–${parsed.verses.length} (NKJV)`,
        label: `Genesis ${chapter} · ${parsed.title}`,
        text: parsed.rawText,
        source: 'builtin',
      });
    }
  }

  // Optional lazy-loaded external JSON chunk (/public/scripture/<bookId>/<chapter>.json)
  if (typeof fetch === 'function') {
    try {
      const res = await fetch(`/scripture/${encodeURIComponent(bookId)}/${chapter}.json`, {
        cache: 'force-cache',
      });
      if (res.ok) {
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = (await res.json()) as { text?: string; label?: string };
          if (data && typeof data.text === 'string' && data.text.trim().length > 0) {
            return remember(cacheKey, {
              globalIndex,
              nkjvRef: study.nkjvRef,
              label: data.label?.trim() || 'NKJV',
              text: data.text.trim(),
              source: 'external-chunk',
            });
          }
        }
      }
    } catch {
      // No local external chunk available; try public-domain API next
    }
  }

  // Live public-domain full chapter verses for all 66 books / 1,189 chapters
  const remote = await fetchPublicDomainChapter(
    bookId,
    chapter,
    globalIndex,
    study.nkjvRef
  );
  if (remote) {
    return remember(cacheKey, remote);
  }

  return remember(cacheKey, buildFallbackChapterPassage(bookId, chapter));
}
