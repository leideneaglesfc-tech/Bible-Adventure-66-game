import type { ChapterStudyContent } from './chapterQuizzes';

/**
 * Curated, scripture-accurate, NKJV-grounded chapter studies and quizzes
 * for Genesis Chapters 12–30 (every chapter tested on its own specific events,
 * people, promises, and verses).
 */
export const GENESIS_12_TO_30_STUDIES: Record<string, ChapterStudyContent> = {
  'genesis:12': {
    title: 'The Promise to Abram',
    nkjvRef: 'Genesis 12:1–20 (NKJV)',
    summary:
      'God calls Abram out of Haran to a land He will show him, promising to make him a great nation and bless all families of the earth through him. Abram builds altars at Shechem and Bethel, then journeys into Egypt during a severe famine where God protects Sarai and plagues Pharaoh’s house.',
    objectives: [
      'Trace God’s threefold call and promise to Abram',
      'Follow Abram’s altars of worship in Canaan',
      'Complete the Genesis 12 quiz to unlock Genesis Chapter 13',
    ],
    quiz: [
      {
        id: 'g12_q1',
        question: 'How old was Abram when he departed from Haran as the Lord commanded?',
        options: ['Fifty years old', 'Seventy-five years old', 'Ninety-nine years old', 'One hundred years old'],
        correctIndex: 1,
        explanation:
          'Genesis 12:4 records that Abram was seventy-five years old when he departed from Haran with Sarai and Lot.',
      },
      {
        id: 'g12_q2',
        question: 'Where did Abram build his first altar after the Lord promised the land to his descendants?',
        options: [
          'At Shechem, by the terebinth tree of Moreh',
          'Outside the gates of Pharaoh’s palace',
          'On the mountain of Ararat',
          'Beside the river Euphrates in Ur',
        ],
        correctIndex: 0,
        explanation:
          'In Genesis 12:6–7, the Lord appeared to Abram at Shechem by the terebinth tree of Moreh, and Abram built an altar there.',
      },
      {
        id: 'g12_q3',
        question: 'Why did the Lord send great plagues upon Pharaoh and his house in Egypt?',
        options: [
          'Because Pharaoh refused to sell Abram grain',
          'Because Pharaoh had taken Sarai, Abram’s wife, into his house',
          'Because Pharaoh destroyed Abram’s altar',
          'Because Pharaoh enslaved Lot’s herdsmen',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 12:17 states that the Lord plagued Pharaoh and his house with great plagues because of Sarai, Abram’s wife.',
      },
    ],
  },
  'genesis:13': {
    title: 'Abram Inherits Canaan',
    nkjvRef: 'Genesis 13:1–18 (NKJV)',
    summary:
      'Returning rich from Egypt to the altar at Bethel, Abram and Lot have too many flocks for the land to sustain them together. To prevent strife between their herdsmen, Abram generously lets Lot choose first; Lot chooses the well-watered plain of Jordan toward Sodom, while God renews His promise of Canaan to Abram.',
    objectives: [
      'Notice how Abram chooses peace over preference with Lot',
      'Compare Lot’s choice toward Sodom with God’s promise to Abram',
      'Complete the Genesis 13 quiz to unlock Genesis Chapter 14',
    ],
    quiz: [
      {
        id: 'g13_q1',
        question: 'What caused Abram and Lot to separate from each other in Genesis 13?',
        options: [
          'A severe earthquake destroyed their tents',
          'Their possessions were so great that strife broke out between their herdsmen',
          'Pharaoh commanded them to live apart',
          'Lot wanted to return to Haran',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 13:6–7 explains that the land could not support both households together, leading to strife between their herdsmen.',
      },
      {
        id: 'g13_q2',
        question: 'Which region did Lot choose for himself when Abram offered him the first choice?',
        options: [
          'The hill country of Hebron',
          'The coast of the Great Sea',
          'The well-watered plain of Jordan toward Sodom',
          'The desert south of Egypt',
        ],
        correctIndex: 2,
        explanation:
          'In Genesis 13:10–12, Lot chose the well-watered plain of Jordan and pitched his tent even as far as Sodom.',
      },
      {
        id: 'g13_q3',
        question: 'What did God tell Abram His descendants would be like after Lot departed?',
        options: [
          'Like the cedars of Lebanon',
          'Like the dust of the earth',
          'Like the drops of the sea',
          'Like the pillars of stone in Bethel',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 13:16 records God’s promise: “And I will make your descendants as the dust of the earth.”',
      },
    ],
  },
  'genesis:14': {
    title: 'Lot’s Captivity and Rescue',
    nkjvRef: 'Genesis 14:1–24 (NKJV)',
    summary:
      'Four eastern kings defeat five kings of the plain in the Valley of Siddim, carrying off Sodom’s goods and taking Lot captive. Abram arms 318 trained servants, rescues Lot by night, receives bread, wine, and a blessing from Melchizedek king of Salem, and refuses to take spoil from the king of Sodom.',
    objectives: [
      'Follow Abram’s bold night rescue of Lot',
      'Learn how Melchizedek blessed Abram in the name of God Most High',
      'Complete the Genesis 14 quiz to unlock Genesis Chapter 15',
    ],
    quiz: [
      {
        id: 'g14_q1',
        question: 'How many trained servants did Abram arm to pursue the kings and rescue Lot?',
        options: ['Seventy-two', 'One hundred and twenty', 'Three hundred and eighteen', 'Six hundred'],
        correctIndex: 2,
        explanation:
          'Genesis 14:14 records that Abram armed 318 trained servants born in his own house and pursued as far as Dan.',
      },
      {
        id: 'g14_q2',
        question: 'What did Melchizedek, king of Salem and priest of God Most High, bring out to Abram?',
        options: ['Silver and fine linen', 'Bread and wine', 'A lamb and oil', 'A tent and seven camels'],
        correctIndex: 1,
        explanation:
          'Genesis 14:18 says Melchizedek king of Salem brought out bread and wine, blessed Abram, and received a tithe of all.',
      },
      {
        id: 'g14_q3',
        question: 'Why did Abram refuse to keep even a thread or sandal strap from the king of Sodom?',
        options: [
          'He already planned to return to Egypt',
          'So the king of Sodom could never say, “I have made Abram rich”',
          'Because the goods had been ruined in the asphalt pits',
          'Because Melchizedek forbade him to own silver',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 14:22–23, Abram swore to God Most High he would take nothing from Sodom’s king lest he say, “I have made Abram rich.”',
      },
    ],
  },
  'genesis:15': {
    title: 'God’s Covenant with Abram',
    nkjvRef: 'Genesis 15:1–21 (NKJV)',
    summary:
      'God speaks to Abram in a vision, promising to be his shield and exceedingly great reward. When Abram worries he is childless, God brings him outside to count the stars—and Abram believes Him, which God accounts as righteousness. God then seals His land covenant by passing between the sacrifice pieces as a smoking oven and burning torch.',
    objectives: [
      'Remember why Abram’s faith was counted to him as righteousness',
      'See how God Himself sealed the covenant with fire',
      'Complete the Genesis 15 quiz to unlock Genesis Chapter 16',
    ],
    quiz: [
      {
        id: 'g15_q1',
        question: 'What did God invite Abram to look at and try to number when promising him descendants?',
        options: ['The grains of wheat in Canaan', 'The stars of heaven', 'The trees of Mamre', 'The flocks of Haran'],
        correctIndex: 1,
        explanation:
          'Genesis 15:5–6 records God telling Abram to count the stars, promising “So shall your descendants be,” and Abram believed the Lord.',
      },
      {
        id: 'g15_q2',
        question: 'How long did God foretell Abram’s descendants would be afflicted as strangers in another land?',
        options: ['Forty years', 'Seventy years', 'Four hundred years', 'Seven hundred years'],
        correctIndex: 2,
        explanation:
          'In Genesis 15:13, God revealed that Abram’s descendants would serve and be afflicted in a foreign land four hundred years.',
      },
      {
        id: 'g15_q3',
        question: 'What appeared after dark and passed between the covenant sacrifice pieces?',
        options: [
          'A pillar of cloud and a rainbow',
          'A smoking oven and a burning torch',
          'A white dove and a golden staff',
          'A rushing river from the east',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 15:17 describes a smoking oven and a burning torch passing between the divided pieces as God made His covenant with Abram.',
      },
    ],
  },
  'genesis:16': {
    title: 'Hagar and Ishmael',
    nkjvRef: 'Genesis 16:1–16 (NKJV)',
    summary:
      'After ten years in Canaan without a child, Sarai urges Abram to take her Egyptian maidservant Hagar. When conflict breaks out and Hagar flees into the wilderness, the Angel of the Lord finds her by a spring on the way to Shur, promises her a son named Ishmael, and Hagar names the Lord “You-Are-the-God-Who-Sees.”',
    objectives: [
      'Witness God’s compassion for Hagar in the wilderness',
      'Learn the meaning of Ishmael and Beer Lahai Roi',
      'Complete the Genesis 16 quiz to unlock Genesis Chapter 17',
    ],
    quiz: [
      {
        id: 'g16_q1',
        question: 'Where did the Angel of the Lord find Hagar after she fled from Sarai?',
        options: [
          'Inside the city gate of Sodom',
          'By a spring of water in the wilderness on the way to Shur',
          'On the bank of the Nile River',
          'At the summit of Mount Moriah',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 16:7 records that the Angel of the Lord found Hagar by a spring of water in the wilderness on the way to Shur.',
      },
      {
        id: 'g16_q2',
        question: 'Why did the Angel of the Lord tell Hagar to name her son Ishmael?',
        options: [
          'Because he would rule over Egypt',
          'Because the Lord had heard her affliction',
          'Because he would build an altar at Bethel',
          'Because she laughed in the tent',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 16:11, the Angel told Hagar to call him Ishmael “because the Lord has heard your affliction.”',
      },
      {
        id: 'g16_q3',
        question: 'What name did Hagar call the Lord who spoke to her by the well?',
        options: ['The-Lord-Will-Provide', 'You-Are-the-God-Who-Sees', 'The God of Bethel', 'The Mighty Fortress'],
        correctIndex: 1,
        explanation:
          'Genesis 16:13 says Hagar called the Lord “You-Are-the-God-Who-Sees,” and the well was called Beer Lahai Roi.',
      },
    ],
  },
  'genesis:17': {
    title: 'Sign of the Covenant',
    nkjvRef: 'Genesis 17:1–27 (NKJV)',
    summary:
      'When Abram is ninety-nine years old, Almighty God renews His everlasting covenant, renaming Abram to Abraham (“father of many nations”) and Sarai to Sarah. God establishes circumcision as the sign of the covenant and promises that Sarah will bear a son named Isaac the very next year, while blessing Ishmael as well.',
    objectives: [
      'Learn why God gave Abram and Sarai new names',
      'Identify Isaac as the promised child of the everlasting covenant',
      'Complete the Genesis 17 quiz to unlock Genesis Chapter 18',
    ],
    quiz: [
      {
        id: 'g17_q1',
        question: 'What new name did God give Abram, and what does it signify in Genesis 17?',
        options: [
          'Israel — prince with God',
          'Abraham — father of many nations',
          'Abimelech — father of a king',
          'Jehovah-Jireh — the Lord provides',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 17:5 says, “No longer shall your name be called Abram, but your name shall be Abraham; for I have made you a father of many nations.”',
      },
      {
        id: 'g17_q2',
        question: 'At what age did God command that every male child in Abraham’s generations be circumcised?',
        options: ['At birth', 'Eight days old', 'Thirteen years old', 'Twenty-one years old'],
        correctIndex: 1,
        explanation:
          'Genesis 17:12 establishes that every male child eight days old among Abraham’s descendants was to be circumcised.',
      },
      {
        id: 'g17_q3',
        question: 'With which son did God say He would establish His everlasting covenant?',
        options: ['Ishmael', 'Eliezer', 'Isaac', 'Lot'],
        correctIndex: 2,
        explanation:
          'In Genesis 17:19–21, God blessed Ishmael to become a great nation, but declared His covenant would be established with Isaac.',
      },
    ],
  },
  'genesis:18': {
    title: 'Son of Promise',
    nkjvRef: 'Genesis 18:1–33 (NKJV)',
    summary:
      'Three visitors appear to Abraham by the terebinth trees of Mamre. After Abraham hurries to host them with bread, butter, milk, and a tender calf, the Lord confirms that Sarah will have a son within a year—prompting Sarah to laugh and the Lord to ask, “Is anything too hard for the Lord?” Abraham then intercedes boldly for Sodom down to ten righteous people.',
    objectives: [
      'Appreciate Abraham’s warm hospitality at Mamre',
      'Hear the question: “Is anything too hard for the Lord?”',
      'Complete the Genesis 18 quiz to unlock Genesis Chapter 19',
    ],
    quiz: [
      {
        id: 'g18_q1',
        question: 'What did the Lord ask Abraham after Sarah laughed inside the tent?',
        options: [
          '“Why have you built no altar here?”',
          '“Is anything too hard for the Lord?”',
          '“Where is Lot your nephew?”',
          '“Will you return to Ur of the Chaldeans?”',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 18:13–14, the Lord answered Sarah’s unbelief with: “Is anything too hard for the Lord? At the appointed time I will return to you... and Sarah shall have a son.”',
      },
      {
        id: 'g18_q2',
        question: 'Where was Abraham sitting when the three visitors appeared to him?',
        options: [
          'At the city gate of Sodom',
          'In the tent door by the terebinth trees of Mamre',
          'On the shoreline of the Salt Sea',
          'Beside the spring on the way to Shur',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 18:1 places Abraham sitting in the tent door in the heat of the day by the terebinth trees of Mamre.',
      },
      {
        id: 'g18_q3',
        question: 'What was the smallest number of righteous people for whose sake the Lord agreed to spare Sodom?',
        options: ['Fifty', 'Thirty', 'Twenty', 'Ten'],
        correctIndex: 3,
        explanation:
          'In Genesis 18:32, after Abraham pleaded step by step from fifty down, the Lord said: “I will not destroy it for the sake of ten.”',
      },
    ],
  },
  'genesis:19': {
    title: 'Sodom’s Depravity',
    nkjvRef: 'Genesis 19:1–38 (NKJV)',
    summary:
      'Two angels arrive at Sodom in the evening and are hosted by Lot. When the wicked men of the city surround the house, the angels strike them with blindness and hurry Lot, his wife, and two daughters out to safety in Zoar. Fire and brimstone fall on Sodom and Gomorrah, and Lot’s wife looks back and becomes a pillar of salt.',
    objectives: [
      'See how God delivered Lot in mercy, remembering Abraham',
      'Recall the solemn warning of Lot’s wife looking back',
      'Complete the Genesis 19 quiz to unlock Genesis Chapter 20',
    ],
    quiz: [
      {
        id: 'g19_q1',
        question: 'How did the angels protect Lot when the mob pressed close to break down his door?',
        options: [
          'They sent a flood of water down the street',
          'They pulled Lot inside and struck the men outside with blindness',
          'They hid Lot in a cave behind the gate',
          'They turned the doorway into solid iron',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 19:10–11 says the angels pulled Lot inside, shut the door, and struck the men at the doorway with blindness.',
      },
      {
        id: 'g19_q2',
        question: 'What was the name of the little city to which Lot was allowed to flee?',
        options: ['Bethel', 'Zoar', 'Gerar', 'Salem'],
        correctIndex: 1,
        explanation:
          'In Genesis 19:20–22, Lot asked to flee to the little city, and it was called Zoar.',
      },
      {
        id: 'g19_q3',
        question: 'What happened to Lot’s wife when she looked back behind him?',
        options: [
          'She lost her voice',
          'She became a pillar of salt',
          'She returned safely to Zoar',
          'She was blinded by the smoke',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 19:26 records: “But his wife looked back behind him, and she became a pillar of salt.”',
      },
    ],
  },
  'genesis:20': {
    title: 'Abraham and Abimelech',
    nkjvRef: 'Genesis 20:1–18 (NKJV)',
    summary:
      'While staying in Gerar, Abraham again calls Sarah his sister out of fear, and King Abimelech sends for her. God warns Abimelech in a dream before any harm is done; Abimelech restores Sarah with sheep, oxen, servants, and silver, and Abraham prays to God so that Abimelech’s household is healed.',
    objectives: [
      'Notice how God guarded Sarah and kept Abimelech from sinning',
      'See Abraham pray as a prophet for Abimelech’s healing',
      'Complete the Genesis 20 quiz to unlock Genesis Chapter 21',
    ],
    quiz: [
      {
        id: 'g20_q1',
        question: 'How did God warn Abimelech king of Gerar about Sarah?',
        options: [
          'By sending two angels to the palace gate',
          'By speaking to him in a dream by night',
          'Through a burning bush outside the city',
          'By writing words on the courtyard wall',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 20:3 states that God came to Abimelech in a dream by night and revealed that Sarah was Abraham’s wife.',
      },
      {
        id: 'g20_q2',
        question: 'How many pieces of silver did Abimelech tell Sarah he had given to Abraham?',
        options: ['One hundred', 'Four hundred', 'A thousand', 'Twelve hundred'],
        correctIndex: 2,
        explanation:
          'In Genesis 20:16, Abimelech told Sarah he gave her brother a thousand pieces of silver to vindicate her before everybody.',
      },
      {
        id: 'g20_q3',
        question: 'What happened after Abraham prayed to God for Abimelech at the end of Genesis 20?',
        options: [
          'Rain fell across the desert',
          'God healed Abimelech, his wife, and his female servants',
          'The Philistines built a temple at Mamre',
          'Abimelech moved his court to Hebron',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 20:17–18 records that Abraham prayed to God and God healed Abimelech’s household so they bore children again.',
      },
    ],
  },
  'genesis:21': {
    title: 'Isaac Is Born',
    nkjvRef: 'Genesis 21:1–34 (NKJV)',
    summary:
      'God fulfills His promise and Sarah bears Isaac when Abraham is one hundred years old. After Isaac is weaned, Hagar and Ishmael are sent into the Wilderness of Beersheba, where God hears the lad and opens Hagar’s eyes to a well of water. Later, Abraham and Abimelech make a covenant over a well at Beersheba, and Abraham plants a tamarisk tree.',
    objectives: [
      'Celebrate God keeping His exact promise in Isaac’s birth',
      'Watch God hear Ishmael and provide a well in the wilderness',
      'Complete the Genesis 21 quiz to unlock Genesis Chapter 22',
    ],
    quiz: [
      {
        id: 'g21_q1',
        question: 'How old was Abraham when his son Isaac was born to Sarah?',
        options: ['Seventy-five', 'Eighty-six', 'One hundred', 'One hundred twenty'],
        correctIndex: 2,
        explanation:
          'Genesis 21:5 states plainly that Abraham was one hundred years old when his son Isaac was born to him.',
      },
      {
        id: 'g21_q2',
        question: 'What did God reveal to Hagar when her water skin ran dry in the Wilderness of Beersheba?',
        options: ['A grove of date palms', 'A well of water', 'A passing caravan from Egypt', 'A shaded limestone cave'],
        correctIndex: 1,
        explanation:
          'In Genesis 21:19, God opened Hagar’s eyes and she saw a well of water, filling her skin to give the lad a drink.',
      },
      {
        id: 'g21_q3',
        question: 'How many ewe lambs did Abraham set aside as witness to the well at Beersheba?',
        options: ['Three', 'Five', 'Seven', 'Twelve'],
        correctIndex: 2,
        explanation:
          'Genesis 21:28–31 explains that Abraham gave Abimelech seven ewe lambs as witness that he dug the well, naming the place Beersheba.',
      },
    ],
  },
  'genesis:22': {
    title: 'Abraham’s Faith Confirmed',
    nkjvRef: 'Genesis 22:1–24 (NKJV)',
    summary:
      'God tests Abraham by asking him to offer Isaac on a mountain in the land of Moriah. Traveling three days in obedience, Abraham tells Isaac, “God will provide for Himself the lamb.” Just as Abraham stretches out his hand, the Angel of the Lord stops him and provides a ram caught in a thicket, reaffirming the covenant oath to bless all nations through Abraham’s seed.',
    objectives: [
      'Walk the three-day journey of faith to Mount Moriah',
      'Remember the name “The-Lord-Will-Provide”',
      'Complete the Genesis 22 quiz to unlock Genesis Chapter 23',
    ],
    quiz: [
      {
        id: 'g22_q1',
        question: 'To what land did God tell Abraham to go to offer Isaac as a burnt offering?',
        options: ['The land of Goshen', 'The land of Moriah', 'The land of Midian', 'The Valley of Siddim'],
        correctIndex: 1,
        explanation:
          'Genesis 22:2 records God’s command: “go to the land of Moriah, and offer him there as a burnt offering.”',
      },
      {
        id: 'g22_q2',
        question: 'How did Abraham answer Isaac when he asked where the lamb for the burnt offering was?',
        options: [
          '“We will buy one in the next valley.”',
          '“God will provide for Himself the lamb for a burnt offering.”',
          '“My servants are carrying it behind us.”',
          '“The altar needs no lamb today.”',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 22:8, Abraham spoke in faith: “My son, God will provide for Himself the lamb for a burnt offering.”',
      },
      {
        id: 'g22_q3',
        question: 'What did Abraham discover caught by its horns behind him after the Angel stopped his hand?',
        options: ['A wild stag', 'A ram caught in a thicket', 'A young bullock', 'A pair of turtledoves'],
        correctIndex: 1,
        explanation:
          'Genesis 22:13 says Abraham saw a ram caught in a thicket by its horns and offered it instead of his son.',
      },
    ],
  },
  'genesis:23': {
    title: 'Sarah’s Death and Burial',
    nkjvRef: 'Genesis 23:1–20 (NKJV)',
    summary:
      'Sarah dies at the age of one hundred and twenty-seven in Hebron (Kirjath Arba). Abraham mourns her and respectfully negotiates with the sons of Heth at the city gate to buy the cave and field of Machpelah from Ephron the Hittite for four hundred shekels of silver—securing his family’s first deeded possession in Canaan.',
    objectives: [
      'Witness Abraham’s honor and integrity in buying Machpelah',
      'Note that the cave of Machpelah becomes Canaan’s first permanent family possession',
      'Complete the Genesis 23 quiz to unlock Genesis Chapter 24',
    ],
    quiz: [
      {
        id: 'g23_q1',
        question: 'How long did Sarah live before she died in Kirjath Arba (Hebron)?',
        options: ['Ninety-nine years', 'One hundred and twenty-seven years', 'One hundred and forty-seven years', 'One hundred and seventy-five years'],
        correctIndex: 1,
        explanation:
          'Genesis 23:1–2 states that Sarah lived one hundred and twenty-seven years and died in Kirjath Arba (Hebron).',
      },
      {
        id: 'g23_q2',
        question: 'Which cave did Abraham ask to purchase from Ephron the Hittite?',
        options: ['The cave of Adullam', 'The cave of Machpelah', 'The cave of Zoar', 'The cave of Engedi'],
        correctIndex: 1,
        explanation:
          'In Genesis 23:9, Abraham asked to buy the cave of Machpelah at the full price as property for a burial place.',
      },
      {
        id: 'g23_q3',
        question: 'How much silver did Abraham weigh out before the sons of Heth for the field and cave?',
        options: ['Fifty shekels', 'One hundred shekels', 'Four hundred shekels', 'One thousand shekels'],
        correctIndex: 2,
        explanation:
          'Genesis 23:16 says Abraham weighed out four hundred shekels of silver, currency of the merchants, for Ephron.',
      },
    ],
  },
  'genesis:24': {
    title: 'A Bride for Isaac',
    nkjvRef: 'Genesis 24:1–67 (NKJV)',
    summary:
      'Abraham sends his oldest servant to his homeland in Mesopotamia with ten camels to find a wife for Isaac. Outside the city of Nahor, the servant prays for a clear sign—and before he finishes speaking, Rebekah appears, giving him water and drawing for all his camels. Welcomed by Laban and Bethuel, Rebekah says “I will go,” travels to Canaan, and becomes Isaac’s wife.',
    objectives: [
      'See how God guided the servant’s specific prayer at the well',
      'Watch Rebekah’s generous hospitality and willing heart',
      'Complete the Genesis 24 quiz to unlock Genesis Chapter 25',
    ],
    quiz: [
      {
        id: 'g24_q1',
        question: 'What specific sign did Abraham’s servant pray for at the well outside Nahor?',
        options: [
          'That a young woman would hand him a gold ring',
          'That she would offer him water and also volunteer to water his camels',
          'That she would invite him to stay for ten days',
          'That she would sing a hymn of Abraham',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 24:14 records the servant praying that the chosen woman would say, “Drink, and I will also give your camels a drink.”',
      },
      {
        id: 'g24_q2',
        question: 'How did Rebekah answer when her family asked if she would go with the servant right away?',
        options: ['“Wait ten days.”', '“I will go.”', '“Let Isaac come here.”', '“Ask Laban my brother.”'],
        correctIndex: 1,
        explanation:
          'In Genesis 24:58, Rebekah answered simply and decisively: “I will go.”',
      },
      {
        id: 'g24_q3',
        question: 'What was Isaac doing in the field when Rebekah’s caravan approached in the evening?',
        options: ['Plowing wheat', 'Building a stone wall', 'Meditating in the field', 'Drawing water from a well'],
        correctIndex: 2,
        explanation:
          'Genesis 24:63 says Isaac went out to meditate in the field in the evening and lifted his eyes to see the camels coming.',
      },
    ],
  },
  'genesis:25': {
    title: 'Abraham and Keturah',
    nkjvRef: 'Genesis 25:1–34 (NKJV)',
    summary:
      'Abraham lives to be 175 and is buried by Isaac and Ishmael in the cave of Machpelah. After tracing Ishmael’s twelve princes, the story turns to Isaac and Rebekah: God answers Isaac’s prayer and Rebekah bears twin sons—Esau the hunter and Jacob the tent-dweller. Coming in hungry from the field, Esau trades away his birthright for bread and lentil stew.',
    objectives: [
      'Honor the close of Abraham’s 175-year journey of faith',
      'Reflect on why Esau despised his birthright for a single meal',
      'Complete the Genesis 25 quiz to unlock Genesis Chapter 26',
    ],
    quiz: [
      {
        id: 'g25_q1',
        question: 'How old was Abraham when he died and was buried in Machpelah?',
        options: ['One hundred and thirty-seven', 'One hundred and seventy-five', 'One hundred and twenty', 'One hundred and eighty'],
        correctIndex: 1,
        explanation:
          'Genesis 25:7–9 records that Abraham lived 175 years and was buried by Isaac and Ishmael in the cave of Machpelah.',
      },
      {
        id: 'g25_q2',
        question: 'What did the Lord tell Rebekah about the twins struggling within her?',
        options: [
          'They would both dwell forever in Egypt',
          '“Two nations are in your womb... and the older shall serve the younger.”',
          'They would build a city beside the Jordan',
          'One would be a priest and one a king in Salem',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 25:23, the Lord revealed two nations were in her womb and that the older would serve the younger.',
      },
      {
        id: 'g25_q3',
        question: 'What did Esau sell to Jacob in exchange for bread and red lentil stew?',
        options: ['His hunting bow', 'His flock of sheep', 'His birthright', 'His tent at Beersheba'],
        correctIndex: 2,
        explanation:
          'Genesis 25:33–34 states that Esau swore to Jacob and sold his birthright for bread and stew of lentils.',
      },
    ],
  },
  'genesis:26': {
    title: 'Isaac and Abimelech',
    nkjvRef: 'Genesis 26:1–35 (NKJV)',
    summary:
      'During another famine, God tells Isaac not to go down to Egypt but to stay in the land, renewing His oath to Abraham. In Gerar, Isaac reaps a hundredfold and reopens his father’s wells, naming the disputed wells Esek and Sitnah and the peaceful well Rehoboth. God reassures him at Beersheba, and Abimelech comes to make a covenant of peace.',
    objectives: [
      'Trace Isaac’s patience as he digs wells without fighting',
      'Hear God renew the covenant promise at Beersheba',
      'Complete the Genesis 26 quiz to unlock Genesis Chapter 27',
    ],
    quiz: [
      {
        id: 'g26_q1',
        question: 'Where did God warn Isaac NOT to go during the famine in Genesis 26?',
        options: ['Haran', 'Egypt', 'Beersheba', 'Hebron'],
        correctIndex: 1,
        explanation:
          'Genesis 26:2 records the Lord saying, “Do not go down to Egypt; live in the land of which I shall tell you.”',
      },
      {
        id: 'g26_q2',
        question: 'How large was the harvest Isaac reaped in Gerar the same year he sowed?',
        options: ['Tenfold', 'Thirtyfold', 'Sixtyfold', 'A hundredfold'],
        correctIndex: 3,
        explanation:
          'Genesis 26:12 says Isaac sowed in that land and reaped in the same year a hundredfold because the Lord blessed him.',
      },
      {
        id: 'g26_q3',
        question: 'What did Isaac name the well over which the herdsmen of Gerar did NOT quarrel?',
        options: ['Esek', 'Sitnah', 'Rehoboth', 'Moreh'],
        correctIndex: 2,
        explanation:
          'In Genesis 26:22, Isaac named the uncontested well Rehoboth, saying, “For now the Lord has made room for us.”',
      },
    ],
  },
  'genesis:27': {
    title: 'Isaac Blesses Jacob',
    nkjvRef: 'Genesis 27:1–46 (NKJV)',
    summary:
      'Old and dim-sighted, Isaac intends to bless Esau after a meal of wild game. Overhearing this, Rebekah dresses Jacob in Esau’s clothes with goatskins on his hands and neck; Jacob deceives his father and receives the blessing of dew, grain, wine, and lordship. Esau weeps bitterly and vows revenge, prompting Rebekah to send Jacob away to Laban in Haran.',
    objectives: [
      'Notice the costly sorrow caused by deception inside a family',
      'Compare Jacob’s blessing with Esau’s bitter plea',
      'Complete the Genesis 27 quiz to unlock Genesis Chapter 28',
    ],
    quiz: [
      {
        id: 'g27_q1',
        question: 'What did Rebekah put on Jacob’s hands and smooth neck so he would feel like Esau?',
        options: ['Sheep’s wool', 'The skins of kids of the goats', 'Woven camel hair cloth', 'Strips of linen'],
        correctIndex: 1,
        explanation:
          'Genesis 27:16 records that Rebekah put the skins of the kids of the goats on Jacob’s hands and the smooth part of his neck.',
      },
      {
        id: 'g27_q2',
        question: 'What puzzled Isaac when he felt Jacob disguised as Esau?',
        options: [
          'He smelled the fragrance of cedarwood',
          '“The voice is Jacob’s voice, but the hands are the hands of Esau.”',
          'The food had no salt in it',
          'Esau’s coat felt too short',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 27:22, Isaac felt him and remarked: “The voice is Jacob’s voice, but the hands are the hands of Esau.”',
      },
      {
        id: 'g27_q3',
        question: 'Where did Rebekah urge Jacob to flee to escape Esau’s fury?',
        options: ['To Pharaoh in Egypt', 'To her brother Laban in Haran', 'To Melchizedek in Salem', 'To Abimelech in Gerar'],
        correctIndex: 1,
        explanation:
          'Genesis 27:43 records Rebekah telling Jacob: “arise, flee to my brother Laban in Haran.”',
      },
    ],
  },
  'genesis:28': {
    title: 'Jacob’s Vow at Bethel',
    nkjvRef: 'Genesis 28:1–22 (NKJV)',
    summary:
      'Sent to Padan Aram with the blessing of Abraham, Jacob stops overnight and sleeps with a stone at his head. In a dream he sees a ladder reaching to heaven with angels ascending and descending, and the Lord Himself promises never to leave him. Awakening in awe, Jacob anoints the stone pillar, calls the place Bethel (“house of God”), and vows to give a tenth to the Lord.',
    objectives: [
      'Behold God’s grace in meeting Jacob in the wilderness',
      'Learn why Luz was renamed Bethel',
      'Complete the Genesis 28 quiz to unlock Genesis Chapter 29',
    ],
    quiz: [
      {
        id: 'g28_q1',
        question: 'What did Jacob see in his dream while resting with a stone at his head?',
        options: [
          'Seven lean cows by a river',
          'A ladder reaching to heaven with angels ascending and descending',
          'A chariot of fire crossing the sea',
          'A scroll descending from a mountain',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 28:12 describes a ladder set up on the earth reaching to heaven with the angels of God ascending and descending on it.',
      },
      {
        id: 'g28_q2',
        question: 'What name did Jacob give to the place previously called Luz?',
        options: ['Peniel', 'Bethel', 'Beersheba', 'Machpelah'],
        correctIndex: 1,
        explanation:
          'In Genesis 28:19, Jacob called the place Bethel (“house of God”), noting its earlier name had been Luz.',
      },
      {
        id: 'g28_q3',
        question: 'What portion of all God gave him did Jacob vow to return to the Lord?',
        options: ['One fifth', 'One tenth', 'One half', 'One third'],
        correctIndex: 1,
        explanation:
          'Genesis 28:22 concludes Jacob’s vow: “of all that You give me I will surely give a tenth to You.”',
      },
    ],
  },
  'genesis:29': {
    title: 'Jacob Meets Rachel',
    nkjvRef: 'Genesis 29:1–35 (NKJV)',
    summary:
      'Arriving in the land of the East, Jacob rolls the large stone from the well and waters the flock of his cousin Rachel. He agrees to work seven years for Laban to marry Rachel, only to be deceived at the wedding feast with Leah, the elder daughter, and must serve another seven years for Rachel. The Lord opens Leah’s womb, and she bears Reuben, Simeon, Levi, and Judah.',
    objectives: [
      'Trace Jacob’s arrival at the well and love for Rachel',
      'Recall Laban’s deception and Jacob’s fourteen years of service',
      'Complete the Genesis 29 quiz to unlock Genesis Chapter 30',
    ],
    quiz: [
      {
        id: 'g29_q1',
        question: 'How many years did Jacob first agree to serve Laban in order to marry Rachel?',
        options: ['Three years', 'Five years', 'Seven years', 'Ten years'],
        correctIndex: 2,
        explanation:
          'Genesis 29:18–20 records that Jacob served seven years for Rachel, and they seemed only a few days because of his love.',
      },
      {
        id: 'g29_q2',
        question: 'How did Laban explain substituting Leah for Rachel on the wedding night?',
        options: [
          'He said Rachel was too young to travel',
          'He said it was not custom to give the younger before the firstborn',
          'He claimed Jacob had not worked enough days',
          'He wanted Jacob to buy seven camels first',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 29:26, Laban replied: “It must not be done so in our country, to give the younger before the firstborn.”',
      },
      {
        id: 'g29_q3',
        question: 'Which four sons did Leah bear to Jacob at the end of Genesis 29?',
        options: [
          'Dan, Naphtali, Gad, and Asher',
          'Reuben, Simeon, Levi, and Judah',
          'Issachar, Zebulun, Joseph, and Benjamin',
          'Shem, Ham, Japheth, and Canaan',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 29:32–35 names Leah’s first four sons: Reuben, Simeon, Levi, and Judah.',
      },
    ],
  },
  'genesis:30': {
    title: 'Jacob’s Children and Flocks',
    nkjvRef: 'Genesis 30:1–43 (NKJV)',
    summary:
      'Jacob’s household expands with the births of Dan, Naphtali, Gad, Asher, Issachar, Zebulun, Dinah, and finally Rachel’s firstborn son, Joseph. Asking to return home, Jacob agrees to stay and tend Laban’s flocks for the speckled, spotted, and brown animals—and prospers exceedingly with large flocks, servants, camels, and donkeys.',
    objectives: [
      'Remember God remembering Rachel with the birth of Joseph',
      'Follow Jacob’s wage agreement over the speckled and spotted flocks',
      'Complete the Genesis 30 quiz to unlock Genesis Chapter 31',
    ],
    quiz: [
      {
        id: 'g30_q1',
        question: 'What did Rachel name the first son she bore after God remembered her?',
        options: ['Dan', 'Benjamin', 'Joseph', 'Reuben'],
        correctIndex: 2,
        explanation:
          'Genesis 30:22–24 records that God remembered Rachel, and she called her son Joseph, saying “The Lord shall add to me another son.”',
      },
      {
        id: 'g30_q2',
        question: 'Which animals did Jacob ask for as his wages from Laban’s flocks?',
        options: [
          'All the pure white lambs',
          'The speckled, spotted, and brown sheep and goats',
          'Only the oldest rams',
          'Half of Laban’s camels',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 30:32, Jacob offered to take only the speckled and spotted goats and sheep and the brown lambs as his wages.',
      },
      {
        id: 'g30_q3',
        question: 'What trees did Jacob peel white strips into and place in the watering troughs?',
        options: [
          'Cedar, oak, and olive trees',
          'Green poplar, almond, and chestnut trees',
          'Fig, cypress, and tamarisk trees',
          'Acacia, sycamore, and palm trees',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 30:37 specifies that Jacob took rods of green poplar, almond, and chestnut trees, peeling white strips in them.',
      },
    ],
  },
};
