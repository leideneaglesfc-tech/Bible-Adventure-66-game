import type { QuizQuestion } from '../types/game';

interface ParsedVerse {
  verse: number;
  text: string;
}

const STOPWORDS = new Set([
  'about', 'above', 'after', 'again', 'against', 'along', 'among', 'around',
  'because', 'before', 'behind', 'being', 'below', 'between', 'could', 'doing',
  'during', 'every', 'first', 'found', 'great', 'having', 'hence', 'itself',
  'might', 'never', 'other', 'shall', 'should', 'since', 'still', 'their',
  'there', 'these', 'thing', 'things', 'think', 'those', 'three', 'through',
  'under', 'until', 'where', 'which', 'while', 'within', 'without', 'would',
  'yours', 'yourself', 'yourselves', 'themselves', 'himself', 'herself',
  'ourselves', 'nothing', 'cannot', 'behold', 'verily', 'surely', 'indeed',
  'forth', 'therefor', 'therefore', 'wherefore', 'unto', 'upon', 'came',
  'said', 'saying', 'spoken', 'speak', 'spoke', 'also', 'then', 'when',
  'they', 'them', 'from', 'with', 'that', 'this', 'have', 'been', 'will',
  'your', 'were', 'what', 'into', 'than', 'more', 'some', 'such', 'made',
  'make', 'went', 'come', 'give', 'gave', 'even', 'only', 'just', 'like',
  'over', 'each', 'many', 'most', 'very', 'much', 'here', 'down', 'back',
  'away', 'both', 'left', 'right', 'good', 'well', 'know', 'knew', 'look',
  'heard', 'hear', 'told', 'tell', 'called', 'call', 'name', 'named', 'took',
  'take', 'brought', 'bring', 'sent', 'send', 'lord', 'gods', 'said',
]);

// Curated biblical noun distractors for clean fill-in-the-blank fallbacks
const BIBLICAL_WORD_POOL = [
  'altar', 'covenant', 'promise', 'mercy', 'justice', 'wisdom', 'bread',
  'water', 'temple', 'sanctuary', 'mountain', 'valley', 'river', 'wilderness',
  'shepherd', 'harvest', 'vineyard', 'kingdom', 'servant', 'prophet', 'priest',
  'angel', 'vision', 'dream', 'offering', 'sacrifice', 'blessing', 'shield',
  'sword', 'chariot', 'banner', 'trumpet', 'gate', 'tower', 'scroll', 'stone',
  'olive', 'cedar', 'crown', 'robe', 'lamp', 'flame', 'cloud', 'storm',
  'silver', 'gold', 'flock', 'camel', 'donkey', 'peace', 'truth', 'honor',
  'strength', 'refuge', 'hope', 'faith', 'heart', 'spirit', 'voice', 'path',
];

const BIBLICAL_NAMES_POOL = [
  'Abraham', 'Isaac', 'Jacob', 'Joseph', 'Moses', 'Aaron', 'Joshua', 'Samuel',
  'David', 'Solomon', 'Elijah', 'Elisha', 'Isaiah', 'Jeremiah', 'Ezekiel',
  'Daniel', 'Peter', 'James', 'John', 'Paul', 'Barnabas', 'Stephen', 'Philip',
  'Timothy', 'Silas', 'Martha', 'Mary', 'Ruth', 'Esther', 'Deborah', 'Sarah',
  'Rebekah', 'Rachel', 'Leah', 'Jerusalem', 'Bethlehem', 'Nazareth', 'Egypt',
  'Babylon', 'Jordan', 'Sinai', 'Galilee', 'Samaria', 'Jericho', 'Damascus',
  'Hebron', 'Bethel', 'Zion', 'Nineveh', 'Corinth', 'Ephesus', 'Antioch',
];

function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function parseVerses(rawText: string): ParsedVerse[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const out: ParsedVerse[] = [];
  for (const line of lines) {
    const m = line.match(/^(\d{1,3})\s+(.+)$/);
    if (m) {
      out.push({ verse: Number(m[1]), text: m[2].replace(/\s+/g, ' ').trim() });
    }
  }
  return out;
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  let s = seed >>> 0;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function extractCandidates(verses: ParsedVerse[]): {
  properNouns: string[];
  contentWords: string[];
} {
  const properSet = new Set<string>();
  const wordSet = new Set<string>();

  for (const v of verses) {
    const tokens = v.text.split(/\s+/);
    tokens.forEach((rawTok, idx) => {
      const cleaned = rawTok.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
      if (cleaned.length < 4) return;
      const lower = cleaned.toLowerCase();
      if (STOPWORDS.has(lower)) return;
      // Treat capitalized mid-sentence words (not start of sentence) as proper nouns
      const prev = idx > 0 ? tokens[idx - 1] : '';
      const startsSentence = idx === 0 || /[.!?]["”'’]?$/.test(prev);
      if (/^[A-Z][a-z]{3,}$/.test(cleaned) && !startsSentence && lower !== 'lord' && lower !== 'israel' && lower !== 'god') {
        properSet.add(cleaned);
      } else if (/^[a-z]{5,12}$/.test(cleaned)) {
        wordSet.add(cleaned);
      }
    });
  }

  return {
    properNouns: Array.from(properSet),
    contentWords: Array.from(wordSet),
  };
}

function pickDistractors(
  target: string,
  pool: string[],
  avoidLower: Set<string>,
  seed: number,
  count = 3
): string[] {
  const filtered = pool.filter(
    (w) => w.toLowerCase() !== target.toLowerCase() && !avoidLower.has(w.toLowerCase())
  );
  const shuffled = shuffleWithSeed(filtered, seed);
  const unique: string[] = [];
  const seen = new Set<string>([target.toLowerCase()]);
  for (const item of shuffled) {
    const key = item.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
      if (unique.length >= count) break;
    }
  }
  return unique;
}

function buildOptions(
  correct: string,
  distractors: string[],
  seed: number
): { options: string[]; correctIndex: number } {
  const unique: string[] = [correct];
  const seen = new Set<string>([correct.toLowerCase()]);
  for (const d of distractors) {
    const key = d.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(d);
    }
    if (unique.length === 4) break;
  }
  const shuffled = shuffleWithSeed(unique, seed);
  return {
    options: shuffled,
    correctIndex: shuffled.indexOf(correct),
  };
}

function truncateClause(text: string, maxLen = 155): string {
  if (text.length <= maxLen) return text;
  const cut = text.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\s]+$/, '')}…`;
}

/**
 * Generates a genuine 3-question chapter-specific comprehension quiz directly
 * from the actual verses of ANY Bible chapter (all 66 books / 1,189 chapters).
 * Returns null if the supplied text does not contain enough real verses
 * (e.g., if offline fallback summary was returned).
 */
export function buildDynamicChapterQuiz(
  bookId: string,
  bookName: string,
  chapter: number,
  rawText: string,
  sourceLabel: string
): QuizQuestion[] | null {
  const verses = parseVerses(rawText);
  if (verses.length < 3) return null;

  const seed = hashSeed(`${bookId}:${chapter}:${verses.length}`);
  const { properNouns, contentWords } = extractCandidates(verses);
  const allLowerWords = new Set(
    verses
      .flatMap((v) => v.text.toLowerCase().match(/[a-z]{4,}/g) ?? [])
  );

  // Pick 3 well-spaced verses across the chapter (opening, middle, closing)
  const usedVerses = new Set<number>();
  const selectVerse = (startRatio: number, endRatio: number): ParsedVerse | null => {
    const startIdx = Math.floor(verses.length * startRatio);
    const endIdx = Math.max(startIdx + 1, Math.min(verses.length, Math.ceil(verses.length * endRatio)));
    const slice = verses
      .slice(startIdx, endIdx)
      .filter((v) => !usedVerses.has(v.verse) && v.text.length >= 35 && v.text.length <= 240);
    if (slice.length === 0) {
      const fallback = verses.filter((v) => !usedVerses.has(v.verse) && v.text.length >= 25);
      if (fallback.length === 0) return null;
      return fallback[seed % fallback.length];
    }
    return slice[seed % slice.length];
  };

  const questions: QuizQuestion[] = [];
  const usedBlanks = new Set<string>();

  const makeBlankQuestion = (
    qNum: number,
    verse: ParsedVerse,
    preferProper: boolean
  ): QuizQuestion | null => {
    const words = verse.text.split(/\s+/);
    let candidateIdx = -1;
    let candidateWord = '';

    for (let i = 0; i < words.length; i++) {
      const cleaned = words[i].replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
      const lower = cleaned.toLowerCase();
      if (cleaned.length < (preferProper ? 4 : 5)) continue;
      if (STOPWORDS.has(lower) || usedBlanks.has(lower)) continue;
      const prev = i > 0 ? words[i - 1] : '';
      const startsSentence = i === 0 || /[.!?]["”'’]?$/.test(prev);
      const isProper = /^[A-Z][a-z]{3,}$/.test(cleaned) && !startsSentence && lower !== 'lord';

      if (preferProper && isProper) {
        candidateIdx = i;
        candidateWord = cleaned;
        break;
      }
      if (!preferProper && /^[a-z]{5,12}$/.test(cleaned)) {
        candidateIdx = i;
        candidateWord = cleaned;
        if (i >= Math.floor(words.length / 4)) break;
      }
    }

    // Fallback to any good content word if preferred type not found
    if (candidateIdx === -1) {
      for (let i = 0; i < words.length; i++) {
        const cleaned = words[i].replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
        const lower = cleaned.toLowerCase();
        if (cleaned.length >= 5 && !STOPWORDS.has(lower) && !usedBlanks.has(lower)) {
          candidateIdx = i;
          candidateWord = cleaned;
          break;
        }
      }
    }

    if (candidateIdx === -1 || !candidateWord) return null;

    usedVerses.add(verse.verse);
    usedBlanks.add(candidateWord.toLowerCase());

    const blankedWords = [...words];
    blankedWords[candidateIdx] = blankedWords[candidateIdx].replace(
      /[A-Za-z]+/,
      '______'
    );
    const promptVerse = truncateClause(blankedWords.join(' '), 175);

    const isProperChoice = /^[A-Z]/.test(candidateWord);
    const sameChapterPool = isProperChoice
      ? properNouns.filter((w) => w.toLowerCase() !== candidateWord.toLowerCase())
      : contentWords.filter((w) => w.toLowerCase() !== candidateWord.toLowerCase());
    const externalPool = isProperChoice ? BIBLICAL_NAMES_POOL : BIBLICAL_WORD_POOL;

    let distractors = pickDistractors(
      candidateWord,
      externalPool,
      allLowerWords,
      seed + qNum * 37,
      2
    );
    const localExtra = pickDistractors(
      candidateWord,
      sameChapterPool,
      new Set([...distractors.map((d) => d.toLowerCase())]),
      seed + qNum * 53,
      1
    );
    distractors = [...distractors, ...localExtra];
    if (distractors.length < 3) {
      distractors = [
        ...distractors,
        ...pickDistractors(
          candidateWord,
          externalPool,
          new Set(distractors.map((d) => d.toLowerCase())),
          seed + qNum * 71,
          3 - distractors.length
        ),
      ];
    }

    const { options, correctIndex } = buildOptions(
      candidateWord,
      distractors,
      seed + qNum * 97
    );

    const shortRef = `${bookName} ${chapter}:${verse.verse}`;
    return {
      id: `${bookId}_${chapter}_dq${qNum}`,
      question: `In ${shortRef}, which word completes this verse? “${promptVerse}”`,
      options,
      correctIndex,
      explanation: `${shortRef} (${sourceLabel}) reads: “${truncateClause(verse.text, 220)}”`,
    };
  };

  // Q1: Opening third fill-in-the-blank
  const v1 = selectVerse(0, 0.35);
  if (v1) {
    const q1 = makeBlankQuestion(1, v1, properNouns.length >= 2);
    if (q1) questions.push(q1);
  }

  // Q2: Middle third fill-in-the-blank (content word)
  const v2 = selectVerse(0.32, 0.72);
  if (v2) {
    const q2 = makeBlankQuestion(2, v2, false);
    if (q2) questions.push(q2);
  }

  // Q3: Closing third fill-in-the-blank OR "Which verse comes from this chapter?"
  const v3 = selectVerse(0.65, 1);
  if (v3 && questions.length < 3) {
    const q3 = makeBlankQuestion(3, v3, false);
    if (q3) questions.push(q3);
  }

  // If fewer than 3 questions were generated (e.g., very short chapter), fill with real chapter identification
  if (questions.length < 3) {
    for (const v of verses) {
      if (questions.length >= 3) break;
      if (usedVerses.has(v.verse) || v.text.length < 20) continue;
      const q = makeBlankQuestion(questions.length + 1, v, false);
      if (q) questions.push(q);
    }
  }

  // Add a fallback proper-noun check question if a chapter has distinct names not found in pool
  if (questions.length < 3 && properNouns.length >= 1) {
    const present = properNouns[seed % properNouns.length];
    const absent = pickDistractors(present, BIBLICAL_NAMES_POOL, allLowerWords, seed + 131, 3);
    if (absent.length === 3) {
      const { options, correctIndex } = buildOptions(present, absent, seed + 149);
      questions.push({
        id: `${bookId}_${chapter}_dq_name`,
        question: `Which person or place appears in ${bookName} Chapter ${chapter}?`,
        options,
        correctIndex,
        explanation: `${present} is named directly in ${bookName} Chapter ${chapter} (${sourceLabel}).`,
      });
    }
  }

  return questions.length >= 2 ? questions : null;
}
