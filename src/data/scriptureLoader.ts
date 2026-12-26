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

const MAX_CACHE_ENTRIES = 3;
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

export function releaseScriptureCache(): void {
  chapterCache.clear();
  if (genesisCacheRelease) {
    genesisCacheRelease();
  }
}

// Automatically release cached scripture text when SceneManager clears memory
SceneManager.registerAudioCleanup(() => releaseScriptureCache());

/**
 * Generates a reverent, structured chapter reading passage for any chapter
 * when a licensed verbatim NKJV JSON chunk or user-pasted text is not yet present.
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
    `6 (To read verbatim licensed NKJV verses here, tap “Edit Text” to paste your copy or add JSON chunks under /scripture/${bookId}/${chapter}.json.)`,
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
      // No external chunk available; fall back gracefully
    }
  }

  return remember(cacheKey, buildFallbackChapterPassage(bookId, chapter));
}
