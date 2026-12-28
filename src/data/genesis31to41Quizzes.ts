import type { ChapterStudyContent } from './chapterQuizzes';

/**
 * Curated, scripture-accurate, NKJV-grounded chapter studies and quizzes
 * for Genesis Chapters 31–41 (every chapter tested on its own specific events,
 * people, dreams, covenants, and verses).
 */
export const GENESIS_31_TO_41_STUDIES: Record<string, ChapterStudyContent> = {
  'genesis:31': {
    title: 'Jacob Flees from Laban',
    nkjvRef: 'Genesis 31:1–55 (NKJV)',
    summary:
      'Sensing Laban’s changed attitude and obeying God’s call to return to his homeland, Jacob departs with Rachel, Leah, his children, and flocks toward Gilead. Laban pursues him seven days, warned by God in a dream to speak neither good nor bad. After searching the tents for stolen idols, the two make a peaceful covenant over a pillar and heap of stones named Galeed and Mizpah.',
    objectives: [
      'Follow God’s faithful protection of Jacob during twenty years with Laban',
      'Witness the covenant of peace made at Galeed (Mizpah)',
      'Complete the Genesis 31 quiz to unlock Genesis Chapter 32',
    ],
    quiz: [
      {
        id: 'g31_q1',
        question: 'How many times did Jacob say Laban changed his wages during his twenty years of service?',
        options: ['Three times', 'Seven times', 'Ten times', 'Twelve times'],
        correctIndex: 2,
        explanation:
          'In Genesis 31:7 and 31:41, Jacob recalls that Laban deceived him and changed his wages ten times.',
      },
      {
        id: 'g31_q2',
        question: 'Where did Rachel hide Laban’s household idols when Laban searched her tent?',
        options: [
          'Under the floor rug',
          'Inside the camel’s saddle on which she sat',
          'Buried behind the watering trough',
          'Inside a grain sack outside the tent',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 31:34 records that Rachel placed the household idols in the camel’s saddle and sat on them.',
      },
      {
        id: 'g31_q3',
        question: 'What did Jacob and Laban call the heap of stones that stood as a witness between them?',
        options: ['Bethel and Luz', 'Galeed and Mizpah', 'Peniel and Succoth', 'Beersheba and Shechem'],
        correctIndex: 1,
        explanation:
          'Genesis 31:47–49 notes Laban called it Jegar Sahadutha, and Jacob called it Galeed—also called Mizpah.',
      },
    ],
  },
  'genesis:32': {
    title: 'Esau Comes to Meet Jacob',
    nkjvRef: 'Genesis 32:1–32 (NKJV)',
    summary:
      'Met by angels of God at Mahanaim, Jacob hears Esau is approaching with four hundred men. He divides his camp, prays humbly for deliverance, and sends droves of livestock ahead as gifts. Alone by the ford of Jabbok that night, Jacob wrestles with God until daybreak, refuses to let go without a blessing, and receives the new name Israel at Peniel.',
    objectives: [
      'Hear Jacob’s humble prayer remembering God’s mercy and promise',
      'Learn how Jacob received the name Israel at Peniel',
      'Complete the Genesis 32 quiz to unlock Genesis Chapter 33',
    ],
    quiz: [
      {
        id: 'g32_q1',
        question: 'How many men did the messengers report were coming with Esau to meet Jacob?',
        options: ['One hundred', 'Two hundred', 'Four hundred', 'Seven hundred'],
        correctIndex: 2,
        explanation:
          'Genesis 32:6 records the messengers reporting that Esau was coming with four hundred men.',
      },
      {
        id: 'g32_q2',
        question: 'What new name was given to Jacob after he wrestled by the ford of Jabbok?',
        options: ['Abraham', 'Israel', 'Jeshurun', 'Edom'],
        correctIndex: 1,
        explanation:
          'In Genesis 32:28, God said: “Your name shall no longer be called Jacob, but Israel; for you have struggled with God and with men, and have prevailed.”',
      },
      {
        id: 'g32_q3',
        question: 'Why did Jacob name the place where he wrestled “Peniel”?',
        options: [
          'Because he crossed the river in safety',
          'Because he said, “I have seen God face to face, and my life is preserved”',
          'Because he built an altar of twelve stones there',
          'Because Esau met him there at sunrise',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 32:30 explains Jacob called it Peniel: “For I have seen God face to face, and my life is preserved.”',
      },
    ],
  },
  'genesis:33': {
    title: 'Jacob and Esau Meet',
    nkjvRef: 'Genesis 33:1–20 (NKJV)',
    summary:
      'Jacob bows to the ground seven times as he approaches Esau—yet Esau runs to meet him, embraces him, kisses him, and they weep together. After gently insisting Esau accept his gift, Jacob travels slowly for the sake of the children and young flocks, camps at Succoth, and settles peacefully near Shechem where he buys a parcel of land and builds an altar named El Elohe Israel.',
    objectives: [
      'Witness the grace and reconciliation between Esau and Jacob',
      'Recall the altar Jacob built at Shechem',
      'Complete the Genesis 33 quiz to unlock Genesis Chapter 34',
    ],
    quiz: [
      {
        id: 'g33_q1',
        question: 'How did Esau respond when Jacob bowed seven times while approaching him?',
        options: [
          'He ordered his men to surround Jacob',
          'He ran to meet him, embraced him, kissed him, and wept',
          'He turned back to Mount Seir without speaking',
          'He demanded double the livestock gifts',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 33:4 beautifully records that Esau ran to meet Jacob, embraced him, fell on his neck, kissed him, and they wept.',
      },
      {
        id: 'g33_q2',
        question: 'Why did Jacob call the place where he built shelters for his livestock “Succoth”?',
        options: [
          'Because he dug a deep well there',
          'Because he built booths for his livestock there',
          'Because Esau stayed there forty days',
          'Because he erected a stone pillar for Rachel',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 33:17 states Jacob built himself a house and made booths for his livestock; therefore the place was called Succoth.',
      },
      {
        id: 'g33_q3',
        question: 'What did Jacob name the altar he erected outside the city of Shechem?',
        options: ['El Bethel', 'El Elohe Israel', 'Jehovah Shalom', 'Beersheba'],
        correctIndex: 1,
        explanation:
          'In Genesis 33:20, Jacob erected an altar on the land he purchased and called it El Elohe Israel.',
      },
    ],
  },
  'genesis:34': {
    title: 'The Dinah Incident',
    nkjvRef: 'Genesis 34:1–31 (NKJV)',
    summary:
      'After Dinah is violated by Shechem, son of Hamor the Hivite, her brothers respond deceitfully—proposing peace and intermarriage only if every male in Shechem is circumcised. On the third day, Simeon and Levi attack the city and rescue Dinah while Jacob’s sons plunder it, deeply troubling Jacob.',
    objectives: [
      'Understand why deceit and vengeance brought deep sorrow to Jacob’s family',
      'Identify which two brothers led the attack on Shechem',
      'Complete the Genesis 34 quiz to unlock Genesis Chapter 35',
    ],
    quiz: [
      {
        id: 'g34_q1',
        question: 'Which condition did Jacob’s sons deceitfully require before giving Dinah in marriage?',
        options: [
          'That Shechem pay four hundred shekels of gold',
          'That every male in the city be circumcised',
          'That Hamor surrender the city gate to Jacob',
          'That Shechem move to Padan Aram',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 34:15 records Jacob’s sons deceitfully demanding that every male of the city be circumcised.',
      },
      {
        id: 'g34_q2',
        question: 'Which two brothers took their swords and struck the city of Shechem on the third day?',
        options: ['Reuben and Judah', 'Simeon and Levi', 'Dan and Naphtali', 'Gad and Asher'],
        correctIndex: 1,
        explanation:
          'Genesis 34:25 names Simeon and Levi, Dinah’s brothers, as the two who attacked the city on the third day.',
      },
      {
        id: 'g34_q3',
        question: 'What concern did Jacob express to Simeon and Levi after the attack?',
        options: [
          'That they had lost their cattle in the battle',
          'That they had made him obnoxious to the inhabitants of the land, endangering his household',
          'That Esau would return from Seir immediately',
          'That the harvest would fail that year',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 34:30, Jacob warned that being few in number, the Canaanites and Perizzites could gather against him and destroy his household.',
      },
    ],
  },
  'genesis:35': {
    title: 'Jacob’s Return to Bethel',
    nkjvRef: 'Genesis 35:1–29 (NKJV)',
    summary:
      'God calls Jacob back to Bethel to build an altar. Jacob tells his household to put away foreign gods and purify themselves; God protects them on the road, reaffirms his name Israel and covenant promise, and Jacob anoints a pillar of stone. On the journey to Ephrath (Bethlehem), Rachel dies giving birth to Benjamin; later Isaac dies at 180 and is buried by Esau and Jacob.',
    objectives: [
      'Witness Jacob’s household renewing their devotion to God at Bethel',
      'Recall the birth of Benjamin and the twelve sons of Jacob',
      'Complete the Genesis 35 quiz to unlock Genesis Chapter 36',
    ],
    quiz: [
      {
        id: 'g35_q1',
        question: 'What did Jacob instruct his household to bury under the terebinth tree by Shechem before going to Bethel?',
        options: [
          'Their wooden staffs and sandals',
          'Their foreign gods and earrings',
          'Their tents and silver bowls',
          'Their shields and swords',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 35:2–4 records Jacob collecting all the foreign gods and earrings from his household and hiding them under the terebinth tree by Shechem.',
      },
      {
        id: 'g35_q2',
        question: 'What did Rachel name her newborn son before dying, and what did Jacob name him?',
        options: [
          'She called him Perez; Jacob called him Zerah',
          'She called him Ben-Oni; Jacob called him Benjamin',
          'She called him Joseph; Jacob called him Ephraim',
          'She called him Dan; Jacob called him Gad',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 35:18 says as her soul was departing, Rachel named him Ben-Oni, while his father named him Benjamin.',
      },
      {
        id: 'g35_q3',
        question: 'How old was Isaac when he died and was buried by Esau and Jacob?',
        options: ['One hundred and twenty', 'One hundred and forty-seven', 'One hundred and seventy-five', 'One hundred and eighty'],
        correctIndex: 3,
        explanation:
          'Genesis 35:28–29 records that the days of Isaac were one hundred and eighty years, and his sons Esau and Jacob buried him.',
      },
    ],
  },
  'genesis:36': {
    title: 'The Family of Esau',
    nkjvRef: 'Genesis 36:1–43 (NKJV)',
    summary:
      'Because their possessions are too great for the land to support both households together, Esau moves his family and livestock away from Jacob into Mount Seir. The chapter records Esau’s sons, chiefs, the native Horites of Seir, and the kings who reigned in Edom before any king reigned over Israel.',
    objectives: [
      'Notice how Esau’s settlement in Mount Seir fulfilled God’s word of two nations',
      'Identify the region known as Edom',
      'Complete the Genesis 36 quiz to unlock Genesis Chapter 37',
    ],
    quiz: [
      {
        id: 'g36_q1',
        question: 'Why did Esau move his household away from Jacob into Mount Seir?',
        options: [
          'Because a famine struck Hebron',
          'Because their possessions were too great for them to dwell together',
          'Because Pharaoh summoned Esau to Egypt',
          'Because Jacob drove him out in anger',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 36:7 explains their possessions were too great to dwell together and the land could not support all their livestock.',
      },
      {
        id: 'g36_q2',
        question: 'Which other name is repeatedly used in Genesis 36 for Esau and his descendants?',
        options: ['Moab', 'Ammon', 'Edom', 'Midian'],
        correctIndex: 2,
        explanation:
          'Genesis 36:1, 8, and 19 identify Esau as Edom, father of the Edomites in Mount Seir.',
      },
      {
        id: 'g36_q3',
        question: 'What did Anah, son of Zibeon, discover while pasturing his father’s donkeys?',
        options: [
          'A vein of silver ore',
          'Water in the wilderness',
          'An ancient stone tower',
          'A herd of wild camels',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 36:24 notes that Anah found the water in the wilderness as he pastured the donkeys of his father Zibeon.',
      },
    ],
  },
  'genesis:37': {
    title: 'Joseph Dreams of Greatness',
    nkjvRef: 'Genesis 37:1–36 (NKJV)',
    summary:
      'Israel loves seventeen-year-old Joseph and gives him a tunic of many colors, stirring envy among his brothers. When Joseph tells two dreams—of sheaves bowing down and the sun, moon, and eleven stars bowing—they hate him even more. Sent to check on them at Dothan, Joseph is thrown into an empty pit, sold to Ishmaelite traders for twenty shekels of silver, and brought to Potiphar in Egypt.',
    objectives: [
      'Recall Joseph’s two prophetic dreams in Canaan',
      'Trace how betrayal carried Joseph down to Potiphar’s house in Egypt',
      'Complete the Genesis 37 quiz to unlock Genesis Chapter 38',
    ],
    quiz: [
      {
        id: 'g37_q1',
        question: 'What bowed down to Joseph in his second dream?',
        options: [
          'Twelve olive trees in Hebron',
          'The sun, the moon, and the eleven stars',
          'Seven plump cows beside a river',
          'Ten camels laden with spices',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 37:9 records Joseph’s second dream: the sun, the moon, and the eleven stars bowed down to him.',
      },
      {
        id: 'g37_q2',
        question: 'Which brother convinced the others NOT to kill Joseph, intending to rescue him later?',
        options: ['Judah', 'Reuben', 'Levi', 'Simeon'],
        correctIndex: 1,
        explanation:
          'Genesis 37:21–22 records Reuben urging his brothers to shed no blood and put Joseph in the empty pit so he could bring him back to their father.',
      },
      {
        id: 'g37_q3',
        question: 'For how much silver did the brothers sell Joseph to the traders heading to Egypt?',
        options: ['Ten shekels', 'Twenty shekels', 'Thirty shekels', 'Fifty shekels'],
        correctIndex: 1,
        explanation:
          'Genesis 37:28 states they pulled Joseph out of the pit and sold him for twenty shekels of silver.',
      },
    ],
  },
  'genesis:38': {
    title: 'Judah and Tamar',
    nkjvRef: 'Genesis 38:1–30 (NKJV)',
    summary:
      'Judah moves away from his brothers and marries the daughter of Shua, having three sons: Er, Onan, and Shelah. After Er and Onan die and Judah delays giving Shelah to Tamar, Tamar disguises herself on the road to Timnah and takes Judah’s signet, cord, and staff as a pledge. When confronted, Judah confesses, “She has been more righteous than I,” and Tamar later bears twins Perez and Zerah.',
    objectives: [
      'Notice Judah’s honest confession when shown his pledge',
      'Recall the birth of Perez and Zerah',
      'Complete the Genesis 38 quiz to unlock Genesis Chapter 39',
    ],
    quiz: [
      {
        id: 'g38_q1',
        question: 'Which three items did Tamar ask Judah to leave as a pledge until he sent the young goat?',
        options: [
          'His sword, cloak, and sandals',
          'His signet, cord, and staff',
          'His ring, belt, and silver cup',
          'His camel, bridle, and satchel',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 38:18 records Tamar asking for Judah’s signet and cord, and the staff that was in his hand.',
      },
      {
        id: 'g38_q2',
        question: 'How did Judah react when Tamar sent back his signet, cord, and staff?',
        options: [
          'He denied they belonged to him',
          'He confessed, “She has been more righteous than I”',
          'He fled across the Jordan River',
          'He sent Hirah to buy them back',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 38:26, Judah acknowledged his pledge and confessed that Tamar was more righteous than he because he had withheld Shelah.',
      },
      {
        id: 'g38_q3',
        question: 'What were the names of the twin sons born to Tamar at the end of Genesis 38?',
        options: ['Esau and Jacob', 'Manasseh and Ephraim', 'Perez and Zerah', 'Dan and Naphtali'],
        correctIndex: 2,
        explanation:
          'Genesis 38:29–30 names the twins Perez (who broke through first) and Zerah (who had the scarlet thread on his hand).',
      },
    ],
  },
  'genesis:39': {
    title: 'Joseph a Slave in Egypt',
    nkjvRef: 'Genesis 39:1–23 (NKJV)',
    summary:
      'Sold to Potiphar in Egypt, Joseph serves so faithfully under the Lord’s blessing that he becomes overseer of the entire household. When Potiphar’s wife tries repeatedly to tempt him, Joseph refuses—“How then can I do this great wickedness, and sin against God?”—and flees, leaving his garment behind. Falsely accused and imprisoned, the Lord stays with Joseph, granting him favor with the keeper of the prison.',
    objectives: [
      'Remember Joseph’s courage in fleeing temptation to honor God',
      'See that the Lord remained with Joseph both in Potiphar’s house and in prison',
      'Complete the Genesis 39 quiz to unlock Genesis Chapter 40',
    ],
    quiz: [
      {
        id: 'g39_q1',
        question: 'Why did Potiphar put Joseph in charge as overseer of his whole house?',
        options: [
          'Because Pharaoh commanded him to do so',
          'Because Potiphar saw the Lord was with Joseph and made all he did prosper',
          'Because Joseph paid off his debt with silver',
          'Because Joseph interpreted Potiphar’s dream',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 39:3–4 records Potiphar seeing that the Lord was with Joseph and prospered everything in his hand.',
      },
      {
        id: 'g39_q2',
        question: 'What reason did Joseph give when refusing Potiphar’s wife’s advances?',
        options: [
          '“My brothers are watching outside the gate.”',
          '“How then can I do this great wickedness, and sin against God?”',
          '“I am waiting to return to Hebron next month.”',
          '“The prison keeper forbade me to speak to you.”',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 39:9, Joseph refused out of loyalty to his master and reverence toward God: “How then can I do this great wickedness, and sin against God?”',
      },
      {
        id: 'g39_q3',
        question: 'What happened after Joseph was unjustly thrown into the king’s prison?',
        options: [
          'He escaped across the desert at night',
          'The Lord showed him mercy and the prison keeper committed all prisoners to his hand',
          'He was sent back to Canaan in chains',
          'He refused to speak to anyone for two years',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 39:21–23 records that the Lord was with Joseph in prison, giving him favor so the keeper placed all prisoners under Joseph’s authority.',
      },
    ],
  },
  'genesis:40': {
    title: 'The Prisoners’ Dreams',
    nkjvRef: 'Genesis 40:1–23 (NKJV)',
    summary:
      'Pharaoh’s chief butler and chief baker are imprisoned where Joseph serves. Both dream on the same night, and Joseph points them to God—“Do not interpretations belong to God?” He correctly interprets that within three days the butler will be restored and the baker will be hanged. On Pharaoh’s birthday everything happens just as Joseph said, yet the chief butler forgets him.',
    objectives: [
      'Notice how Joseph gives all credit for dream interpretation to God',
      'Compare the three branches with the three white baskets',
      'Complete the Genesis 40 quiz to unlock Genesis Chapter 41',
    ],
    quiz: [
      {
        id: 'g40_q1',
        question: 'What did Joseph say before listening to the butler’s and baker’s dreams?',
        options: [
          '“Pay me silver and I will tell you.”',
          '“Do not interpretations belong to God? Tell them to me, please.”',
          '“Only Pharaoh’s magicians know these things.”',
          '“Wait until the new moon rises.”',
        ],
        correctIndex: 1,
        explanation:
          'In Genesis 40:8, Joseph gave glory to God right away: “Do not interpretations belong to God? Tell them to me, please.”',
      },
      {
        id: 'g40_q2',
        question: 'What did the three branches in the butler’s dream and three baskets in the baker’s dream represent?',
        options: ['Three years', 'Three months', 'Three days', 'Three harvests'],
        correctIndex: 2,
        explanation:
          'Genesis 40:12 and 40:18 explain that both the three branches and the three baskets stood for three days.',
      },
      {
        id: 'g40_q3',
        question: 'What did the chief butler do after Pharaoh restored him to his office on his birthday?',
        options: [
          'He immediately spoke up for Joseph',
          'He forgot Joseph and did not remember him',
          'He sent bread and wine to the dungeon',
          'He returned to the land of Canaan',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 40:23 ends the chapter poignantly: “Yet the chief butler did not remember Joseph, but forgot him.”',
      },
    ],
  },
  'genesis:41': {
    title: 'Pharaoh’s Dreams',
    nkjvRef: 'Genesis 41:1–57 (NKJV)',
    summary:
      'Two full years later, Pharaoh dreams of seven fat cows devoured by seven gaunt cows and seven plump heads of grain devoured by seven thin heads. Remembering Joseph, the butler speaks up. Joseph testifies that God gives the answer of peace, explains seven years of plenty followed by seven years of severe famine, and advises storing one-fifth of the harvest. Pharaoh appoints thirty-year-old Joseph over all Egypt, where he fathers Manasseh and Ephraim and supplies grain to all nations.',
    objectives: [
      'Witness Joseph’s humility and wisdom before Pharaoh',
      'Trace God lifting Joseph from dungeon to second-in-command of Egypt',
      'Complete the Genesis 41 quiz to unlock Genesis Chapter 42',
    ],
    quiz: [
      {
        id: 'g41_q1',
        question: 'What did Pharaoh’s dreams of seven cows and seven heads of grain mean?',
        options: [
          'Seven wars followed by seven treaties',
          'Seven years of great plenty followed by seven years of severe famine',
          'Seven plagues followed by seven blessings',
          'Seven harvests sent across seven seas',
        ],
        correctIndex: 1,
        explanation:
          'Genesis 41:25–30 explains both dreams were one message: seven years of great plenty followed by seven years of severe famine.',
      },
      {
        id: 'g41_q2',
        question: 'What fraction of Egypt’s produce did Joseph advise Pharaoh to collect during the seven plentiful years?',
        options: ['One-tenth', 'One-fifth', 'One-third', 'One-half'],
        correctIndex: 1,
        explanation:
          'Genesis 41:34 records Joseph advising officers to collect one-fifth of the produce during the seven plentiful years.',
      },
      {
        id: 'g41_q3',
        question: 'How old was Joseph when he stood before Pharaoh and was set over all Egypt?',
        options: ['Seventeen years old', 'Twenty-five years old', 'Thirty years old', 'Forty years old'],
        correctIndex: 2,
        explanation:
          'Genesis 41:46 states that Joseph was thirty years old when he stood before Pharaoh king of Egypt.',
      },
    ],
  },
};
