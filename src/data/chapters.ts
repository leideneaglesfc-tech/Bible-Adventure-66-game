import { BookChapterConfig, MiniGameType, ThemeColors } from '../types/game';
import { BIBLE_BOOKS } from './bibleCatalog';

const PALETTES: Record<MiniGameType, ThemeColors> = {
  sequence_puzzle: {
    primary: '#d4a853',
    secondary: '#243b55',
    sky: '#1a2d45',
    accent: '#f5d27a',
    ground: '#4a5d3f',
  },
  journey_runner: {
    primary: '#c98f4a',
    secondary: '#593d2b',
    sky: '#2f4b6e',
    accent: '#f2c16b',
    ground: '#a68255',
  },
  gather_build: {
    primary: '#8f6b47',
    secondary: '#4b5a42',
    sky: '#365878',
    accent: '#d4a853',
    ground: '#6f7e55',
  },
  voyage_nav: {
    primary: '#4b86a8',
    secondary: '#1d3c59',
    sky: '#2b4f73',
    accent: '#f0b860',
    ground: '#163d5c',
  },
};

const BOOK_VERSES: Record<string, { verse: string; ref: string }> = {
  genesis: { verse: 'In the beginning God created the heavens and the earth.', ref: 'Genesis 1:1 (NKJV)' },
  exodus: { verse: 'The Lord is my strength and song, and He has become my salvation.', ref: 'Exodus 15:2 (NKJV)' },
  leviticus: { verse: 'You shall be holy, for I the Lord your God am holy.', ref: 'Leviticus 19:2 (NKJV)' },
  numbers: { verse: 'The Lord bless you and keep you; the Lord make His face shine upon you.', ref: 'Numbers 6:24–25 (NKJV)' },
  deuteronomy: { verse: 'Hear, O Israel: The Lord our God, the Lord is one.', ref: 'Deuteronomy 6:4 (NKJV)' },
  joshua: { verse: 'Be strong and of good courage; do not be afraid, for the Lord your God is with you.', ref: 'Joshua 1:9 (NKJV)' },
  judges: { verse: 'The Lord is with you, you mighty man of valor!', ref: 'Judges 6:12 (NKJV)' },
  ruth: { verse: 'Wherever you go, I will go; your people shall be my people, and your God, my God.', ref: 'Ruth 1:16 (NKJV)' },
  '1samuel': { verse: 'Man looks at the outward appearance, but the Lord looks at the heart.', ref: '1 Samuel 16:7 (NKJV)' },
  '2samuel': { verse: 'As for God, His way is perfect; the word of the Lord is proven.', ref: '2 Samuel 22:31 (NKJV)' },
  '1kings': { verse: 'Give to Your servant an understanding heart to judge Your people.', ref: '1 Kings 3:9 (NKJV)' },
  '2kings': { verse: 'Do not fear, for those who are with us are more than those who are with them.', ref: '2 Kings 6:16 (NKJV)' },
  '1chronicles': { verse: 'Give thanks to the Lord, for He is good! For His mercy endures forever.', ref: '1 Chronicles 16:34 (NKJV)' },
  '2chronicles': { verse: 'If My people humble themselves and pray, I will hear from heaven.', ref: '2 Chronicles 7:14 (NKJV)' },
  ezra: { verse: 'For Ezra had prepared his heart to seek the Law of the Lord and to do it.', ref: 'Ezra 7:10 (NKJV)' },
  nehemiah: { verse: 'The joy of the Lord is your strength.', ref: 'Nehemiah 8:10 (NKJV)' },
  esther: { verse: 'Yet who knows whether you have come to the kingdom for such a time as this?', ref: 'Esther 4:14 (NKJV)' },
  job: { verse: 'I know that my Redeemer lives, and He shall stand at last on the earth.', ref: 'Job 19:25 (NKJV)' },
  psalms: { verse: 'The Lord is my shepherd; I shall not want.', ref: 'Psalm 23:1 (NKJV)' },
  proverbs: { verse: 'Trust in the Lord with all your heart, and lean not on your own understanding.', ref: 'Proverbs 3:5 (NKJV)' },
  ecclesiastes: { verse: 'To everything there is a season, a time for every purpose under heaven.', ref: 'Ecclesiastes 3:1 (NKJV)' },
  songofsolomon: { verse: 'Many waters cannot quench love, nor can the floods drown it.', ref: 'Song of Solomon 8:7 (NKJV)' },
  isaiah: { verse: 'Those who wait on the Lord shall renew their strength; they shall mount up with wings like eagles.', ref: 'Isaiah 40:31 (NKJV)' },
  jeremiah: { verse: 'For I know the thoughts that I think toward you, says the Lord, thoughts of peace.', ref: 'Jeremiah 29:11 (NKJV)' },
  lamentations: { verse: 'Through the Lord’s mercies we are not consumed; they are new every morning.', ref: 'Lamentations 3:22–23 (NKJV)' },
  ezekiel: { verse: 'I will give you a new heart and put a new spirit within you.', ref: 'Ezekiel 36:26 (NKJV)' },
  daniel: { verse: 'Blessed be the name of God forever and ever, for wisdom and might are His.', ref: 'Daniel 2:20 (NKJV)' },
  hosea: { verse: 'Sow for yourselves righteousness; reap in mercy; break up your fallow ground.', ref: 'Hosea 10:12 (NKJV)' },
  joel: { verse: 'Return to the Lord your God, for He is gracious and merciful.', ref: 'Joel 2:13 (NKJV)' },
  amos: { verse: 'Let justice run down like water, and righteousness like a mighty stream.', ref: 'Amos 5:24 (NKJV)' },
  obadiah: { verse: 'The kingdom shall be the Lord’s.', ref: 'Obadiah 1:21 (NKJV)' },
  jonah: { verse: 'Salvation is of the Lord.', ref: 'Jonah 2:9 (NKJV)' },
  micah: { verse: 'He has shown you what is good: to do justly, to love mercy, and to walk humbly with your God.', ref: 'Micah 6:8 (NKJV)' },
  nahum: { verse: 'The Lord is good, a stronghold in the day of trouble.', ref: 'Nahum 1:7 (NKJV)' },
  habakkuk: { verse: 'The just shall live by his faith.', ref: 'Habakkuk 2:4 (NKJV)' },
  zephaniah: { verse: 'The Lord your God in your midst, the Mighty One, will save.', ref: 'Zephaniah 3:17 (NKJV)' },
  haggai: { verse: 'Be strong and work; for I am with you, says the Lord of hosts.', ref: 'Haggai 2:4 (NKJV)' },
  zechariah: { verse: 'Not by might nor by power, but by My Spirit, says the Lord of hosts.', ref: 'Zechariah 4:6 (NKJV)' },
  malachi: { verse: 'For I am the Lord, I do not change.', ref: 'Malachi 3:6 (NKJV)' },
  matthew: { verse: 'Blessed are the peacemakers, for they shall be called sons of God.', ref: 'Matthew 5:9 (NKJV)' },
  mark: { verse: 'With God all things are possible.', ref: 'Mark 10:27 (NKJV)' },
  luke: { verse: 'For nothing will be impossible with God.', ref: 'Luke 1:37 (NKJV)' },
  john: { verse: 'For God so loved the world that He gave His only begotten Son.', ref: 'John 3:16 (NKJV)' },
  acts: { verse: 'You shall receive power when the Holy Spirit has come upon you.', ref: 'Acts 1:8 (NKJV)' },
  romans: { verse: 'All things work together for good to those who love God.', ref: 'Romans 8:28 (NKJV)' },
  '1corinthians': { verse: 'Let all that you do be done with love.', ref: '1 Corinthians 16:14 (NKJV)' },
  '2corinthians': { verse: 'My grace is sufficient for you, for My strength is made perfect in weakness.', ref: '2 Corinthians 12:9 (NKJV)' },
  galatians: { verse: 'The fruit of the Spirit is love, joy, peace, longsuffering, kindness, goodness, faithfulness.', ref: 'Galatians 5:22 (NKJV)' },
  ephesians: { verse: 'Be strong in the Lord and in the power of His might.', ref: 'Ephesians 6:10 (NKJV)' },
  philippians: { verse: 'I can do all things through Christ who strengthens me.', ref: 'Philippians 4:13 (NKJV)' },
  colossians: { verse: 'Let the peace of God rule in your hearts, and be thankful.', ref: 'Colossians 3:15 (NKJV)' },
  '1thessalonians': { verse: 'Rejoice always, pray without ceasing, in everything give thanks.', ref: '1 Thessalonians 5:16–18 (NKJV)' },
  '2thessalonians': { verse: 'The Lord is faithful, who will establish you and guard you from the evil one.', ref: '2 Thessalonians 3:3 (NKJV)' },
  '1timothy': { verse: 'Be an example to the believers in word, in conduct, in love, in spirit, in faith, in purity.', ref: '1 Timothy 4:12 (NKJV)' },
  '2timothy': { verse: 'God has not given us a spirit of fear, but of power and of love and of a sound mind.', ref: '2 Timothy 1:7 (NKJV)' },
  titus: { verse: 'In all things showing yourself to be a pattern of good works.', ref: 'Titus 2:7 (NKJV)' },
  philemon: { verse: 'The grace of our Lord Jesus Christ be with your spirit.', ref: 'Philemon 1:25 (NKJV)' },
  hebrews: { verse: 'Faith is the substance of things hoped for, the evidence of things not seen.', ref: 'Hebrews 11:1 (NKJV)' },
  james: { verse: 'If any of you lacks wisdom, let him ask of God, who gives to all liberally.', ref: 'James 1:5 (NKJV)' },
  '1peter': { verse: 'Casting all your care upon Him, for He cares for you.', ref: '1 Peter 5:7 (NKJV)' },
  '2peter': { verse: 'Grow in the grace and knowledge of our Lord and Savior Jesus Christ.', ref: '2 Peter 3:18 (NKJV)' },
  '1john': { verse: 'God is light and in Him is no darkness at all.', ref: '1 John 1:5 (NKJV)' },
  '2john': { verse: 'This is love, that we walk according to His commandments.', ref: '2 John 1:6 (NKJV)' },
  '3john': { verse: 'Beloved, I pray that you may prosper in all things and be in health.', ref: '3 John 1:2 (NKJV)' },
  jude: { verse: 'Keep yourselves in the love of God, looking for the mercy of our Lord Jesus Christ.', ref: 'Jude 1:21 (NKJV)' },
  revelation: { verse: 'God will wipe away every tear from their eyes; there shall be no more death.', ref: 'Revelation 21:4 (NKJV)' },
};

// Explicit mini-game mapping tailored to each book's story theme
const GATHER_BUILD_IDS = new Set([
  '1kings',
  '2chronicles',
  'ezra',
  'nehemiah',
  'haggai',
  '1chronicles',
  'leviticus',
  '2samuel',
  'esther',
  'ruth',
  '1timothy',
  'titus',
  'philemon',
]);

const VOYAGE_NAV_IDS = new Set([
  'jonah',
  'mark',
  'luke',
  'nahum',
  'habakkuk',
  'zephaniah',
  '2peter',
  'jude',
  'acts',
]);

const RUNNER_IDS = new Set([
  'exodus',
  'numbers',
  'deuteronomy',
  'joshua',
  'judges',
  '1samuel',
  '2kings',
  'daniel',
  'amos',
  'obadiah',
  'zechariah',
  'romans',
  '2corinthians',
  'ephesians',
  'philippians',
  '2timothy',
  'hebrews',
  '1peter',
]);

function pickMiniGameType(bookId: string, order: number): MiniGameType {
  if (bookId === 'genesis') return 'sequence_puzzle';
  if (GATHER_BUILD_IDS.has(bookId)) return 'gather_build';
  if (VOYAGE_NAV_IDS.has(bookId)) return 'voyage_nav';
  if (RUNNER_IDS.has(bookId)) return 'journey_runner';
  const fallbackCycle: MiniGameType[] = [
    'sequence_puzzle',
    'journey_runner',
    'gather_build',
    'voyage_nav',
  ];
  return fallbackCycle[order % fallbackCycle.length];
}

function buildMetaForType(
  bookName: string,
  bookId: string,
  type: MiniGameType,
  verse: string
): Pick<
  BookChapterConfig,
  'miniGameTitle' | 'miniGameGoal' | 'landmarkLabel' | 'collectibleLabel' | 'sequenceSteps'
> {
  if (bookId === 'genesis') {
    return {
      miniGameTitle: 'Six Days of Creation Order',
      miniGameGoal: 'Tap the six days of God’s creation in exact biblical sequence.',
      sequenceSteps: [
        'Light & Darkness (Day 1)',
        'Firmament of Heaven (Day 2)',
        'Dry Land, Seas & Plants (Day 3)',
        'Sun, Moon & Stars (Day 4)',
        'Sea Creatures & Birds (Day 5)',
        'Land Animals & Mankind (Day 6)',
      ],
    };
  }

  if (type === 'journey_runner') {
    return {
      miniGameTitle: `${bookName}: Pilgrim Path`,
      miniGameGoal: 'Dodge obstacles across 3 lanes and gather 8 golden scrolls.',
      collectibleLabel: 'Scrolls',
    };
  }

  if (type === 'gather_build') {
    const landmark =
      bookId === 'nehemiah'
        ? 'Jerusalem Wall'
        : bookId === '1kings' || bookId === 'ezra' || bookId === 'haggai'
        ? 'Temple Sanctuary'
        : bookId === '2chronicles'
        ? 'House of Prayer'
        : `${bookName} Landmark`;
    return {
      miniGameTitle: `Build the ${landmark}`,
      miniGameGoal: `Gather timber and stone blocks within 60 seconds to raise the ${landmark}.`,
      landmarkLabel: landmark,
      collectibleLabel: 'Materials',
    };
  }

  if (type === 'voyage_nav') {
    const label =
      bookId === 'jonah'
        ? 'Voyage to Nineveh'
        : bookId === 'mark' || bookId === 'luke'
        ? 'Crossing Galilee'
        : `Voyage of ${bookName}`;
    return {
      miniGameTitle: label,
      miniGameGoal: 'Steer safely past shoals and storms to reach the sunlit harbor.',
      landmarkLabel: 'Harbor',
    };
  }

  // Split scripture verse cleanly into 4–5 tap-to-order phrases
  const words = verse.replace(/[“”"]/g, '').split(/\s+/);
  const chunks: string[] = [];
  const chunkCount = Math.min(5, Math.max(4, Math.ceil(words.length / 3)));
  const size = Math.ceil(words.length / chunkCount);
  for (let i = 0; i < words.length; i += size) {
    chunks.push(words.slice(i, i + size).join(' '));
  }
  return {
    miniGameTitle: `${bookName}: Scripture Sequence`,
    miniGameGoal: 'Tap each phrase in the right order to assemble the key verse.',
    sequenceSteps: chunks,
  };
}

export const BOOK_CHAPTER_CONFIGS: BookChapterConfig[] = BIBLE_BOOKS.map((book) => {
  const miniGameType = pickMiniGameType(book.id, book.order);
  const verseInfo = BOOK_VERSES[book.id] ?? {
    verse: book.summary,
    ref: `${book.name} 1 (NKJV)`,
  };
  const basePalette = PALETTES[miniGameType];
  const meta = buildMetaForType(book.name, book.id, miniGameType, verseInfo.verse);

  return {
    bookNumber: book.order,
    id: book.id,
    title: book.name,
    testament: book.testament,
    scriptureVerse: verseInfo.verse,
    verseReference: verseInfo.ref,
    themeColors: {
      ...basePalette,
      accent: book.testament === 'NT' ? '#e8c474' : basePalette.accent,
    },
    miniGameType,
    ...meta,
  };
});

export function getBookConfig(bookId: string): BookChapterConfig {
  return BOOK_CHAPTER_CONFIGS.find((c) => c.id === bookId) || BOOK_CHAPTER_CONFIGS[0];
}
