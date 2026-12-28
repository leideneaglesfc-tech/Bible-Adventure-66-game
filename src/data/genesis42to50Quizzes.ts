import type { ChapterStudyContent } from './chapterQuizzes';

/**
 * Curated, scripture-accurate, NKJV-grounded chapter studies and quizzes
 * for Genesis Chapters 42–46 and 48–50 (skipping Ch. 47 until its unique text is provided).
 */
export const GENESIS_42_TO_50_STUDIES: Record<string, ChapterStudyContent> = {
  'genesis:42': {
    title: 'Joseph’s Brothers Go to Egypt',
    nkjvRef: 'Genesis 42:1–38 (NKJV)',
    summary:
      'Driven by famine, Jacob sends Joseph’s ten older brothers to Egypt to buy grain while keeping Benjamin home. Joseph recognizes them, tests their honesty by keeping Simeon bound until they bring Benjamin, and quietly restores every man’s money to his grain sack.',
    objectives: [
      'Witness Joseph’s dreams fulfilled as his brothers bow before him',
      'Hear the brothers’ honest remorse over how they treated Joseph',
      'Complete the Genesis 42 quiz to unlock Genesis Chapter 43',
    ],
    quiz: [
      {
        id: 'g42_q1',
        question: 'Which brother did Jacob keep back in Canaan when the ten went to buy grain in Egypt?',
        options: ['Simeon', 'Reuben', 'Judah', 'Benjamin'],
        correctIndex: 3,
        explanation:
          'Genesis 42:4 records that Jacob did not send Benjamin with his brothers, fearing some calamity might befall him.',
      },
      {
        id: 'g42_q2',
        question: 'Which brother did Joseph bind and keep in prison as surety until Benjamin arrived?',
        options: ['Levi', 'Simeon', 'Reuben', 'Dan'],
        correctIndex: 1,
        explanation:
          'Genesis 42:24 states that Joseph took Simeon from them and bound him before their eyes.',
      },
      {
        id: 'g42_q3',
        question: 'What surprising discovery terrified the brothers in the mouths of their grain sacks?',
        options: [
          'A royal signet ring',
          'A silver drinking cup',
          'Each man’s restored bundle of money',
          'A sealed scroll from Pharaoh',
        ],
        correctIndex: 2,
        explanation:
          'In Genesis 42:25–28 and 42:35, each man’s money had been returned inside his sack of grain.',
      },
    ],
  },
  'genesis:43': {
    title: 'Joseph’s Brothers Return with Benjamin',
    nkjvRef: 'Genesis 43:1–34 (NKJV)',
    summary:
      'When the grain runs out, Judah pledges himself as surety for Benjamin so Israel finally consents to send them back with gifts and double money. At Joseph’s house, Simeon is released, Joseph weeps privately upon seeing Benjamin, and the brothers feast in astonishment seated by birthright.',
    objectives: [
      'Follow Judah’s pledge of responsibility for Benjamin',
      'Witness Joseph’s mercy and love as Benjamin receives a fivefold portion',
      'Complete the Genesis 43 quiz to unlock Genesis Chapter 44',
    ],
    quiz: [
      {
        id: 'g43_q1',
        question: 'Which brother solemnly promised to be surety for Benjamin before Jacob let him go?',
        options: ['Reuben', 'Judah', 'Issachar', 'Naphtali'],
        correctIndex: 1,
        explanation:
          'In Genesis 43:8–9, Judah pledged himself as surety for Benjamin so they could return and survive the famine.',
      },
      {
        id: 'g43_q2',
        question: 'How much money did Jacob instruct his sons to carry back to Egypt?',
        options: ['Half the former amount', 'The exact same amount', 'Double money plus the returned silver', 'Ten bars of gold'],
        correctIndex: 2,
        explanation:
          'Genesis 43:12 says Jacob told them to take double money plus the money that had been returned in their sacks.',
      },
      {
        id: 'g43_q3',
        question: 'How did Joseph honor Benjamin at the noon feast?',
        options: [
          'He seated him on a golden throne',
          'Benjamin’s serving was five times as much as any of theirs',
          'He gave him ten donkeys of spices',
          'He crowned him ruler of Goshen',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 43:34 records that Benjamin’s serving was five times as much as any of his brothers’.',
      },
    ],
  },
  'genesis:44': {
    title: 'Joseph’s Cup',
    nkjvRef: 'Genesis 44:1–34 (NKJV)',
    summary:
      'Joseph tests his brothers’ hearts by having his silver cup placed in Benjamin’s sack. When the steward overtakes them and finds it, the brothers return in grief, and Judah steps forward with an unforgettable plea—offering to stay as a slave in Benjamin’s place to spare their aged father’s life.',
    objectives: [
      'Recognize how thoroughly Judah’s heart has changed',
      'Hear Judah’s moving intercession to take Benjamin’s place',
      'Complete the Genesis 44 quiz to unlock Genesis Chapter 45',
    ],
    quiz: [
      {
        id: 'g44_q1',
        question: 'What object did Joseph order his steward to hide in Benjamin’s grain sack?',
        options: ['A gold bracelet', 'Joseph’s silver cup', 'A brass bowl', 'An engraved stone tablet'],
        correctIndex: 1,
        explanation:
          'In Genesis 44:2, Joseph commanded his steward to put his silver cup in the mouth of the youngest brother’s sack.',
      },
      {
        id: 'g44_q2',
        question: 'In what order did Joseph’s steward search the brothers’ sacks?',
        options: [
          'Starting with the youngest',
          'Alphabetical order',
          'Beginning with the oldest and ending with the youngest',
          'Only searching Benjamin’s sack first',
        ],
        correctIndex: 2,
        explanation:
          'Genesis 44:12 states he searched beginning with the oldest and left off with the youngest.',
      },
      {
        id: 'g44_q3',
        question: 'What selfless offer did Judah make to Joseph for Benjamin’s sake?',
        options: [
          'To pay double silver',
          'To remain himself as a slave instead of Benjamin',
          'To send Simeon back into prison',
          'To surrender all their flocks in Canaan',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 44:33, Judah begged to remain as a slave in place of the lad so Benjamin could return to Jacob.',
      },
    ],
  },
  'genesis:45': {
    title: 'Joseph Revealed to His Brothers',
    nkjvRef: 'Genesis 45:1–28 (NKJV)',
    summary:
      'Unable to restrain himself any longer, Joseph sends every attendant out and weeps aloud as he declares, “I am Joseph!” He comforts his stunned brothers by showing how God sent him ahead to preserve life during famine. Pharaoh sends carts for Jacob’s whole household to settle in Goshen, and Israel’s spirit revives at the news.',
    objectives: [
      'Celebrate Joseph’s forgiveness and God’s sovereign care',
      'Hear Pharaoh’s gracious invitation to the best of Goshen',
      'Complete the Genesis 45 quiz to unlock Genesis Chapter 46',
    ],
    quiz: [
      {
        id: 'g45_q1',
        question: 'Who did Joseph say truly sent him ahead into Egypt despite his brothers’ actions?',
        options: ['The Midianite traders', 'Pharaoh’s magicians', 'God, to preserve life', 'His father Jacob'],
        correctIndex: 2,
        explanation:
          'In Genesis 45:5 and 45:8, Joseph told them not to be grieved, for God sent him before them to preserve life.',
      },
      {
        id: 'g45_q2',
        question: 'How many years of famine remained when Joseph revealed himself?',
        options: ['Two years', 'Three years', 'Five years', 'Seven years'],
        correctIndex: 2,
        explanation:
          'Genesis 45:6 records that two years of famine had passed and five years still remained.',
      },
      {
        id: 'g45_q3',
        question: 'What gift did Joseph give specifically to Benjamin beyond the single change of garments?',
        options: [
          'A silver cup and a chariot',
          'Three hundred pieces of silver and five changes of garments',
          'A flock of seventy sheep',
          'Gold earrings and a crown',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 45:22 notes Joseph gave Benjamin three hundred pieces of silver and five changes of garments.',
      },
    ],
  },
  'genesis:46': {
    title: 'Jacob’s Journey to Egypt',
    nkjvRef: 'Genesis 46:1–34 (NKJV)',
    summary:
      'Stopping at Beersheba to offer sacrifices, Jacob hears God reassure him in a night vision not to fear going down to Egypt, promising to make of him a great nation and bring him back. Seventy souls of the house of Jacob arrive in Egypt, and Joseph rides out to Goshen to embrace his father and weep on his neck.',
    objectives: [
      'Hear God’s comforting promise to Jacob at Beersheba',
      'Honor the seventy members of Israel’s household entering Egypt',
      'Complete the Genesis 46 quiz to unlock Genesis Chapter 47',
    ],
    quiz: [
      {
        id: 'g46_q1',
        question: 'Where did God speak to Jacob in a night vision telling him not to fear going to Egypt?',
        options: ['Bethel', 'Hebron', 'Beersheba', 'Shechem'],
        correctIndex: 2,
        explanation:
          'Genesis 46:1–3 records that Israel stopped at Beersheba, offered sacrifices, and received God’s vision there.',
      },
      {
        id: 'g46_q2',
        question: 'How many persons in total belonged to the house of Jacob who went into Egypt?',
        options: ['Forty-two', 'Sixty', 'Seventy', 'One hundred'],
        correctIndex: 2,
        explanation:
          'Genesis 46:27 states that all the persons of the house of Jacob who went to Egypt were seventy.',
      },
      {
        id: 'g46_q3',
        question: 'In which fertile region of Egypt did Joseph prepare for his father and brothers to dwell?',
        options: ['Thebes', 'Goshen', 'Memphis', 'Midian'],
        correctIndex: 1,
        explanation:
          'In Genesis 46:28–34, Jacob’s family arrived in Goshen, suited for shepherds with flocks and herds.',
      },
    ],
  },
  'genesis:48': {
    title: 'Jacob Blesses Joseph’s Sons',
    nkjvRef: 'Genesis 48:1–22 (NKJV)',
    summary:
      'As Jacob’s strength fails, Joseph brings Ephraim and Manasseh to receive his blessing. Israel adopts both boys as his own, and knowingly crosses his hands so his right hand rests on the younger son Ephraim, promising that both will become great while Ephraim becomes a multitude of nations.',
    objectives: [
      'Hear Israel recall God’s faithfulness as “the God who has fed me all my life long”',
      'Witness the crossing of Jacob’s hands blessing Ephraim before Manasseh',
      'Complete the Genesis 48 quiz to unlock Genesis Chapter 49',
    ],
    quiz: [
      {
        id: 'g48_q1',
        question: 'What did Jacob declare regarding Joseph’s two sons Ephraim and Manasseh?',
        options: [
          'They must return to Egypt’s palace',
          'They shall be counted as his own sons like Reuben and Simeon',
          'Only Manasseh would inherit land',
          'They would become priests in On',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 48:5, Jacob adopted Ephraim and Manasseh, declaring “as Reuben and Simeon, they shall be mine.”',
      },
      {
        id: 'g48_q2',
        question: 'Which son did Israel deliberately place his right hand upon?',
        options: ['Manasseh the firstborn', 'Ephraim the younger', 'Judah', 'Benjamin'],
        correctIndex: 1,
        explanation:
          'Genesis 48:14 and 48:19–20 record that Israel guided his hands knowingly and placed his right hand on Ephraim.',
      },
      {
        id: 'g48_q3',
        question: 'What landmark city did Jacob note Rachel was buried near?',
        options: ['Hebron', 'Beersheba', 'Ephrath (Bethlehem)', 'Shechem'],
        correctIndex: 2,
        explanation:
          'Genesis 48:7 recalls that Rachel died and was buried on the way to Ephrath, that is, Bethlehem.',
      },
    ],
  },
  'genesis:49': {
    title: 'Jacob’s Last Words to His Sons',
    nkjvRef: 'Genesis 49:1–33 (NKJV)',
    summary:
      'Jacob gathers his twelve sons to speak prophetic blessings over each tribe for the last days—declaring that the scepter shall not depart from Judah until Shiloh comes, and pouring rich blessing upon Joseph the fruitful bough. After charging them to bury him at Machpelah, Israel breathes his last in peace.',
    objectives: [
      'Remember the royal promise spoken over Judah and Shiloh',
      'Honor the blessing spoken over Joseph as a fruitful bough by a well',
      'Complete the Genesis 49 quiz to unlock Genesis Chapter 50',
    ],
    quiz: [
      {
        id: 'g49_q1',
        question: 'Of which son did Jacob prophesy, “The scepter shall not depart… until Shiloh comes”?',
        options: ['Reuben', 'Joseph', 'Judah', 'Benjamin'],
        correctIndex: 2,
        explanation:
          'Genesis 49:10 records this famous royal prophecy over the tribe of Judah.',
      },
      {
        id: 'g49_q2',
        question: 'Which poetic image did Jacob use to bless Joseph?',
        options: [
          'A ravenous wolf',
          'A fruitful bough by a well whose branches run over the wall',
          'A haven for ships',
          'A strong donkey lying between two burdens',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 49:22 calls Joseph a fruitful bough by a well whose branches run over the wall.',
      },
      {
        id: 'g49_q3',
        question: 'Where did Jacob instruct his sons to bury him?',
        options: [
          'In Pharaoh’s royal pyramid',
          'Beside the river Nile in Goshen',
          'In the cave of the field of Machpelah before Mamre',
          'On Mount Moriah',
        ],
        correctIndex: 2,
        explanation:
          'Genesis 49:29–31 records Jacob’s charge to be buried with Abraham, Sarah, Isaac, Rebekah, and Leah in Machpelah.',
      },
    ],
  },
  'genesis:50': {
    title: 'Burial of Jacob & Death of Joseph',
    nkjvRef: 'Genesis 50:1–26 (NKJV)',
    summary:
      'Egypt joins Joseph in mourning Israel for seventy days before a grand procession carries Jacob home to Machpelah. Afterward, fearing retaliation, Joseph’s brothers plead for forgiveness; Joseph weeps and assures them, “You meant evil against me; but God meant it for good.” Dying at 110, Joseph makes Israel swear to carry his bones back to Canaan.',
    objectives: [
      'Take to heart Joseph’s words of grace: “God meant it for good”',
      'Witness Joseph’s faith looking forward to the Exodus',
      'Complete the Genesis 50 quiz to finish the Book of Genesis!',
    ],
    quiz: [
      {
        id: 'g50_q1',
        question: 'How long did the Egyptians mourn for Jacob after his passing?',
        options: ['Seven days', 'Thirty days', 'Forty days', 'Seventy days'],
        correctIndex: 3,
        explanation:
          'Genesis 50:3 states forty days were required for embalming, and the Egyptians mourned for him seventy days.',
      },
      {
        id: 'g50_q2',
        question: 'What reassuring truth did Joseph speak to his fearful brothers after Jacob’s burial?',
        options: [
          '“Leave Egypt at once”',
          '“You meant evil against me; but God meant it for good”',
          '“Bring me silver from Canaan”',
          '“I will never speak of it again”',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 50:20, Joseph forgives them and affirms God turned their evil into good to save many lives.',
      },
      {
        id: 'g50_q3',
        question: 'How old was Joseph when he died, and what oath did he make Israel swear?',
        options: [
          '99 years old; to build a pyramid in Goshen',
          '110 years old; to carry his bones up to the Promised Land',
          '120 years old; to bury him at Bethel',
          '147 years old; to leave him in the Nile valley',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 50:24–26 records Joseph died at 110 years old and made Israel swear to carry his bones out of Egypt.',
      },
    ],
  },
};
