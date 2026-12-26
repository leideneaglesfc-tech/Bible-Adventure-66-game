import {
  BibleBook,
  BookDivision,
  ChapterCoordinate,
  CreationMission,
  QuizQuestion,
  Testament,
} from '../types/game';
import {
  buildChapterSpecificStudy,
  getCuratedChapterStudy,
} from './chapterQuizzes';

interface RawBookSeed {
  id: string;
  name: string;
  shortName: string;
  testament: Testament;
  division: BookDivision;
  chapters: number;
  theme: string;
  summary: string;
  hasPlayable3D?: boolean;
}

const RAW_BOOKS: RawBookSeed[] = [
  // Old Testament — Law (5 books, 187 chapters)
  {
    id: 'genesis',
    name: 'Genesis',
    shortName: 'Gen',
    testament: 'OT',
    division: 'Law',
    chapters: 50,
    theme: 'Beginnings, Creation & Covenant',
    summary:
      'From the dawn of creation and the garden of Eden to the journeys of Abraham, Isaac, Jacob, and Joseph.',
    hasPlayable3D: true,
  },
  {
    id: 'exodus',
    name: 'Exodus',
    shortName: 'Exod',
    testament: 'OT',
    division: 'Law',
    chapters: 40,
    theme: 'Deliverance & Sinai Covenant',
    summary:
      'The deliverance of Israel from Egypt, the parting of the sea, the Ten Commandments, and the tabernacle.',
  },
  {
    id: 'leviticus',
    name: 'Leviticus',
    shortName: 'Lev',
    testament: 'OT',
    division: 'Law',
    chapters: 27,
    theme: 'Holiness & Worship',
    summary:
      'Teachings on worship, sacred feasts, atonement, and living as a holy community.',
  },
  {
    id: 'numbers',
    name: 'Numbers',
    shortName: 'Num',
    testament: 'OT',
    division: 'Law',
    chapters: 36,
    theme: 'Wilderness Journey & Faithfulness',
    summary:
      'Israel journeys from Sinai toward the promised land through trials, guidance, and renewal.',
  },
  {
    id: 'deuteronomy',
    name: 'Deuteronomy',
    shortName: 'Deut',
    testament: 'OT',
    division: 'Law',
    chapters: 34,
    theme: 'Renewal of the Covenant',
    summary:
      'Moses delivers his final addresses urging the new generation to remember God and walk in faithfulness.',
  },

  // Old Testament — History (12 books, 249 chapters)
  {
    id: 'joshua',
    name: 'Joshua',
    shortName: 'Josh',
    testament: 'OT',
    division: 'History',
    chapters: 24,
    theme: 'Entering the Promised Land',
    summary:
      'Joshua leads Israel across the Jordan, uniting the tribes in their inheritance.',
  },
  {
    id: 'judges',
    name: 'Judges',
    shortName: 'Judg',
    testament: 'OT',
    division: 'History',
    chapters: 21,
    theme: 'Cycles of Rescue & Leadership',
    summary:
      'Stories of Deborah, Gideon, Samson, and others raised up to restore Israel during turbulent times.',
  },
  {
    id: 'ruth',
    name: 'Ruth',
    shortName: 'Ruth',
    testament: 'OT',
    division: 'History',
    chapters: 4,
    theme: 'Loyalty & Redemption',
    summary:
      'A moving account of steadfast devotion between Ruth, Naomi, and Boaz in Bethlehem.',
  },
  {
    id: '1samuel',
    name: '1 Samuel',
    shortName: '1 Sam',
    testament: 'OT',
    division: 'History',
    chapters: 31,
    theme: 'Prophet, Saul & Young David',
    summary:
      'The transition from judges to monarchy through Samuel, King Saul, and the rise of David.',
  },
  {
    id: '2samuel',
    name: '2 Samuel',
    shortName: '2 Sam',
    testament: 'OT',
    division: 'History',
    chapters: 24,
    theme: 'King David’s Reign',
    summary:
      'David unites the kingdom, establishes Jerusalem, and receives the promise of an enduring house.',
  },
  {
    id: '1kings',
    name: '1 Kings',
    shortName: '1 Kgs',
    testament: 'OT',
    division: 'History',
    chapters: 22,
    theme: 'Solomon’s Wisdom & Divided Kingdom',
    summary:
      'The building of the temple, the division of Israel and Judah, and the prophetic stand of Elijah.',
  },
  {
    id: '2kings',
    name: '2 Kings',
    shortName: '2 Kgs',
    testament: 'OT',
    division: 'History',
    chapters: 25,
    theme: 'Prophets, Reform & Exile',
    summary:
      'Elisha’s ministry, faithful kings like Hezekiah and Josiah, and the road to exile.',
  },
  {
    id: '1chronicles',
    name: '1 Chronicles',
    shortName: '1 Chr',
    testament: 'OT',
    division: 'History',
    chapters: 29,
    theme: 'Heritage & Davidic Worship',
    summary:
      'Genealogies and David’s preparations for temple worship and music in Jerusalem.',
  },
  {
    id: '2chronicles',
    name: '2 Chronicles',
    shortName: '2 Chr',
    testament: 'OT',
    division: 'History',
    chapters: 36,
    theme: 'The Temple & Renewal',
    summary:
      'Solomon’s temple dedication and the enduring call to humble repentance and prayer.',
  },
  {
    id: 'ezra',
    name: 'Ezra',
    shortName: 'Ezra',
    testament: 'OT',
    division: 'History',
    chapters: 10,
    theme: 'Return & Rebuilding the Temple',
    summary:
      'Exiles return to Jerusalem to rebuild the temple and restore scripture reading.',
  },
  {
    id: 'nehemiah',
    name: 'Nehemiah',
    shortName: 'Neh',
    testament: 'OT',
    division: 'History',
    chapters: 13,
    theme: 'Rebuilding the Walls',
    summary:
      'Nehemiah coordinates the courageous rebuilding of Jerusalem’s walls and civic renewal.',
  },
  {
    id: 'esther',
    name: 'Esther',
    shortName: 'Esth',
    testament: 'OT',
    division: 'History',
    chapters: 10,
    theme: 'Courage & Providence',
    summary:
      'Queen Esther risks her life to protect her people in the Persian empire.',
  },

  // Old Testament — Poetry & Wisdom (5 books, 243 chapters)
  {
    id: 'job',
    name: 'Job',
    shortName: 'Job',
    testament: 'OT',
    division: 'Poetry & Wisdom',
    chapters: 42,
    theme: 'Endurance & Sovereignty',
    summary:
      'A poetic reflection on suffering, honest questioning, and trusting wisdom beyond human sight.',
  },
  {
    id: 'psalms',
    name: 'Psalms',
    shortName: 'Ps',
    testament: 'OT',
    division: 'Poetry & Wisdom',
    chapters: 150,
    theme: 'Songs, Prayer & Praise',
    summary:
      'One hundred fifty sacred songs spanning lament, gratitude, trust, and joyful celebration.',
  },
  {
    id: 'proverbs',
    name: 'Proverbs',
    shortName: 'Prov',
    testament: 'OT',
    division: 'Poetry & Wisdom',
    chapters: 31,
    theme: 'Practical Wisdom',
    summary:
      'Guidance for daily integrity, speech, friendship, stewardship, and discernment.',
  },
  {
    id: 'ecclesiastes',
    name: 'Ecclesiastes',
    shortName: 'Eccl',
    testament: 'OT',
    division: 'Poetry & Wisdom',
    chapters: 12,
    theme: 'Meaning & Purpose',
    summary:
      'The Teacher examines seasons of life and concludes that lasting purpose rests in reverence and obedience.',
  },
  {
    id: 'songofsolomon',
    name: 'Song of Solomon',
    shortName: 'Song',
    testament: 'OT',
    division: 'Poetry & Wisdom',
    chapters: 8,
    theme: 'Love & Devotion',
    summary:
      'Lyrical poetry celebrating faithful love, beauty, and joyful companionship.',
  },

  // Old Testament — Major Prophets (5 books, 183 chapters)
  {
    id: 'isaiah',
    name: 'Isaiah',
    shortName: 'Isa',
    testament: 'OT',
    division: 'Major Prophets',
    chapters: 66,
    theme: 'Holiness, Comfort & Hope',
    summary:
      'Grand visions of justice, restoration, the faithful Servant, and a renewed creation.',
  },
  {
    id: 'jeremiah',
    name: 'Jeremiah',
    shortName: 'Jer',
    testament: 'OT',
    division: 'Major Prophets',
    chapters: 52,
    theme: 'Faithful Warning & New Covenant',
    summary:
      'Jeremiah pleads for sincere hearts and announces the promise of a covenant written within.',
  },
  {
    id: 'lamentations',
    name: 'Lamentations',
    shortName: 'Lam',
    testament: 'OT',
    division: 'Major Prophets',
    chapters: 5,
    theme: 'Grief & Unfailing Mercy',
    summary:
      'Poetic laments over fallen Jerusalem illuminated by hope in mercies renewed every morning.',
  },
  {
    id: 'ezekiel',
    name: 'Ezekiel',
    shortName: 'Ezek',
    testament: 'OT',
    division: 'Major Prophets',
    chapters: 48,
    theme: 'Glory, Renewal & Restoration',
    summary:
      'Dramatic visions among the exiles depicting new hearts, dry bones restored, and healing waters.',
  },
  {
    id: 'daniel',
    name: 'Daniel',
    shortName: 'Dan',
    testament: 'OT',
    division: 'Major Prophets',
    chapters: 12,
    theme: 'Steadfastness & Kingdoms',
    summary:
      'Stories of unwavering faith in Babylon alongside visions of enduring hope.',
  },

  // Old Testament — Minor Prophets (12 books, 67 chapters)
  {
    id: 'hosea',
    name: 'Hosea',
    shortName: 'Hos',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 14,
    theme: 'Redeeming Love',
    summary: 'A vivid portrait of persistent mercy calling wandering hearts home.',
  },
  {
    id: 'joel',
    name: 'Joel',
    shortName: 'Joel',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 3,
    theme: 'Return & Outpouring',
    summary: 'A call to return wholeheartedly with the promise of renewed blessing.',
  },
  {
    id: 'amos',
    name: 'Amos',
    shortName: 'Amos',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 9,
    theme: 'Justice & Righteousness',
    summary: 'A shepherd-prophet urges justice to flow down like a mighty stream.',
  },
  {
    id: 'obadiah',
    name: 'Obadiah',
    shortName: 'Obad',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 1,
    theme: 'Humility & Accountability',
    summary: 'A concise message against pride and mistreatment of neighbors.',
  },
  {
    id: 'jonah',
    name: 'Jonah',
    shortName: 'Jonah',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 4,
    theme: 'Compassion for All',
    summary: 'A reluctant messenger learns the breadth of mercy toward Nineveh.',
  },
  {
    id: 'micah',
    name: 'Micah',
    shortName: 'Mic',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 7,
    theme: 'Justice, Mercy & Humility',
    summary: 'A vision of peace, humble walking, and a promised leader from Bethlehem.',
  },
  {
    id: 'nahum',
    name: 'Nahum',
    shortName: 'Nah',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 3,
    theme: 'Refuge & Deliverance',
    summary: 'Comfort for the oppressed and assurance that cruelty does not endure forever.',
  },
  {
    id: 'habakkuk',
    name: 'Habakkuk',
    shortName: 'Hab',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 3,
    theme: 'Faith Amid Mystery',
    summary: 'Honest dialogue turning from anxious questioning into steadfast joy.',
  },
  {
    id: 'zephaniah',
    name: 'Zephaniah',
    shortName: 'Zeph',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 3,
    theme: 'Restoration & Rejoicing',
    summary: 'A call to seek humility ending in songs of restoration.',
  },
  {
    id: 'haggai',
    name: 'Haggai',
    shortName: 'Hag',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 2,
    theme: 'Renewed Priorities',
    summary: 'Encouragement to rebuild the neglected temple with courage.',
  },
  {
    id: 'zechariah',
    name: 'Zechariah',
    shortName: 'Zech',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 14,
    theme: 'Visions of Hope',
    summary: 'Symbolic visions pointing toward restored worship and a humble king of peace.',
  },
  {
    id: 'malachi',
    name: 'Malachi',
    shortName: 'Mal',
    testament: 'OT',
    division: 'Minor Prophets',
    chapters: 4,
    theme: 'Wholehearted Devotion',
    summary: 'The closing Old Testament call to faithfulness and anticipation of the sunrise of righteousness.',
  },

  // New Testament — Gospels (4 books, 89 chapters)
  {
    id: 'matthew',
    name: 'Matthew',
    shortName: 'Matt',
    testament: 'NT',
    division: 'Gospels',
    chapters: 28,
    theme: 'The Kingdom of Heaven',
    summary:
      'The life, teaching, Sermon on the Mount, parables, and resurrection of Jesus presented as the promised King.',
  },
  {
    id: 'mark',
    name: 'Mark',
    shortName: 'Mark',
    testament: 'NT',
    division: 'Gospels',
    chapters: 16,
    theme: 'Action & Servant Leadership',
    summary:
      'A brisk, vivid narrative highlighting Jesus’ compassion, miracles, and servant mission.',
  },
  {
    id: 'luke',
    name: 'Luke',
    shortName: 'Luke',
    testament: 'NT',
    division: 'Gospels',
    chapters: 24,
    theme: 'Compassion for Every Nation',
    summary:
      'An orderly historical account featuring beloved parables of mercy, joy, and welcoming grace.',
  },
  {
    id: 'john',
    name: 'John',
    shortName: 'John',
    testament: 'NT',
    division: 'Gospels',
    chapters: 21,
    theme: 'Light, Truth & Eternal Life',
    summary:
      'Seven miraculous signs and reflective conversations inviting readers into abiding belief.',
  },

  // New Testament — Acts (1 book, 28 chapters)
  {
    id: 'acts',
    name: 'Acts',
    shortName: 'Acts',
    testament: 'NT',
    division: 'Acts',
    chapters: 28,
    theme: 'The Early Church Journey',
    summary:
      'From Pentecost in Jerusalem to the Mediterranean voyages of Paul, the message reaches new horizons.',
  },

  // New Testament — Pauline Letters (13 books, 87 chapters)
  {
    id: 'romans',
    name: 'Romans',
    shortName: 'Rom',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 16,
    theme: 'Grace, Faith & Renewal',
    summary:
      'A sweeping exposition of grace, peace, hope, and transformed daily living.',
  },
  {
    id: '1corinthians',
    name: '1 Corinthians',
    shortName: '1 Cor',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 16,
    theme: 'Unity, Love & Wisdom',
    summary:
      'Practical counsel for community harmony, including the timeless portrait of enduring love.',
  },
  {
    id: '2corinthians',
    name: '2 Corinthians',
    shortName: '2 Cor',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 13,
    theme: 'Strength in Weakness',
    summary:
      'Encouragement regarding comfort in trials, generosity, and reconciliation.',
  },
  {
    id: 'galatians',
    name: 'Galatians',
    shortName: 'Gal',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 6,
    theme: 'Freedom & Fruit of the Spirit',
    summary:
      'A celebration of spiritual freedom expressed through love, joy, peace, and kindness.',
  },
  {
    id: 'ephesians',
    name: 'Ephesians',
    shortName: 'Eph',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 6,
    theme: 'Purpose & Unity',
    summary:
      'Reflections on spiritual blessings, harmonious community, and steadfast armor of truth.',
  },
  {
    id: 'philippians',
    name: 'Philippians',
    shortName: 'Phil',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 4,
    theme: 'Joy & Humility',
    summary:
      'A warm letter encouraging gratitude, peace of mind, and humble service.',
  },
  {
    id: 'colossians',
    name: 'Colossians',
    shortName: 'Col',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 4,
    theme: 'Preeminence & Renewal',
    summary:
      'A focus on wisdom, thankful living, and compassion in every relationship.',
  },
  {
    id: '1thessalonians',
    name: '1 Thessalonians',
    shortName: '1 Thess',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 5,
    theme: 'Encouragement & Watchfulness',
    summary:
      'Words of praise and hope for a resilient young community.',
  },
  {
    id: '2thessalonians',
    name: '2 Thessalonians',
    shortName: '2 Thess',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 3,
    theme: 'Steadfast Perseverance',
    summary:
      'Guidance to remain calm, diligent, and faithful while awaiting future hope.',
  },
  {
    id: '1timothy',
    name: '1 Timothy',
    shortName: '1 Tim',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 6,
    theme: 'Character & Leadership',
    summary:
      'Mentoring counsel on healthy teaching, integrity, and care for every generation.',
  },
  {
    id: '2timothy',
    name: '2 Timothy',
    shortName: '2 Tim',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 4,
    theme: 'Finishing the Race',
    summary:
      'Paul’s heartfelt final letter encouraging courage, scripture study, and endurance.',
  },
  {
    id: 'titus',
    name: 'Titus',
    shortName: 'Titus',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 3,
    theme: 'Good Works & Integrity',
    summary:
      'Practical direction for cultivating trustworthiness and gracious conduct on Crete.',
  },
  {
    id: 'philemon',
    name: 'Philemon',
    shortName: 'Phlm',
    testament: 'NT',
    division: 'Pauline Letters',
    chapters: 1,
    theme: 'Forgiveness & Reconciliation',
    summary:
      'A personal appeal for mercy, restoring broken bonds in brotherhood.',
  },

  // New Testament — General Letters (8 books, 34 chapters)
  {
    id: 'hebrews',
    name: 'Hebrews',
    shortName: 'Heb',
    testament: 'NT',
    division: 'General Letters',
    chapters: 13,
    theme: 'Enduring Faith & Better Hope',
    summary:
      'Celebrates faithful examples through history and invites readers to run with perseverance.',
  },
  {
    id: 'james',
    name: 'James',
    shortName: 'Jas',
    testament: 'NT',
    division: 'General Letters',
    chapters: 5,
    theme: 'Living Wisdom in Action',
    summary:
      'Straightforward guidance connecting genuine faith with speech, patience, and mercy.',
  },
  {
    id: '1peter',
    name: '1 Peter',
    shortName: '1 Pet',
    testament: 'NT',
    division: 'General Letters',
    chapters: 5,
    theme: 'Hope Amid Trials',
    summary:
      'Encouragement to hold fast to gentle courage and living hope.',
  },
  {
    id: '2peter',
    name: '2 Peter',
    shortName: '2 Pet',
    testament: 'NT',
    division: 'General Letters',
    chapters: 3,
    theme: 'Growth & Discernment',
    summary:
      'A reminder to grow steadily in virtue, knowledge, and perseverance.',
  },
  {
    id: '1john',
    name: '1 John',
    shortName: '1 John',
    testament: 'NT',
    division: 'General Letters',
    chapters: 5,
    theme: 'Light & Genuine Love',
    summary:
      'Warm teaching on walking in the light, truth, and sacrificial care for others.',
  },
  {
    id: '2john',
    name: '2 John',
    shortName: '2 John',
    testament: 'NT',
    division: 'General Letters',
    chapters: 1,
    theme: 'Truth & Love Together',
    summary:
      'A short letter balancing unwavering truth with steadfast hospitality.',
  },
  {
    id: '3john',
    name: '3 John',
    shortName: '3 John',
    testament: 'NT',
    division: 'General Letters',
    chapters: 1,
    theme: 'Generous Hospitality',
    summary:
      'Commends faithful service and welcoming travelers who share truth.',
  },
  {
    id: 'jude',
    name: 'Jude',
    shortName: 'Jude',
    testament: 'NT',
    division: 'General Letters',
    chapters: 1,
    theme: 'Standing Firm in Mercy',
    summary:
      'An urgent closing call to remain anchored in faith, prayer, and mercy.',
  },

  // New Testament — Prophecy (1 book, 22 chapters)
  {
    id: 'revelation',
    name: 'Revelation',
    shortName: 'Rev',
    testament: 'NT',
    division: 'Prophecy',
    chapters: 22,
    theme: 'Victory & New Creation',
    summary:
      'Poetic visions culminating in a renewed heaven and earth where every tear is wiped away.',
  },
];

// Build indexed catalog with exact global chapter offsets (1–1,189)
let runningIndex = 1;
export const BIBLE_BOOKS: BibleBook[] = RAW_BOOKS.map((book, idx) => {
  const entry: BibleBook = {
    ...book,
    hasPlayable3D: Boolean(book.hasPlayable3D),
    order: idx + 1,
    startGlobalIndex: runningIndex,
  };
  runningIndex += book.chapters;
  return entry;
});

export const TOTAL_BOOKS = BIBLE_BOOKS.length; // 66
export const TOTAL_CHAPTERS = runningIndex - 1; // 1189
export const OT_BOOKS = BIBLE_BOOKS.filter((b) => b.testament === 'OT');
export const NT_BOOKS = BIBLE_BOOKS.filter((b) => b.testament === 'NT');
export const OT_CHAPTER_COUNT = OT_BOOKS.reduce((sum, b) => sum + b.chapters, 0); // 929
export const NT_CHAPTER_COUNT = NT_BOOKS.reduce((sum, b) => sum + b.chapters, 0); // 260

export function getBookById(bookId: string): BibleBook {
  return BIBLE_BOOKS.find((b) => b.id === bookId) || BIBLE_BOOKS[0];
}

export function getGlobalChapterIndex(bookId: string, chapter: number): number {
  const book = getBookById(bookId);
  const clamped = Math.max(1, Math.min(book.chapters, chapter));
  return book.startGlobalIndex + (clamped - 1);
}

export function getCoordinateByGlobalIndex(globalIndex: number): ChapterCoordinate {
  const clamped = Math.max(1, Math.min(TOTAL_CHAPTERS, globalIndex));
  for (let i = BIBLE_BOOKS.length - 1; i >= 0; i--) {
    const b = BIBLE_BOOKS[i];
    if (clamped >= b.startGlobalIndex) {
      const chapter = clamped - b.startGlobalIndex + 1;
      return {
        bookId: b.id,
        bookName: b.name,
        chapter,
        globalIndex: clamped,
        testament: b.testament,
        nkjvRef: `${b.name} ${chapter} (NKJV)`,
      };
    }
  }
  const first = BIBLE_BOOKS[0];
  return {
    bookId: first.id,
    bookName: first.name,
    chapter: 1,
    globalIndex: 1,
    testament: first.testament,
    nkjvRef: `${first.name} 1 (NKJV)`,
  };
}

export function getDivisionsForTestament(testament: Testament): BookDivision[] {
  const seen = new Set<BookDivision>();
  const list: BookDivision[] = [];
  for (const b of BIBLE_BOOKS) {
    if (b.testament === testament && !seen.has(b.division)) {
      seen.add(b.division);
      list.push(b.division);
    }
  }
  return list;
}

export const GENESIS_1_FULL_TEXT = `The History of Creation
1 In the beginning God created the heavens and the earth.
2 The earth was without form, and void; and darkness was on the face of the deep. And the Spirit of God was hovering over the face of the waters.
3 Then God said, “Let there be light”; and there was light.
4 And God saw the light, that it was good; and God divided the light from the darkness.
5 God called the light Day, and the darkness He called Night. So the evening and the morning were the first day.
6 Then God said, “Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.”
7 Thus God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament; and it was so.
8 And God called the firmament Heaven. So the evening and the morning were the second day.
9 Then God said, “Let the waters under the heavens be gathered together into one place, and let the dry land appear”; and it was so.
10 And God called the dry land Earth, and the gathering together of the waters He called Seas. And God saw that it was good.
11 Then God said, “Let the earth bring forth grass, the herb that yields seed, and the fruit tree that yields fruit according to its kind, whose seed is in itself, on the earth”; and it was so.
12 And the earth brought forth grass, the herb that yields seed according to its kind, and the tree that yields fruit, whose seed is in itself according to its kind. And God saw that it was good.
13 So the evening and the morning were the third day.
14 Then God said, “Let there be lights in the firmament of the heavens to divide the day from the night; and let them be for signs and seasons, and for days and years;
15 and let them be for lights in the firmament of the heavens to give light on the earth”; and it was so.
16 Then God made two great lights: the greater light to rule the day, and the lesser light to rule the night. He made the stars also.
17 God set them in the firmament of the heavens to give light on the earth,
18 and to rule over the day and over the night, and to divide the light from the darkness. And God saw that it was good.
19 So the evening and the morning were the fourth day.
20 Then God said, “Let the waters abound with an abundance of living creatures, and let birds fly above the earth across the face of the firmament of the heavens.”
21 So God created great sea creatures and every living thing that moves, with which the waters abounded, according to their kind, and every winged bird according to its kind. And God saw that it was good.
22 And God blessed them, saying, “Be fruitful and multiply, and fill the waters in the seas, and let birds multiply on the earth.”
23 So the evening and the morning were the fifth day.
24 Then God said, “Let the earth bring forth the living creature according to its kind: cattle and creeping thing and beast of the earth, each according to its kind”; and it was so.
25 And God made the beast of the earth according to its kind, cattle according to its kind, and everything that creeps on the earth according to its kind. And God saw that it was good.
26 Then God said, “Let Us make man in Our image, according to Our likeness; let them have dominion over the fish of the sea, over the birds of the air, and over the cattle, over all the earth and over every creeping thing that creeps on the earth.”
27 So God created man in His own image; in the image of God He created him; male and female He created them.
28 Then God blessed them, and God said to them, “Be fruitful and multiply; fill the earth and subdue it; have dominion over the fish of the sea, over the birds of the air, and over every living thing that moves on the earth.”
29 And God said, “See, I have given you every herb that yields seed which is on the face of all the earth, and every tree whose fruit yields seed; to you it shall be for food.
30 Also, to every beast of the earth, to every bird of the air, and to everything that creeps on the earth, in which there is life, I have given every green herb for food”; and it was so.
31 Then God saw everything that He had made, and indeed it was very good. So the evening and the morning were the sixth day.`;

export function getDefaultChapterText(
  bookId: string,
  chapter: number
): { text: string; label: string } | null {
  if (bookId === 'genesis' && chapter === 1) {
    return { text: GENESIS_1_FULL_TEXT, label: 'Genesis 1 (Provided Text)' };
  }
  return null;
}

// Genesis Chapter 1 — First Playable 3D Demonstration Content
export const GENESIS_1_MISSIONS: CreationMission[] = [
  {
    day: 1,
    title: 'Day 1: Light & Darkness',
    subtitle: 'God Said, “Let There Be Light”',
    nkjvRef: 'Genesis 1:1–5 (NKJV)',
    retelling:
      '1 In the beginning God created the heavens and the earth. 2 The earth was without form, and void; and darkness was on the face of the deep. And the Spirit of God was hovering over the face of the waters. 3 Then God said, “Let there be light”; and there was light. 4 And God saw the light, that it was good; and God divided the light from the darkness. 5 God called the light Day, and the darkness He called Night. So the evening and the morning were the first day.',
    objective: 'Walk to the golden beacon on the central stone ridge to witness God’s first light.',
    position: { x: 0, z: -8 },
    colorHex: '#f5c76b',
  },
  {
    day: 2,
    title: 'Day 2: Sky & Expanse',
    subtitle: 'God Made the Firmament',
    nkjvRef: 'Genesis 1:6–8 (NKJV)',
    retelling:
      '6 Then God said, “Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.” 7 Thus God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament; and it was so. 8 And God called the firmament Heaven. So the evening and the morning were the second day.',
    objective: 'Follow the northern terrace to behold the firmament and clouds God made.',
    position: { x: -12, z: -13 },
    colorHex: '#7cc4fa',
  },
  {
    day: 3,
    title: 'Day 3: Land & Vegetation',
    subtitle: 'God Gathered the Seas & Clothed the Earth',
    nkjvRef: 'Genesis 1:9–13 (NKJV)',
    retelling:
      '9 Then God said, “Let the waters under the heavens be gathered together into one place, and let the dry land appear”; and it was so. 10 And God called the dry land Earth, and the gathering together of the waters He called Seas. And God saw that it was good. 11 Then God said, “Let the earth bring forth grass, the herb that yields seed, and the fruit tree that yields fruit according to its kind, whose seed is in itself, on the earth”; and it was so. 12 And the earth brought forth grass, the herb that yields seed according to its kind, and the tree that yields fruit, whose seed is in itself according to its kind. And God saw that it was good. 13 So the evening and the morning were the third day.',
    objective: 'Journey east across the ridge to see the earth, seas, grass, and fruit trees God made.',
    position: { x: 13, z: -10 },
    colorHex: '#7bc47f',
  },
  {
    day: 4,
    title: 'Day 4: Sun, Moon & Stars',
    subtitle: 'God Set the Lights in the Heavens',
    nkjvRef: 'Genesis 1:14–19 (NKJV)',
    retelling:
      '14 Then God said, “Let there be lights in the firmament of the heavens to divide the day from the night; and let them be for signs and seasons, and for days and years; 15 and let them be for lights in the firmament of the heavens to give light on the earth”; and it was so. 16 Then God made two great lights: the greater light to rule the day, and the lesser light to rule the night. He made the stars also. 17 God set them in the firmament of the heavens to give light on the earth, 18 and to rule over the day and over the night, and to divide the light from the darkness. And God saw that it was good. 19 So the evening and the morning were the fourth day.',
    objective: 'Visit the western crest to see the sun, moon, and stars God set in the heavens.',
    position: { x: -14, z: 4 },
    colorHex: '#f2b84b',
  },
  {
    day: 5,
    title: 'Day 5: Creatures of Sea & Sky',
    subtitle: 'God Filled the Waters & Open Sky',
    nkjvRef: 'Genesis 1:20–23 (NKJV)',
    retelling:
      '20 Then God said, “Let the waters abound with an abundance of living creatures, and let birds fly above the earth across the face of the firmament of the heavens.” 21 So God created great sea creatures and every living thing that moves, with which the waters abounded, according to their kind, and every winged bird according to its kind. And God saw that it was good. 22 And God blessed them, saying, “Be fruitful and multiply, and fill the waters in the seas, and let birds multiply on the earth.” 23 So the evening and the morning were the fifth day.',
    objective: 'Head toward the southern cove to witness the sea creatures and birds God created.',
    position: { x: 12, z: 7 },
    colorHex: '#63d2d6',
  },
  {
    day: 6,
    title: 'Day 6: Land Life & Humanity',
    subtitle: 'God Created Man in His Own Image',
    nkjvRef: 'Genesis 1:24–31 (NKJV)',
    retelling:
      '24 Then God said, “Let the earth bring forth the living creature according to its kind: cattle and creeping thing and beast of the earth, each according to its kind”; and it was so. 25 And God made the beast of the earth according to its kind, cattle according to its kind, and everything that creeps on the earth according to its kind. And God saw that it was good. 26 Then God said, “Let Us make man in Our image, according to Our likeness; let them have dominion over the fish of the sea, over the birds of the air, and over the cattle, over all the earth and over every creeping thing that creeps on the earth.” 27 So God created man in His own image; in the image of God He created him; male and female He created them. 28 Then God blessed them, and God said to them, “Be fruitful and multiply; fill the earth and subdue it; have dominion over the fish of the sea, over the birds of the air, and over every living thing that moves on the earth.” 29 And God said, “See, I have given you every herb that yields seed which is on the face of all the earth, and every tree whose fruit yields seed; to you it shall be for food. 30 Also, to every beast of the earth, to every bird of the air, and to everything that creeps on the earth, in which there is life, I have given every green herb for food”; and it was so. 31 Then God saw everything that He had made, and indeed it was very good. So the evening and the morning were the sixth day.',
    objective: 'Reach the sunlit summit pavilion to witness Day 6 and unlock the Genesis 1 Quiz.',
    position: { x: 0, z: 12 },
    colorHex: '#e6c280',
  },
];

export const GENESIS_1_QUIZ: QuizQuestion[] = [
  {
    id: 'g1_q1',
    question: 'What did God create on the first day when He said, “Let there be light”?',
    options: ['Trees and seed-bearing plants', 'Light, separated from darkness', 'The sun, moon, and stars', 'Birds and sea creatures'],
    correctIndex: 1,
    explanation:
      'In Genesis 1:3–5, God spoke light into existence first, separating light from darkness and calling them Day and Night.',
  },
  {
    id: 'g1_q2',
    question: 'On which creation day did God bring forth dry land, seas, grass, and fruit trees?',
    options: ['Day 2', 'Day 3', 'Day 4', 'Day 5'],
    correctIndex: 1,
    explanation:
      'On Day 3 (Genesis 1:9–13), God gathered the waters into seas, revealed dry land, and brought forth vegetation.',
  },
  {
    id: 'g1_q3',
    question: 'What purpose did God give the sun, moon, and stars on Day 4?',
    options: [
      'To divide dry ground from oceans',
      'To create wind and rain',
      'To mark seasons, days, and years and give light',
      'To name the creatures of the earth',
    ],
    correctIndex: 2,
    explanation:
      'In Genesis 1:14–18, God set the great lights in the sky to govern day and night and serve as signs for seasons, days, and years.',
  },
  {
    id: 'g1_q4',
    question: 'What did God create to fill the waters and the open sky on Day 5?',
    options: [
      'Fish/living sea creatures and winged birds',
      'Livestock and creeping creatures',
      'Flowering meadows and cedar trees',
      'Mountains and desert valleys',
    ],
    correctIndex: 0,
    explanation:
      'On Day 5 (Genesis 1:20–23), God filled the seas with living creatures and the sky with winged birds, and blessed them.',
  },
  {
    id: 'g1_q5',
    question: 'After God finished all six days of creation, how did He describe everything He had made?',
    options: ['Complete and silent', 'Very good', 'Still unfinished', 'Ready to change'],
    correctIndex: 1,
    explanation:
      'Genesis 1:31 concludes that God saw everything He had made, and indeed it was very good.',
  },
];

// Original story card & quiz generator for chapters 2–1,189 (foundation framework)
export function getChapterStudyContent(bookId: string, chapter: number): {
  title: string;
  nkjvRef: string;
  summary: string;
  objectives: string[];
  quiz: QuizQuestion[];
} {
  const book = getBookById(bookId);
  if (book.id === 'genesis' && chapter === 1) {
    return {
      title: 'The Dawn of Creation',
      nkjvRef: 'Genesis 1:1–31 (NKJV)',
      summary:
        'Explore the six days of God’s creation in a playable 3D island sanctuary—from “Let there be light” to sky, seas, dry land, sun, moon, stars, living creatures, and humanity made in God’s image.',
      objectives: GENESIS_1_MISSIONS.map((m) => m.title),
      quiz: GENESIS_1_QUIZ,
    };
  }

  if (book.id === 'genesis' && chapter === 2) {
    return {
      title: 'The Seventh Day & the Garden of Eden',
      nkjvRef: 'Genesis 2:1–25 (NKJV)',
      summary:
        'God finishes His work of creation and blesses the seventh day, making it holy. He forms Adam from the dust of the ground, breathes into him the breath of life, plants the Garden of Eden with its rivers and trees, calls Adam to name the living creatures, and creates Eve as his companion.',
      objectives: [
        'Read or add Genesis Chapter 2 scripture text',
        'Remember why God blessed and sanctified the seventh day',
        'Complete the Genesis 2 quiz to unlock Genesis Chapter 3',
      ],
      quiz: [
        {
          id: 'g2_q1',
          question: 'What did God do on the seventh day after completing creation?',
          options: [
            'He made the stars and moon',
            'He rested from His work, blessed the seventh day, and made it holy',
            'He flooded the earth',
            'He moved Adam east of Eden',
          ],
          correctIndex: 1,
          explanation:
            'In Genesis 2:2–3, God rested from all His work on the seventh day, blessed it, and sanctified it.',
        },
        {
          id: 'g2_q2',
          question: 'From what did God form Adam, and how did he become a living being?',
          options: [
            'From stone and water',
            'From the dust of the ground and the breath of life from God',
            'From cedar wood and light',
            'From sea foam and wind',
          ],
          correctIndex: 1,
          explanation:
            'Genesis 2:7 records that God formed man from the dust of the ground and breathed into his nostrils the breath of life.',
        },
        {
          id: 'g2_q3',
          question: 'What task did God give Adam regarding the garden and living creatures?',
          options: [
            'To build a stone tower',
            'To tend and keep the garden and name the animals',
            'To sail across the great ocean',
            'To store grain for seven years',
          ],
          correctIndex: 1,
          explanation:
            'God placed Adam in Eden to tend and keep it (Genesis 2:15) and brought the animals to him to name (Genesis 2:19–20).',
        },
      ],
    };
  }

  if (book.id === 'genesis' && chapter === 3) {
    return {
      title: 'The Fall & the Promise of Redemption',
      nkjvRef: 'Genesis 3:1–24 (NKJV)',
      summary:
        'The serpent deceives Eve into doubting God’s word, and both Adam and Eve eat from the forbidden tree. They hide in shame, yet God seeks them out, pronounces the consequences of sin, gives the first promise of future victory over the serpent, clothes them with garments of skin, and sends them out of Eden.',
      objectives: [
        'Read or add Genesis Chapter 3 scripture text',
        'Reflect on God’s mercy in seeking Adam and Eve and clothing them',
        'Complete the Genesis 3 quiz to unlock Genesis Chapter 4',
      ],
      quiz: [
        {
          id: 'g3_q1',
          question: 'How did the serpent tempt Eve in the garden?',
          options: [
            'By commanding her to build an altar',
            'By questioning and contradicting God’s command',
            'By bringing her a basket of fruit',
            'By singing a lullaby',
          ],
          correctIndex: 1,
          explanation:
            'In Genesis 3:1–5, the serpent questioned what God said and denied the consequence God had warned of.',
        },
        {
          id: 'g3_q2',
          question: 'What did Adam and Eve do when they heard God walking in the garden?',
          options: [
            'They ran joyfully to meet Him',
            'They hid themselves among the trees',
            'They left the garden immediately',
            'They planted new trees',
          ],
          correctIndex: 1,
          explanation:
            'Genesis 3:8 records that Adam and Eve hid from the presence of the Lord God among the trees.',
        },
        {
          id: 'g3_q3',
          question: 'How did God show care for Adam and Eve before they left the garden?',
          options: [
            'He made tunics of skin to clothe them',
            'He gave them a chariot',
            'He built them a stone palace',
            'He erased the rivers of Eden',
          ],
          correctIndex: 0,
          explanation:
            'In Genesis 3:21, the Lord God made tunics of skin and clothed Adam and Eve.',
        },
      ],
    };
  }

  if (book.id === 'genesis' && chapter === 4) {
    return {
      title: 'Cain, Abel & the Choice of the Heart',
      nkjvRef: 'Genesis 4:1–26 (NKJV)',
      summary:
        'Adam and Eve’s sons Cain and Abel bring offerings to the Lord. God respects Abel’s offering and warns Cain that sin lies waiting at the door—urging him to rule over it. In jealousy Cain harms his brother, faces God’s justice, and later Eve bears Seth as people begin calling on the name of the Lord.',
      objectives: [
        'Read or add Genesis Chapter 4 scripture text',
        'Notice God’s warning to Cain to do well and master sin',
        'Complete the Genesis 4 quiz to unlock Genesis Chapter 5',
      ],
      quiz: [
        {
          id: 'g4_q1',
          question: 'What were the occupations of Cain and Abel?',
          options: [
            'Cain was a fisherman and Abel was a carpenter',
            'Cain was a tiller of the ground and Abel was a keeper of sheep',
            'Both were builders of cities',
            'Cain was a shepherd and Abel was a farmer',
          ],
          correctIndex: 1,
          explanation:
            'Genesis 4:2 states that Abel was a keeper of sheep, and Cain was a tiller of the ground.',
        },
        {
          id: 'g4_q2',
          question: 'What did God warn Cain when his anger rose?',
          options: [
            'To flee across the sea',
            'That sin lies at the door and he must rule over it',
            'To stop planting crops forever',
            'To build a wall around his field',
          ],
          correctIndex: 1,
          explanation:
            'In Genesis 4:7, the Lord warned Cain that if he did well he would be accepted, and sin crouched at the door desiring him.',
        },
        {
          id: 'g4_q3',
          question: 'Which son was born to Adam and Eve after Abel’s death?',
          options: ['Noah', 'Enoch', 'Seth', 'Lamech'],
          correctIndex: 2,
          explanation:
            'In Genesis 4:25, Eve bore another son and named him Seth, and in his time people began to call on the name of the Lord.',
        },
      ],
    };
  }

  if (book.id === 'genesis' && chapter === 5) {
    return {
      title: 'The Generations from Adam to Noah',
      nkjvRef: 'Genesis 5:1–32 (NKJV)',
      summary:
        'Tracing God’s faithful line from Adam through Seth down to Noah, this chapter highlights Enoch—who walked closely with God and was taken by Him—and closes with Noah and his sons Shem, Ham, and Japheth.',
      objectives: [
        'Read or add Genesis Chapter 5 scripture text',
        'Remember Enoch’s faithful walk with God',
        'Complete the Genesis 5 quiz to unlock Genesis Chapter 6',
      ],
      quiz: [
        {
          id: 'g5_q1',
          question: 'Who walked faithfully with God and was taken by Him?',
          options: ['Enoch', 'Methuselah', 'Seth', 'Enosh'],
          correctIndex: 0,
          explanation:
            'Genesis 5:24 says Enoch walked with God, and he was not, for God took him.',
        },
        {
          id: 'g5_q2',
          question: 'Which patriarch in Genesis 5 lived the longest recorded life (969 years)?',
          options: ['Adam', 'Jared', 'Methuselah', 'Lamech'],
          correctIndex: 2,
          explanation:
            'Genesis 5:27 records that all the days of Methuselah were 969 years.',
        },
        {
          id: 'g5_q3',
          question: 'Who were Noah’s three sons introduced at the end of Genesis 5?',
          options: [
            'Cain, Abel, and Seth',
            'Shem, Ham, and Japheth',
            'Abraham, Isaac, and Jacob',
            'Peter, James, and John',
          ],
          correctIndex: 1,
          explanation:
            'Genesis 5:32 names Noah’s sons as Shem, Ham, and Japheth.',
        },
      ],
    };
  }

  const curated = getCuratedChapterStudy(book.id, chapter);
  if (curated) return curated;

  return buildChapterSpecificStudy(book, chapter, BIBLE_BOOKS);
}
