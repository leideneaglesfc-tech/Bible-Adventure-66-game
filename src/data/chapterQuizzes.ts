import { BibleBook, BookDivision, QuizQuestion } from '../types/game';
import { GENESIS_12_TO_30_STUDIES } from './genesis12to30Quizzes';
import { GENESIS_31_TO_41_STUDIES } from './genesis31to41Quizzes';
import { GENESIS_42_TO_50_STUDIES } from './genesis42to50Quizzes';

export interface ChapterStudyContent {
  title: string;
  nkjvRef: string;
  summary: string;
  objectives: string[];
  quiz: QuizQuestion[];
}

const ALL_DIVISIONS: BookDivision[] = [
  'Law',
  'History',
  'Poetry & Wisdom',
  'Major Prophets',
  'Minor Prophets',
  'Gospels',
  'Acts',
  'Pauline Letters',
  'General Letters',
  'Prophecy',
];

/**
 * Curated, scripture-accurate chapter-specific quizzes keyed by `${bookId}:${chapter}`.
 * Covers Genesis 6–11 (completing the full Genesis 1–11 sequence alongside bibleCatalog.ts)
 * plus landmark opening and closing chapters across Scripture.
 */
const CURATED_CHAPTER_STUDIES: Record<string, ChapterStudyContent> = {
  'genesis:6': {
    title: 'Noah & the Ark Prepared',
    nkjvRef: 'Genesis 6:1–22 (NKJV)',
    summary:
      'As wickedness and violence fill the earth, Noah finds grace in the eyes of the Lord. God reveals His plan for the flood and instructs Noah to build an ark of gopherwood with pitch, rooms, decks, and food for his family and every kind of living creature.',
    objectives: [
      'Witness why Noah found grace in the eyes of the Lord',
      'Learn God’s exact instructions for building the ark of gopherwood',
      'Complete the Genesis 6 quiz to unlock Genesis Chapter 7',
    ],
    quiz: [
      {
        id: 'g6_q1',
        question: 'Why was Noah spared when God looked upon the corrupt earth?',
        options: [
          'He built the tallest stone tower',
          'He found grace in the eyes of the Lord and walked with God',
          'He moved across the eastern sea',
          'He owned the largest flock of sheep',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 6:8–9 records that Noah found grace in the eyes of the Lord, was a just man, and walked with God.',
      },
      {
        id: 'g6_q2',
        question: 'What wood and sealing material did God tell Noah to use for the ark?',
        options: [
          'Cedar wood sealed with clay',
          'Acacia wood covered with linen',
          'Gopherwood covered inside and outside with pitch',
          'Olive wood bound with bronze rings',
        ],
        correctIndex: 2,
        explanation:
          'In Genesis 6:14, God commanded Noah to make an ark of gopherwood and cover it inside and outside with pitch.',
      },
      {
        id: 'g6_q3',
        question: 'What were the dimensions of the ark in cubits (length × width × height)?',
        options: [
          '300 × 50 × 30 cubits',
          '100 × 40 × 20 cubits',
          '500 × 80 × 50 cubits',
          '200 × 25 × 15 cubits',
        ],
        correctIndex: 0,
        explanation:
          'Genesis 6:15 specifies that the ark was 300 cubits long, 50 cubits wide, and 30 cubits high, with three decks.',
      },
    ],
  },

  'genesis:7': {
    title: 'The Great Flood',
    nkjvRef: 'Genesis 7:1–24 (NKJV)',
    summary:
      'God invites righteous Noah and his household into the ark along with clean and unclean animals and birds. Seven days later, the fountains of the great deep break up and rain falls for forty days and forty nights, while the Lord Himself shuts Noah safely inside.',
    objectives: [
      'Follow Noah, his family, and the animals entering the ark',
      'Remember how the Lord Himself shut Noah inside the ark',
      'Complete the Genesis 7 quiz to unlock Genesis Chapter 8',
    ],
    quiz: [
      {
        id: 'g7_q1',
        question: 'How many days’ notice did God give Noah before the floodwaters began to fall?',
        options: ['Three days', 'Seven days', 'Fourteen days', 'Forty days'],
        correctIndex: 1,
        explanation:
          'In Genesis 7:4 and 7:10, God told Noah that after seven more days He would cause it to rain on the earth.',
      },
      {
        id: 'g7_q2',
        question: 'Who closed the door of the ark once Noah, his family, and the animals entered?',
        options: [
          'Shem, Ham, and Japheth',
          'Noah with a timber latch',
          'The Lord shut him in',
          'Noah’s wife sealed it with pitch',
        ],
        correctIndex: 2,
        explanation:
          'Genesis 7:16 states that all went in as God commanded Noah, “and the Lord shut him in.”',
      },
      {
        id: 'g7_q3',
        question: 'How long did the floodwaters prevail over the earth after the forty days of rain?',
        options: ['40 days', '70 days', '120 days', '150 days'],
        correctIndex: 3,
        explanation:
          'Genesis 7:24 records that the waters prevailed on the earth one hundred and fifty days.',
      },
    ],
  },

  'genesis:8': {
    title: 'Noah’s Deliverance & Altar',
    nkjvRef: 'Genesis 8:1–22 (NKJV)',
    summary:
      'God remembers Noah and sends a wind so the waters subside. The ark rests on the mountains of Ararat, the dove returns carrying a fresh olive leaf, and when the ground dries, Noah steps out and builds an altar where God promises seedtime and harvest shall not cease.',
    objectives: [
      'Trace the ark resting on Ararat and the dove’s olive leaf',
      'Honor Noah’s first act upon dry ground: building an altar',
      'Complete the Genesis 8 quiz to unlock Genesis Chapter 9',
    ],
    quiz: [
      {
        id: 'g8_q1',
        question: 'Where did the ark come to rest as the floodwaters receded?',
        options: [
          'Mount Sinai',
          'The mountains of Ararat',
          'The plains of Shinar',
          'Mount Carmel',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 8:4 records that in the seventh month, the ark rested on the mountains of Ararat.',
      },
      {
        id: 'g8_q2',
        question: 'What did the dove carry in her mouth on her second flight from the ark?',
        options: [
          'A stalk of barley',
          'A freshly plucked olive leaf',
          'A dry cedar twig',
          'A red fig',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 8:11, the dove returned in the evening with a freshly plucked olive leaf, showing the waters had receded.',
      },
      {
        id: 'g8_q3',
        question: 'What did Noah build immediately after leaving the ark with his family?',
        options: [
          'A watchtower of stone',
          'An altar to the Lord',
          'A walled city',
          'A bridge across the valley',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 8:20 says Noah built an altar to the Lord and offered burnt offerings, prompting God’s promise of enduring seasons.',
      },
    ],
  },

  'genesis:9': {
    title: 'God’s Covenant & Rainbow',
    nkjvRef: 'Genesis 9:1–29 (NKJV)',
    summary:
      'God blesses Noah and his sons to fill the earth, affirms the sacredness of human life made in His image, and establishes an everlasting covenant never again to destroy the earth with a flood—setting His rainbow in the cloud as the sign.',
    objectives: [
      'Remember God’s everlasting covenant and the rainbow sign',
      'Notice Shem and Japheth’s respect for their father Noah',
      'Complete the Genesis 9 quiz to unlock Genesis Chapter 10',
    ],
    quiz: [
      {
        id: 'g9_q1',
        question: 'What sign did God set in the cloud as a reminder of His covenant with all living creatures?',
        options: ['A pillar of smoke', 'The rainbow', 'A bright comet', 'A dove flying west'],
        correctIndex: 1,
        explanation:
          'In Genesis 9:12–16, God set His rainbow in the cloud as the sign of the everlasting covenant between Him and the earth.',
      },
      {
        id: 'g9_q2',
        question: 'What promise did God make regarding floodwaters in Genesis 9:11?',
        options: [
          'Rain would never fall again',
          'Never again would a flood destroy the earth',
          'The seas would completely dry up',
          'Every mountain would double in height',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 9:11 records God’s covenant that never again shall all flesh be cut off by floodwaters to destroy the earth.',
      },
      {
        id: 'g9_q3',
        question: 'How old was Noah when he died after living 350 years following the flood?',
        options: ['600 years', '777 years', '950 years', '969 years'],
        correctIndex: 2,
        explanation:
          'Genesis 9:28–29 tells us Noah lived 350 years after the flood, so all the days of Noah were 950 years.',
      },
    ],
  },

  'genesis:10': {
    title: 'Nations Descended from Noah',
    nkjvRef: 'Genesis 10:1–32 (NKJV)',
    summary:
      'From Noah’s three sons—Shem, Ham, and Japheth—the families, languages, and nations spread across the earth after the flood. The chapter introduces mighty hunter Nimrod in Shinar and Peleg, in whose days the earth was divided.',
    objectives: [
      'Trace the nations branching from Shem, Ham, and Japheth',
      'Note Nimrod’s cities in Shinar and Peleg’s name meaning',
      'Complete the Genesis 10 quiz to unlock Genesis Chapter 11',
    ],
    quiz: [
      {
        id: 'g10_q1',
        question: 'From which three brothers were all the nations of the earth divided after the flood?',
        options: [
          'Cain, Abel, and Seth',
          'Shem, Ham, and Japheth',
          'Abram, Nahor, and Haran',
          'Reuben, Simeon, and Levi',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 10:1 and 10:32 record that from the families of Shem, Ham, and Japheth the nations were divided on the earth.',
      },
      {
        id: 'g10_q2',
        question: 'Who is described as a “mighty hunter before the Lord” whose kingdom began in Babel and Shinar?',
        options: ['Eber', 'Cush', 'Nimrod', 'Sidon'],
        correctIndex: 2,
        explanation:
          'Genesis 10:8–10 introduces Nimrod as a mighty hunter before the Lord whose kingdom began with Babel, Erech, Accad, and Calneh.',
      },
      {
        id: 'g10_q3',
        question: 'Why was one of Eber’s sons named Peleg in Genesis 10:25?',
        options: [
          'Because he built the first ship',
          'Because in his days the earth was divided',
          'Because he discovered gold in Havilah',
          'Because he lived longer than Noah',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 10:25 states the name of one son was Peleg, “for in his days the earth was divided.”',
      },
    ],
  },

  'genesis:11': {
    title: 'The Tower of Babel & Terah’s Family',
    nkjvRef: 'Genesis 11:1–32 (NKJV)',
    summary:
      'On a plain in Shinar, united people of one language bake bricks to build a city and a tower reaching the heavens to make a name for themselves. The Lord confuses their speech and scatters them across the earth at Babel. The genealogy of Shem then leads to Terah, who journeys from Ur toward Canaan with Abram, Sarai, and Lot.',
    objectives: [
      'Understand why the Lord confused the languages at Babel',
      'Follow the family line from Shem down to Terah and Abram',
      'Complete the Genesis 11 quiz to unlock Genesis Chapter 12',
    ],
    quiz: [
      {
        id: 'g11_q1',
        question: 'Why did the people in the plain of Shinar try to build a city and a tower?',
        options: [
          'To store grain for a famine',
          'To make a name for themselves and avoid being scattered',
          'To honor the altar of Noah',
          'To escape rising rivers',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 11:4, the people said they wanted to build a tower reaching the heavens to make a name for themselves, lest they be scattered.',
      },
      {
        id: 'g11_q2',
        question: 'How did the Lord stop the building of the city called Babel?',
        options: [
          'He sent a flood across Shinar',
          'He confused their language so they could not understand each other',
          'He struck the bricks with lightning',
          'He closed the gates of the plain',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 11:7–9 explains that the Lord confused their language and scattered them abroad, which is why the place was called Babel.',
      },
      {
        id: 'g11_q3',
        question: 'Where did Terah take Abram, Sarai, and Lot after leaving Ur of the Chaldeans?',
        options: ['Egypt', 'Damascus', 'Haran, where Terah later died at 205 years', 'Nineveh'],
        correctIndex: 2,
        explanation:
          'Genesis 11:31–32 records that they set out from Ur toward Canaan, came to Haran and dwelt there, and Terah died in Haran at 205 years.',
      },
    ],
  },

  'exodus:1': {
    title: 'Israel Multiplies in Egypt',
    nkjvRef: 'Exodus 1:1–22 (NKJV)',
    summary:
      'After Joseph’s generation passes, a new king rises over Egypt who forgets Joseph and oppresses the growing nation of Israel. Yet the Hebrew midwives fear God more than Pharaoh, and God blesses Israel so the people continue to multiply.',
    objectives: [
      'Remember how Israel grew strong even under harsh bondage',
      'Honor the courage of Shiphrah and Puah, who feared God',
      'Complete the Exodus 1 quiz to unlock Exodus Chapter 2',
    ],
    quiz: [
      {
        id: 'ex1_q1',
        question: 'Why did the new king of Egypt fear the children of Israel?',
        options: [
          'They possessed faster chariots',
          'They had become more numerous and mightier than Egypt',
          'They refused to harvest grain',
          'They controlled the Red Sea ports',
        ],
        correctIndex: 1,
        explanation:
          'Exodus 1:8–10 tells how the new Pharaoh did not know Joseph and worried Israel would outnumber Egypt and join its enemies.',
      },
      {
        id: 'ex1_q2',
        question: 'Why did the Hebrew midwives refuse to harm the newborn boys?',
        options: [
          'They feared God',
          'They were paid silver',
          'They fled to Midian immediately',
          'Pharaoh changed his mind first',
        ],
        correctIndex: 0,
        explanation:
          'Exodus 1:17 and 1:21 highlight that Shiphrah and Puah feared God, so He dealt well with them and gave them households.',
      },
      {
        id: 'ex1_q3',
        question: 'What happened to the Israelites the more the Egyptians afflicted them?',
        options: [
          'They immediately returned to Canaan',
          'They multiplied and grew all the more',
          'They stopped building store cities',
          'They forgot the name of Jacob',
        ],
        correctIndex: 1,
        explanation:
          'Exodus 1:12 says the more they afflicted them, the more they multiplied and grew.',
      },
    ],
  },

  'psalms:1': {
    title: 'The Way of the Righteous',
    nkjvRef: 'Psalm 1:1–6 (NKJV)',
    summary:
      'The opening psalm contrasts two paths: the blessed person who delights in God’s law day and night—like a fruitful tree planted by rivers of water—and the fleeting way of the wicked, blown like chaff by the wind.',
    objectives: [
      'Meditate on the image of the tree planted by rivers of water',
      'Contrast the lasting path of the righteous with chaff',
      'Complete the Psalm 1 quiz to unlock Psalm 2',
    ],
    quiz: [
      {
        id: 'ps1_q1',
        question: 'What does the blessed person delight in and meditate on day and night?',
        options: [
          'The wealth of kings',
          'The law of the Lord',
          'Tales of distant battles',
          'The praise of crowds',
        ],
        correctIndex: 1,
        explanation:
          'Psalm 1:2 describes the blessed person whose delight is in the law of the Lord, meditating on it day and night.',
      },
      {
        id: 'ps1_q2',
        question: 'To what living thing does Psalm 1 compare the faithful person?',
        options: [
          'An eagle circling a mountain',
          'A tree planted by rivers of water bearing fruit in season',
          'A cedar ship upon the sea',
          'A wild lily hidden in a cave',
        ],
        correctIndex: 1,
        explanation:
          'Psalm 1:3 pictures the righteous person as a fruitful tree planted by rivers of water whose leaf does not wither.',
      },
      {
        id: 'ps1_q3',
        question: 'To what are the ungodly compared when tested in judgment?',
        options: [
          'Deep oak roots',
          'Heavy iron anchors',
          'Chaff driven away by the wind',
          'Stones along a riverbed',
        ],
        correctIndex: 2,
        explanation:
          'Psalm 1:4 says the ungodly are like chaff that the wind drives away.',
      },
    ],
  },

  'psalms:23': {
    title: 'The Lord Is My Shepherd',
    nkjvRef: 'Psalm 23:1–6 (NKJV)',
    summary:
      'David’s beloved psalm celebrates God’s tender care as a shepherd who leads His flock to green pastures and still waters, walks closely through the darkest valley, and surrounds His people with goodness and mercy all their days.',
    objectives: [
      'Reflect on God’s guidance beside still waters',
      'Take comfort in His presence in dark valleys',
      'Complete the Psalm 23 quiz to unlock Psalm 24',
    ],
    quiz: [
      {
        id: 'ps23_q1',
        question: 'Because the Lord is David’s shepherd, what comfort opens Psalm 23?',
        options: [
          'I shall build a palace',
          'I shall not want',
          'I shall never travel far',
          'I shall silence every storm',
        ],
        correctIndex: 1,
        explanation:
          'Psalm 23:1 opens with quiet trust: because the Lord is my shepherd, I shall not want.',
      },
      {
        id: 'ps23_q2',
        question: 'Why does the psalmist fear no evil in the valley of the shadow of death?',
        options: [
          'The valley is always brightly lit',
          'He travels with a large army',
          'God is with him, comforting him with rod and staff',
          'He runs faster than every shadow',
        ],
        correctIndex: 2,
        explanation:
          'Psalm 23:4 expresses courage because “You are with me,” and the shepherd’s rod and staff give comfort.',
      },
      {
        id: 'ps23_q3',
        question: 'What two blessings follow the psalmist all the days of his life?',
        options: [
          'Power and renown',
          'Goodness and mercy',
          'Silver and spice',
          'Wisdom and victory',
        ],
        correctIndex: 1,
        explanation:
          'Psalm 23:6 closes with assurance that goodness and mercy shall follow him all the days of his life.',
      },
    ],
  },

  'matthew:1': {
    title: 'The Birth of Jesus, Immanuel',
    nkjvRef: 'Matthew 1:1–25 (NKJV)',
    summary:
      'Matthew opens the New Testament by tracing Jesus’ royal lineage back through David and Abraham, then tells how Joseph obeys the angel’s message in a dream and names the child Jesus—Immanuel, meaning God with us.',
    objectives: [
      'Connect Jesus’ genealogy back to Abraham and King David',
      'Recall the meaning of the names Jesus and Immanuel',
      'Complete the Matthew 1 quiz to unlock Matthew Chapter 2',
    ],
    quiz: [
      {
        id: 'mt1_q1',
        question: 'Through which two key Old Testament figures does Matthew 1 trace Jesus’ lineage?',
        options: [
          'Moses and Joshua',
          'Abraham and David',
          'Elijah and Elisha',
          'Noah and Samuel',
        ],
        correctIndex: 1,
        explanation:
          'Matthew 1:1 introduces Jesus Christ as the Son of David, the Son of Abraham.',
      },
      {
        id: 'mt1_q2',
        question: 'What reason did the angel give Joseph for naming the child Jesus?',
        options: [
          'He would travel across every sea',
          'He would save His people from their sins',
          'He would rebuild the walls of Rome',
          'He would write twelve scrolls',
        ],
        correctIndex: 1,
        explanation:
          'In Matthew 1:21, the angel told Joseph to call His name Jesus because He will save His people from their sins.',
      },
      {
        id: 'mt1_q3',
        question: 'What does the prophetic name Immanuel mean?',
        options: ['Prince of Stars', 'God with us', 'Shepherd of Hills', 'Light of Morning'],
        correctIndex: 1,
        explanation:
          'Matthew 1:23 translates the name Immanuel as “God with us.”',
      },
    ],
  },

  'john:1': {
    title: 'The Word Made Flesh',
    nkjvRef: 'John 1:1–51 (NKJV)',
    summary:
      'John begins his Gospel echoing Creation: in the beginning was the Word, who was with God and was God. The light shines in the darkness, John the Baptist bears witness to the Lamb of God, and the first disciples begin to follow Jesus.',
    objectives: [
      'See how John 1 echoes the very opening of Genesis',
      'Recognize John the Baptist’s witness to the Lamb of God',
      'Complete the John 1 quiz to unlock John Chapter 2',
    ],
    quiz: [
      {
        id: 'jn1_q1',
        question: 'How does John 1 describe the Word before the world began?',
        options: [
          'The Word was created on Day 4',
          'The Word was with God, and the Word was God',
          'The Word was written on stone tablets',
          'The Word was spoken only by angels',
        ],
        correctIndex: 1,
        explanation:
          'John 1:1 opens with the eternal truth that in the beginning was the Word, with God, and fully God.',
      },
      {
        id: 'jn1_q2',
        question: 'What title did John the Baptist give Jesus when he saw Him coming toward him?',
        options: [
          'The Judge of Nations',
          'The Lamb of God who takes away the sin of the world',
          'The Carpenter of Galilee',
          'The King of the East',
        ],
        correctIndex: 1,
        explanation:
          'In John 1:29, John declared Jesus to be the Lamb of God who takes away the sin of the world.',
      },
      {
        id: 'jn1_q3',
        question: 'Who brought his brother Simon Peter to meet Jesus?',
        options: ['Andrew', 'Thomas', 'Matthew', 'Nicodemus'],
        correctIndex: 0,
        explanation:
          'John 1:40–42 recounts how Andrew first found his brother Simon and brought him to Jesus.',
      },
    ],
  },

  'acts:1': {
    title: 'Promise of the Holy Spirit',
    nkjvRef: 'Acts 1:1–26 (NKJV)',
    summary:
      'After His resurrection, Jesus instructs the apostles to wait in Jerusalem for the promised Holy Spirit, who will empower them to be His witnesses to the ends of the earth. Following His ascension, the believers unite in prayer and Matthias is chosen to take Judas’s place.',
    objectives: [
      'Remember Jesus’ promise of power through the Holy Spirit',
      'Follow the apostles gathering in prayer in the upper room',
      'Complete the Acts 1 quiz to unlock Acts Chapter 2',
    ],
    quiz: [
      {
        id: 'ac1_q1',
        question: 'Where did Jesus tell the apostles to wait for the promise of the Father?',
        options: ['Nazareth', 'Bethlehem', 'Jerusalem', 'Capernaum'],
        correctIndex: 2,
        explanation:
          'Acts 1:4 records Jesus commanding them not to depart from Jerusalem, waiting for the promise of the Father.',
      },
      {
        id: 'ac1_q2',
        question: 'What did Jesus say the apostles would receive when the Holy Spirit came upon them?',
        options: [
          'A kingdom of gold',
          'Power to be His witnesses to the end of the earth',
          'Command over the Roman army',
          'A fleet of fishing ships',
        ],
        correctIndex: 1,
        explanation:
          'In Acts 1:8, Jesus promised they would receive power to be His witnesses in Jerusalem, Judea, Samaria, and to the end of the earth.',
      },
      {
        id: 'ac1_q3',
        question: 'Who was chosen by lot to be numbered with the eleven apostles?',
        options: ['Barnabas', 'Matthias', 'Stephen', 'Silas'],
        correctIndex: 1,
        explanation:
          'Acts 1:26 states the lot fell on Matthias, and he was numbered with the eleven apostles.',
      },
    ],
  },

  'revelation:1': {
    title: 'Vision on the Island of Patmos',
    nkjvRef: 'Revelation 1:1–20 (NKJV)',
    summary:
      'Exiled on Patmos for God’s word, the apostle John hears a voice like a trumpet and sees the risen Christ glorified among seven golden lampstands. The Lord declares Himself the Alpha and the Omega, alive forevermore, holding the keys of death and Hades.',
    objectives: [
      'Picture the seven golden lampstands representing the seven churches',
      'Hear Christ’s reassuring words to John: “Do not be afraid”',
      'Complete the Revelation 1 quiz to unlock Revelation Chapter 2',
    ],
    quiz: [
      {
        id: 'rv1_q1',
        question: 'On which island was John when he received the Revelation?',
        options: ['Crete', 'Cyprus', 'Patmos', 'Malta'],
        correctIndex: 2,
        explanation:
          'Revelation 1:9 records that John was on the island called Patmos for the word of God and the testimony of Jesus.',
      },
      {
        id: 'rv1_q2',
        question: 'What do the seven golden lampstands in John’s vision represent?',
        options: [
          'Seven ancient kings',
          'The seven churches',
          'Seven rivers of Eden',
          'Seven days of winter',
        ],
        correctIndex: 1,
        explanation:
          'In Revelation 1:20, Jesus clearly explains that the seven lampstands are the seven churches.',
      },
      {
        id: 'rv1_q3',
        question: 'What reassurance did the glorified Christ speak when John fell at His feet?',
        options: [
          'Build a wall around the island',
          'Do not be afraid; I am the First and the Last',
          'Keep these words silent forever',
          'Sail eastward before sunrise',
        ],
        correctIndex: 1,
        explanation:
          'Revelation 1:17–18 shows Christ placing His right hand on John, telling him not to be afraid because He lives forevermore.',
      },
    ],
  },

  'revelation:21': {
    title: 'A New Heaven and a New Earth',
    nkjvRef: 'Revelation 21:1–27 (NKJV)',
    summary:
      'John beholds a new heaven, a new earth, and the holy city New Jerusalem coming down from God. God dwells directly with His people, wipes away every tear, and promises there will be no more death, sorrow, crying, or pain.',
    objectives: [
      'Behold God dwelling with humanity in the New Jerusalem',
      'Remember the promise that every tear will be wiped away',
      'Complete the Revelation 21 quiz to unlock Revelation Chapter 22',
    ],
    quiz: [
      {
        id: 'rv21_q1',
        question: 'What does God promise to wipe away from His people’s eyes in Revelation 21:4?',
        options: ['Dust from the road', 'Every tear', 'The morning mist', 'Marks of ink'],
        correctIndex: 1,
        explanation:
          'Revelation 21:4 promises that God will wipe away every tear, and death, sorrow, crying, and pain shall be no more.',
      },
      {
        id: 'rv21_q2',
        question: 'Why does the New Jerusalem need no sun or moon to shine in it?',
        options: [
          'It glows with torches along every wall',
          'The glory of God illuminates it and the Lamb is its light',
          'It floats above the clouds forever',
          'Stars rest inside its gates',
        ],
        correctIndex: 1,
        explanation:
          'Revelation 21:23 explains that the glory of God illuminates the city, and the Lamb is its light.',
      },
      {
        id: 'rv21_q3',
        question: 'How many gates surround the holy city New Jerusalem?',
        options: ['Four gates', 'Seven gates', 'Twelve gates', 'Twenty-four gates'],
        correctIndex: 2,
        explanation:
          'Revelation 21:12 describes twelve gates with the names of the twelve tribes of Israel written on them.',
      },
    ],
  },

  'revelation:22': {
    title: 'The River of Life & Return',
    nkjvRef: 'Revelation 22:1–21 (NKJV)',
    summary:
      'Scripture closes with the pure river of the water of life flowing from God’s throne and the tree of life bearing healing fruit—restoring the beauty of Eden. The Bible ends with a warm invitation to come and the prayer, “Even so, come, Lord Jesus!”',
    objectives: [
      'Connect the tree of life in Revelation 22 back to Genesis 2',
      'Hear the Spirit and the bride’s open invitation to come',
      'Complete the Revelation 22 quiz to finish Bible Adventures 66',
    ],
    quiz: [
      {
        id: 'rv22_q1',
        question: 'What grows on either side of the pure river of the water of life?',
        options: [
          'A grove of cedar pillars',
          'The tree of life, whose leaves are for healing',
          'Fields of wild thorns',
          'A wall of bronze shields',
        ],
        correctIndex: 1,
        explanation:
          'Revelation 22:2 shows the tree of life restored, bearing twelve fruits with leaves for the healing of the nations.',
      },
      {
        id: 'rv22_q2',
        question: 'Why will there be no night in God’s eternal city?',
        options: [
          'The Lord God gives them light',
          'Candles burn on every corner',
          'The moon never sets',
          'People sleep beneath the river',
        ],
        correctIndex: 0,
        explanation:
          'Revelation 22:5 tells us there will be no night there because the Lord God gives them light.',
      },
      {
        id: 'rv22_q3',
        question: 'What hopeful closing prayer does John echo near the end of Revelation 22?',
        options: [
          'Let us build a taller temple',
          'Even so, come, Lord Jesus!',
          'Return to the plains of Shinar',
          'Close the scroll for a thousand years',
        ],
        correctIndex: 1,
        explanation:
          'In Revelation 22:20, after Jesus declares He is coming quickly, John replies: “Amen. Even so, come, Lord Jesus!”',
      },
    ],
  },
};

export function getCuratedChapterStudy(
  bookId: string,
  chapter: number
): ChapterStudyContent | null {
  const key = `${bookId}:${chapter}`;
  return (
    CURATED_CHAPTER_STUDIES[key] ??
    GENESIS_12_TO_30_STUDIES[key] ??
    GENESIS_31_TO_41_STUDIES[key] ??
    GENESIS_42_TO_50_STUDIES[key] ??
    null
  );
}

export function hasCuratedChapterStudy(bookId: string, chapter: number): boolean {
  if (bookId === 'genesis' && chapter >= 1 && chapter <= 5) return true;
  const key = `${bookId}:${chapter}`;
  return Boolean(
    CURATED_CHAPTER_STUDIES[key] ??
      GENESIS_12_TO_30_STUDIES[key] ??
      GENESIS_31_TO_41_STUDIES[key] ??
      GENESIS_42_TO_50_STUDIES[key]
  );
}

/** Deterministic integer hash so every chapter gets stable, distinct ordering. */
function hashSeed(a: number, b: number, c: number): number {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) >>> 0;
  h = ((h ^ (h >>> 13)) * 1274126177) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

/**
 * Builds an array of 4 options with the correct answer deterministically placed
 * at an index derived from `seed`, avoiding identical answer positions.
 */
function placeOptions(
  correct: string,
  distractors: string[],
  seed: number
): { options: string[]; correctIndex: number } {
  const uniqueDistractors: string[] = [];
  for (const d of distractors) {
    if (d && d !== correct && !uniqueDistractors.includes(d)) {
      uniqueDistractors.push(d);
    }
    if (uniqueDistractors.length === 3) break;
  }

  // Deterministically rotate the 4 slots
  const raw = [correct, ...uniqueDistractors];
  const shift = seed % raw.length;
  const options = raw.map((_, i) => raw[(i + shift) % raw.length]);
  const correctIndex = options.indexOf(correct);
  return { options, correctIndex };
}

function getChapterPositionLabel(chapter: number, total: number): string {
  if (total === 1) return 'the single chapter of this book';
  if (chapter === 1) return 'the opening chapter';
  if (chapter === total) return 'the closing chapter';
  const ratio = chapter / total;
  if (ratio <= 0.34) return `an early chapter (${chapter} of ${total})`;
  if (ratio <= 0.67) return `a middle chapter (${chapter} of ${total})`;
  return `a later chapter (${chapter} of ${total})`;
}

/**
 * Deterministically generates a unique, chapter-specific 3-question quiz for any
 * chapter that does not yet have a hand-curated entry. Uses real sibling books,
 * real divisions, real themes, and chapter position so consecutive chapters
 * never feel stuck on the same repeated book quiz.
 */
export function buildChapterSpecificStudy(
  book: BibleBook,
  chapter: number,
  allBooks: BibleBook[]
): ChapterStudyContent {
  const globalIndex = book.startGlobalIndex + chapter - 1;
  const seed = hashSeed(book.order, chapter, globalIndex);
  const testamentLabel = book.testament === 'OT' ? 'Old Testament' : 'New Testament';
  const prevBook = allBooks.find((b) => b.order === book.order - 1) ?? null;
  const nextBook = allBooks.find((b) => b.order === book.order + 1) ?? null;

  const isFirst = chapter === 1;
  const isLast = chapter === book.chapters;
  const positionLabel = getChapterPositionLabel(chapter, book.chapters);

  const nextTarget = !isLast
    ? `${book.name} ${chapter + 1}`
    : nextBook
      ? `${nextBook.name} 1`
      : 'Adventure 66 Completion';

  const prevTarget = !isFirst
    ? `${book.name} ${chapter - 1}`
    : prevBook
      ? `${prevBook.name} ${prevBook.chapters}`
      : 'the start of Genesis';

  // Pick realistic distractors from actual other Bible books
  const otherBooks = allBooks.filter((b) => b.id !== book.id);
  const pickBook = (offset: number) =>
    otherBooks[(seed + offset * 17) % otherBooks.length];

  const divDistractors = ALL_DIVISIONS.filter((d) => d !== book.division);
  const rotatedDivs = [
    divDistractors[seed % divDistractors.length],
    divDistractors[(seed + 3) % divDistractors.length],
    divDistractors[(seed + 6) % divDistractors.length],
  ];

  const themeDistractors = [
    pickBook(1).theme,
    pickBook(2).theme,
    pickBook(3).theme,
    pickBook(4).theme,
  ].filter((t) => t !== book.theme);

  const chapterVariant = (book.order + chapter) % 4;

  // Question 1 — Always tied to THIS chapter number & placement
  let q1: QuizQuestion;
  if (chapterVariant === 0) {
    const built = placeOptions(
      nextTarget,
      [
        !isLast && book.chapters > chapter + 1
          ? `${book.name} ${chapter + 2}`
          : `${pickBook(5).name} 1`,
        `${pickBook(6).name} ${Math.min(pickBook(6).chapters, chapter)}`,
        prevTarget === nextTarget ? `${pickBook(7).name} 1` : prevTarget,
      ],
      seed + 11
    );
    q1 = {
      id: `${book.id}_${chapter}_q1`,
      question: `Completing ${book.name} Chapter ${chapter} unlocks which next chapter in Scripture?`,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `${book.name} has ${book.chapters} ${
        book.chapters === 1 ? 'chapter' : 'chapters'
      }, so ${book.name} ${chapter} leads directly to ${nextTarget}.`,
    };
  } else if (chapterVariant === 1) {
    const altTotal =
      book.chapters > 2 ? book.chapters - 2 : book.chapters + 2;
    const built = placeOptions(
      `${book.name} ${chapter} (${book.chapters} total)`,
      [
        `${book.name} ${chapter} (${book.chapters + 4} total)`,
        `${book.name} ${chapter} (${altTotal} total)`,
        `${book.name} ${chapter} (${book.chapters + 11} total)`,
      ],
      seed + 23
    );
    q1 = {
      id: `${book.id}_${chapter}_q1`,
      question: `Where does Chapter ${chapter} sit within the book of ${book.name}?`,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `${book.name} contains ${book.chapters} ${
        book.chapters === 1 ? 'chapter' : 'chapters'
      } in total, making Chapter ${chapter} ${positionLabel}.`,
    };
  } else if (chapterVariant === 2) {
    const correctRef = prevTarget;
    const built = placeOptions(
      correctRef,
      [
        nextTarget,
        `${pickBook(8).name} 1`,
        `${pickBook(9).name} ${Math.max(1, Math.min(pickBook(9).chapters, chapter))}`,
      ],
      seed + 37
    );
    q1 = {
      id: `${book.id}_${chapter}_q1`,
      question: `Which chapter comes immediately before ${book.name} Chapter ${chapter}?`,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `Reading Scripture in order places ${prevTarget} right before ${book.name} ${chapter}.`,
    };
  } else {
    const correctCount = `${globalIndex} of 1,189`;
    const candidates = [
      globalIndex - 12,
      globalIndex + 18,
      globalIndex + 42,
      globalIndex - 27,
      globalIndex - 45,
      globalIndex - 68,
    ]
      .filter((n) => n >= 1 && n <= 1189 && n !== globalIndex)
      .map((n) => `${n} of 1,189`);
    const built = placeOptions(correctCount, candidates, seed + 53);
    q1 = {
      id: `${book.id}_${chapter}_q1`,
      question: `In the full journey from Genesis 1 to Revelation 22, which chapter stop is ${book.name} ${chapter}?`,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `${book.name} Chapter ${chapter} is chapter ${globalIndex} of the 1,189 chapters in the Bible (book ${book.order} of 66).`,
    };
  }

  // Question 2 — Theme or division specific to this book/chapter with real biblical distractors
  const q2IsTheme = (chapter + book.order) % 2 === 0;
  let q2: QuizQuestion;
  if (q2IsTheme) {
    const built = placeOptions(book.theme, themeDistractors, seed + 71);
    q2 = {
      id: `${book.id}_${chapter}_q2`,
      question: `Which core biblical theme guides your study through ${book.name} Chapter ${chapter}?`,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `${book.name} (${book.division}, ${testamentLabel}) focuses on: ${book.theme}.`,
    };
  } else {
    const built = placeOptions(book.division, rotatedDivs, seed + 89);
    q2 = {
      id: `${book.id}_${chapter}_q2`,
      question: `To which division of Scripture does ${book.name} Chapter ${chapter} belong?`,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `${book.name} is book ${book.order} of 66 and sits in the ${book.division} section of the ${testamentLabel}.`,
    };
  }

  // Question 3 — Testament / neighboring book / book order specific to this chapter
  const q3Variant = (book.order * 3 + chapter) % 3;
  let q3: QuizQuestion;
  if (q3Variant === 0 && nextBook) {
    const built = placeOptions(
      `${book.order} (${testamentLabel})`,
      [
        `${Math.max(1, ((book.order + 5) % 66) + 1)} (${testamentLabel})`,
        `${Math.max(1, ((book.order + 19) % 66) + 1)} (${
          book.testament === 'OT' ? 'New Testament' : 'Old Testament'
        })`,
        `${Math.max(1, ((book.order + 33) % 66) + 1)} (${testamentLabel})`,
      ],
      seed + 101
    );
    q3 = {
      id: `${book.id}_${chapter}_q3`,
      question: `Which book number and testament correctly identify ${book.name} ${chapter}?`,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `${book.name} is book ${book.order} of 66 in the ${testamentLabel}.`,
    };
  } else if (q3Variant === 1) {
    const built = placeOptions(
      book.division,
      rotatedDivs,
      seed + 113
    );
    const otherCorrect = book.theme;
    const altBuilt = placeOptions(otherCorrect, themeDistractors, seed + 127);
    q3 = q2IsTheme
      ? {
          id: `${book.id}_${chapter}_q3`,
          question: `While exploring ${book.name} ${chapter}, which Bible section are you reading in?`,
          options: built.options,
          correctIndex: built.correctIndex,
          explanation: `${book.name} belongs to the ${book.division} division of the ${testamentLabel}.`,
        }
      : {
          id: `${book.id}_${chapter}_q3`,
          question: `What central message anchors ${book.name} Chapter ${chapter}?`,
          options: altBuilt.options,
          correctIndex: altBuilt.correctIndex,
          explanation: `Throughout ${book.name}, the recurring theme is: ${book.theme}.`,
        };
  } else {
    const correctDesc =
      book.testament === 'OT'
        ? `Old Testament · ${book.division}`
        : `New Testament · ${book.division}`;
    const built = placeOptions(
      correctDesc,
      [
        `${book.testament === 'OT' ? 'New Testament' : 'Old Testament'} · ${book.division}`,
        `${testamentLabel} · ${rotatedDivs[0]}`,
        `${book.testament === 'OT' ? 'New Testament' : 'Old Testament'} · ${rotatedDivs[1]}`,
      ],
      seed + 139
    );
    q3 = {
      id: `${book.id}_${chapter}_q3`,
      question: `Which testament and division pair matches ${book.name} ${chapter}?`,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation: `${book.name} ${chapter} is found in the ${testamentLabel} under ${book.division}.`,
    };
  }

  return {
    title: `${book.name}, Chapter ${chapter}`,
    nkjvRef: `${book.name} ${chapter} (NKJV)`,
    summary: `Study guide for ${book.name} Chapter ${chapter} — ${positionLabel} in ${book.division} (${testamentLabel}). Theme focus: ${book.theme}. ${book.summary}`,
    objectives: [
      `Read the chapter text for ${book.name} ${chapter}`,
      `Reflect on the theme: ${book.theme}`,
      `Pass the ${book.name} ${chapter} quiz to unlock ${nextTarget}`,
    ],
    quiz: [q1, q2, q3],
  };
}
