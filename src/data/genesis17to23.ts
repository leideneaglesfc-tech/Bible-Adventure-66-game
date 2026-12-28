// Dedicated lazy-loaded scripture data module for Genesis Chapters 17–23.
// Keeps the main 3D engine bundle lean for mobile browsers while providing
// exact verbatim user-supplied NKJV text and chronological beacon milestones.

import type {
  ChapterVerseEntry,
  GenesisMilestone,
  GenesisMilestoneSpec,
  ParsedGenesisChapter,
} from './genesis2to11';

const RAW_GENESIS_17_TO_23: Record<number, { title: string; text: string }> = {
  17: {
    title: 'Sign of the Covenant',
    text: `Sign of the Covenant
1 When Abram was ninety-nine years old, the Lord appeared to Abram and said to him, “I am Almighty God; walk before Me and be blameless.
2 And I will make My covenant between Me and you, and will multiply you exceedingly.”
3 Then Abram fell on his face, and God talked with him, saying:
4 “As for Me, behold, My covenant is with you, and you shall be a father of many nations.
5 No longer shall your name be called Abram, but your name shall be Abraham; for I have made you a father of many nations.
6 I will make you exceedingly fruitful; and I will make nations of you, and kings shall come from you.
7 And I will establish My covenant between Me and you and your descendants after you in their generations, for an everlasting covenant, to be God to you and your descendants after you.
8 Also I give to you and your descendants after you the land in which you are a stranger, all the land of Canaan, as an everlasting possession; and I will be their God.”
9 And God said to Abraham: “As for you, you shall keep My covenant, you and your descendants after you throughout their generations.
10 This is My covenant which you shall keep, between Me and you and your descendants after you: Every male child among you shall be circumcised;
11 and you shall be circumcised in the flesh of your foreskins, and it shall be a sign of the covenant between Me and you.
12 He who is eight days old among you shall be circumcised, every male child in your generations, he who is born in your house or bought with money from any foreigner who is not your descendant.
13 He who is born in your house and he who is bought with your money must be circumcised, and My covenant shall be in your flesh for an everlasting covenant.
14 And the uncircumcised male child, who is not circumcised in the flesh of his foreskin, that person shall be cut off from his people; he has broken My covenant.”
15 Then God said to Abraham, “As for Sarai your wife, you shall not call her name Sarai, but Sarah shall be her name.
16 And I will bless her and also give you a son by her; then I will bless her, and she shall be a mother of nations; kings of peoples shall be from her.”
17 Then Abraham fell on his face and laughed, and said in his heart, “Shall a child be born to a man who is one hundred years old? And shall Sarah, who is ninety years old, bear a child?”
18 And Abraham said to God, “Oh, that Ishmael might live before You!”
19 Then God said: “No, Sarah your wife shall bear you a son, and you shall call his name Isaac; I will establish My covenant with him for an everlasting covenant, and with his descendants after him.
20 And as for Ishmael, I have heard you. Behold, I have blessed him, and will make him fruitful, and will multiply him exceedingly. He shall beget twelve princes, and I will make him a great nation.
21 But My covenant I will establish with Isaac, whom Sarah shall bear to you at this set time next year.”
22 Then He finished talking with him, and God went up from Abraham.
23 So Abraham took Ishmael his son, all who were born in his house and all who were bought with his money, every male among the men of Abraham’s house, and circumcised the flesh of their foreskins that very same day, as God had said to him.
24 Abraham was ninety-nine years old when he was circumcised in the flesh of his foreskin.
25 And Ishmael his son was thirteen years old when he was circumcised in the flesh of his foreskin.
26 That very same day Abraham was circumcised, and his son Ishmael;
27 and all the men of his house, born in the house or bought with money from a foreigner, were circumcised with him.`,
  },
  18: {
    title: 'Son of Promise',
    text: `Son of Promise
1 Then the Lord appeared to him by the terebinth trees of Mamre, as he was sitting in the tent door in the heat of the day.
2 So he lifted his eyes and looked, and behold, three men were standing by him; and when he saw them, he ran from the tent door to meet them, and bowed himself to the ground,
3 and said, “My Lord, if I have now found favor in Your sight, do not pass on by Your servant.
4 Please let a little water be brought, and wash your feet, and rest yourselves under the tree.
5 And I will bring a morsel of bread, that you may refresh your hearts. After that you may pass by, inasmuch as you have come to your servant.” They said, “Do as you have said.”
6 So Abraham hurried into the tent to Sarah and said, “Quickly, make ready three measures of fine meal; knead it and make cakes.”
7 And Abraham ran to the herd, took a tender and good calf, gave it to a young man, and he hastened to prepare it.
8 So he took butter and milk and the calf which he had prepared, and set it before them; and he stood by them under the tree as they ate.
9 Then they said to him, “Where is Sarah your wife?” So he said, “Here, in the tent.”
10 And He said, “I will certainly return to you according to the time of life, and behold, Sarah your wife shall have a son.” (Sarah was listening in the tent door which was behind him.)
11 Now Abraham and Sarah were old, well advanced in age; and Sarah had passed the age of childbearing.
12 Therefore Sarah laughed within herself, saying, “After I have grown old, shall I have pleasure, my lord being old also?”
13 And the Lord said to Abraham, “Why did Sarah laugh, saying, ‘Shall I surely bear a child, since I am old?’
14 Is anything too hard for the Lord? At the appointed time I will return to you, according to the time of life, and Sarah shall have a son.”
15 But Sarah denied it, saying, “I did not laugh,” for she was afraid. And He said, “No, but you did laugh!”
16 Then the men rose from there and looked toward Sodom, and Abraham went with them to send them on the way.
17 And the Lord said, “Shall I hide from Abraham what I am doing,
18 since Abraham shall surely become a great and mighty nation, and all the nations of the earth shall be blessed in him?
19 For I have known him, in order that he may command his children and his household after him, that they keep the way of the Lord, to do righteousness and justice, that the Lord may bring to Abraham what He has spoken to him.”
20 And the Lord said, “Because the outcry against Sodom and Gomorrah is great, and because their sin is very grave,
21 I will go down now and see whether they have done altogether according to the outcry against it that has come to Me; and if not, I will know.”
22 Then the men turned away from there and went toward Sodom, but Abraham still stood before the Lord.
23 And Abraham came near and said, “Would You also destroy the righteous with the wicked?
24 Suppose there were fifty righteous within the city; would You also destroy the place and not spare it for the fifty righteous that were in it?
25 Far be it from You to do such a thing as this, to slay the righteous with the wicked, so that the righteous should be as the wicked; far be it from You! Shall not the Judge of all the earth do right?”
26 So the Lord said, “If I find in Sodom fifty righteous within the city, then I will spare all the place for their sakes.”
27 Then Abraham answered and said, “Indeed now, I who am but dust and ashes have taken it upon myself to speak to the Lord:
28 Suppose there were five less than the fifty righteous; would You destroy all of the city for lack of five?” So He said, “If I find there forty-five, I will not destroy it.”
29 And he spoke to Him yet again and said, “Suppose there should be forty found there?” So He said, “I will not do it for the sake of forty.”
30 Then he said, “Let not the Lord be angry, and I will speak: Suppose thirty should be found there?” So He said, “I will not do it if I find thirty there.”
31 And he said, “Indeed now, I have taken it upon myself to speak to the Lord: Suppose twenty should be found there?” So He said, “I will not destroy it for the sake of twenty.”
32 Then he said, “Let not the Lord be angry, and I will speak but once more: Suppose ten should be found there?” And He said, “I will not destroy it for the sake of ten.”
33 So the Lord went His way as soon as He had finished speaking with Abraham; and Abraham returned to his place.`,
  },
  19: {
    title: "Sodom's Depravity",
    text: `Sodom's Depravity
1 Now the two angels came to Sodom in the evening, and Lot was sitting in the gate of Sodom. When Lot saw them, he rose to meet them, and he bowed himself with his face toward the ground.
2 And he said, “Here now, my lords, please turn in to your servant’s house and spend the night, and wash your feet; then you may rise early and go on your way.” And they said, “No, but we will spend the night in the open square.”
3 But he insisted strongly; so they turned in to him and entered his house. Then he made them a feast, and baked unleavened bread, and they ate.
4 Now before they lay down, the men of the city, the men of Sodom, both old and young, all the people from every quarter, surrounded the house.
5 And they called to Lot and said to him, “Where are the men who came to you tonight? Bring them out to us that we may know them carnally.”
6 So Lot went out to them through the doorway, shut the door behind him,
7 and said, “Please, my brethren, do not do so wickedly!
8 See now, I have two daughters who have not known a man; please, let me bring them out to you, and you may do to them as you wish; only do nothing to these men, since this is the reason they have come under the shadow of my roof.”
9 And they said, “Stand back!” Then they said, “This one came in to stay here, and he keeps acting as a judge; now we will deal worse with you than with them.” So they pressed hard against the man Lot, and came near to break down the door.
10 But the men reached out their hands and pulled Lot into the house with them, and shut the door.
11 And they struck the men who were at the doorway of the house with blindness, both small and great, so that they became weary trying to find the door.
12 Then the men said to Lot, “Have you anyone else here? Son-in-law, your sons, your daughters, and whomever you have in the city—take them out of this place!
13 For we will destroy this place, because the outcry against them has grown great before the face of the Lord, and the Lord has sent us to destroy it.”
14 So Lot went out and spoke to his sons-in-law, who had married his daughters, and said, “Get up, get out of this place; for the Lord will destroy this city!” But to his sons-in-law he seemed to be joking.
15 When the morning dawned, the angels urged Lot to hurry, saying, “Arise, take your wife and your two daughters who are here, lest you be consumed in the punishment of the city.”
16 And while he lingered, the men took hold of his hand, his wife’s hand, and the hands of his two daughters, the Lord being merciful to him, and they brought him out and set him outside the city.
17 So it came to pass, when they had brought them outside, that he said, “Escape for your life! Do not look behind you nor stay anywhere in the plain. Escape to the mountains, lest you be destroyed.”
18 Then Lot said to them, “Please, no, my lords!
19 Indeed now, your servant has found favor in your sight, and you have increased your mercy which you have shown me by saving my life; but I cannot escape to the mountains, lest some evil overtake me and I die.
20 See now, this city is near enough to flee to, and it is a little one; please let me escape there (is it not a little one?) and my soul shall live.”
21 And he said to him, “See, I have favored you concerning this thing also, in that I will not overthrow this city for which you have spoken.
22 Hurry, escape there. For I cannot do anything until you arrive there.” Therefore the name of the city was called Zoar.
23 The sun had risen upon the earth when Lot entered Zoar.
24 Then the Lord rained brimstone and fire on Sodom and Gomorrah, from the Lord out of the heavens.
25 So He overthrew those cities, all the plain, all the inhabitants of the cities, and what grew on the ground.
26 But his wife looked back behind him, and she became a pillar of salt.
27 And Abraham went early in the morning to the place where he had stood before the Lord.
28 Then he looked toward Sodom and Gomorrah, and toward all the land of the plain; and he saw, and behold, the smoke of the land which went up like the smoke of a furnace.
29 And it came to pass, when God destroyed the cities of the plain, that God remembered Abraham, and sent Lot out of the midst of the overthrow, when He overthrew the cities in which Lot had dwelt.
30 Then Lot went up out of Zoar and dwelt in the mountains, and his two daughters were with him; for he was afraid to dwell in Zoar. And he and his two daughters dwelt in a cave.
31 Now the firstborn said to the younger, “Our father is old, and there is no man on the earth to come in to us as is the custom of all the earth.
32 Come, let us make our father drink wine, and we will lie with him, that we may preserve the lineage of our father.”
33 So they made their father drink wine that night. And the firstborn went in and lay with her father, and he did not know when she lay down or when she arose.
34 It happened on the next day that the firstborn said to the younger, “Indeed I lay with my father last night; let us make him drink wine tonight also, and you go in and lie with him, that we may preserve the lineage of our father.”
35 Then they made their father drink wine that night also. And the younger arose and lay with him, and he did not know when she lay down or when she arose.
36 Thus both the daughters of Lot were with child by their father.
37 The firstborn bore a son and called his name Moab; he is the father of the Moabites to this day.
38 And the younger, she also bore a son and called his name Ben-Ammi; he is the father of the people of Ammon to this day.`,
  },
  20: {
    title: 'Abraham and Abimelech',
    text: `Abraham and Abimelech
1 And Abraham journeyed from there to the South, and dwelt between Kadesh and Shur, and stayed in Gerar.
2 Now Abraham said of Sarah his wife, “She is my sister.” And Abimelech king of Gerar sent and took Sarah.
3 But God came to Abimelech in a dream by night, and said to him, “Indeed you are a dead man because of the woman whom you have taken, for she is a man’s wife.”
4 But Abimelech had not come near her; and he said, “Lord, will You slay a righteous nation also?
5 Did he not say to me, ‘She is my sister’? And she, even she herself said, ‘He is my brother.’ In the integrity of my heart and innocence of my hands I have done this.”
6 And God said to him in a dream, “Yes, I know that you did this in the integrity of your heart. For I also withheld you from sinning against Me; therefore I did not let you touch her.
7 Now therefore, restore the man’s wife; for he is a prophet, and he will pray for you and you shall live. But if you do not restore her, know that you shall surely die, you and all who are yours.”
8 So Abimelech rose early in the morning, called all his servants, and told all these things in their hearing; and the men were very much afraid.
9 And Abimelech called Abraham and said to him, “What have you done to us? How have I offended you, that you have brought on me and on my kingdom a great sin? You have done deeds to me that ought not to be done.”
10 Then Abimelech said to Abraham, “What did you have in view, that you have done this thing?”
11 And Abraham said, “Because I thought, surely the fear of God is not in this place; and they will kill me on account of my wife.
12 But indeed she is truly my sister. She is the daughter of my father, but not the daughter of my mother; and she became my wife.
13 And it came to pass, when God caused me to wander from my father’s house, that I said to her, ‘This is your kindness that you should do for me: in every place, wherever we go, say of me, “He is my brother.” ’ ”
14 Then Abimelech took sheep, oxen, and male and female servants, and gave them to Abraham; and he restored Sarah his wife to him.
15 And Abimelech said, “See, my land is before you; dwell where it pleases you.”
16 Then to Sarah he said, “Behold, I have given your brother a thousand pieces of silver; indeed this vindicates you before all who are with you and before everybody.” Thus she was rebuked.
17 So Abraham prayed to God; and God healed Abimelech, his wife, and his female servants. Then they bore children;
18 for the Lord had closed up all the wombs of the house of Abimelech because of Sarah, Abraham’s wife.`,
  },
  21: {
    title: 'Isaac Is Born',
    text: `Isaac Is Born
1 And the Lord visited Sarah as He had said, and the Lord did for Sarah as He had spoken.
2 For Sarah conceived and bore Abraham a son in his old age, at the set time of which God had spoken to him.
3 And Abraham called the name of his son who was born to him—whom Sarah bore to him—Isaac.
4 Then Abraham circumcised his son Isaac when he was eight days old, as God had commanded him.
5 Now Abraham was one hundred years old when his son Isaac was born to him.
6 And Sarah said, “God has made me laugh, and all who hear will laugh with me.”
7 She also said, “Who would have said to Abraham that Sarah would nurse children? For I have borne him a son in his old age.”
8 So the child grew and was weaned. And Abraham made a great feast on the same day that Isaac was weaned.
9 And Sarah saw the son of Hagar the Egyptian, whom she had borne to Abraham, scoffing.
10 Therefore she said to Abraham, “Cast out this bondwoman and her son; for the son of this bondwoman shall not be heir with my son, namely with Isaac.”
11 And the matter was very displeasing in Abraham’s sight because of his son.
12 But God said to Abraham, “Do not let it be displeasing in your sight because of the lad or because of your bondwoman. Whatever Sarah has said to you, listen to her voice; for in Isaac your seed shall be called.
13 Yet I will also make a nation of the son of the bondwoman, because he is your seed.”
14 So Abraham rose early in the morning, and took bread and a skin of water; and putting it on her shoulder, he gave it and the boy to Hagar, and sent her away. Then she departed and wandered in the Wilderness of Beersheba.
15 And the water in the skin was used up, and she placed the boy under one of the shrubs.
16 Then she went and sat down across from him at a distance of about a bowshot; for she said to herself, “Let me not see the death of the boy.” So she sat opposite him, and lifted her voice and wept.
17 And God heard the voice of the lad. Then the angel of God called to Hagar out of heaven, and said to her, “What ails you, Hagar? Fear not, for God has heard the voice of the lad where he is.
18 Arise, lift up the lad and hold him with your hand, for I will make him a great nation.”
19 Then God opened her eyes, and she saw a well of water. And she went and filled the skin with water, and gave the lad a drink.
20 So God was with the lad; and he grew and dwelt in the wilderness, and became an archer.
21 He dwelt in the Wilderness of Paran; and his mother took a wife for him from the land of Egypt.
22 And it came to pass at that time that Abimelech and Phichol, the commander of his army, spoke to Abraham, saying, “God is with you in all that you do.
23 Now therefore, swear to me by God that you will not deal falsely with me, with my offspring, or with my posterity; but that according to the kindness that I have done to you, you will do to me and to the land in which you have dwelt.”
24 And Abraham said, “I will swear.”
25 Then Abraham rebuked Abimelech because of a well of water which Abimelech’s servants had seized.
26 And Abimelech said, “I do not know who has done this thing; you did not tell me, nor had I heard of it until today.”
27 So Abraham took sheep and oxen and gave them to Abimelech, and the two of them made a covenant.
28 And Abraham set seven ewe lambs of the flock by themselves.
29 Then Abimelech asked Abraham, “What is the meaning of these seven ewe lambs which you have set by themselves?”
30 And he said, “You will take these seven ewe lambs from my hand, that they may be my witness that I have dug this well.”
31 Therefore he called that place Beersheba, because the two of them swore an oath there.
32 Thus they made a covenant at Beersheba. So Abimelech rose with Phichol, the commander of his army, and they returned to the land of the Philistines.
33 Then Abraham planted a tamarisk tree in Beersheba, and there called on the name of the Lord, the Everlasting God.
34 And Abraham stayed in the land of the Philistines many days.`,
  },
  22: {
    title: 'Abraham’s Faith Confirmed',
    text: `Abraham’s Faith Confirmed
1 Now it came to pass after these things that God tested Abraham, and said to him, “Abraham!” And he said, “Here I am.”
2 Then He said, “Take now your son, your only son Isaac, whom you love, and go to the land of Moriah, and offer him there as a burnt offering on one of the mountains of which I shall tell you.”
3 So Abraham rose early in the morning and saddled his donkey, and took two of his young men with him, and Isaac his son; and he split the wood for the burnt offering, and arose and went to the place of which God had told him.
4 Then on the third day Abraham lifted his eyes and saw the place afar off.
5 And Abraham said to his young men, “Stay here with the donkey; the lad and I will go yonder and worship, and we will come back to you.”
6 So Abraham took the wood of the burnt offering and laid it on Isaac his son; and he took the fire in his hand, and a knife, and the two of them went together.
7 But Isaac spoke to Abraham his father and said, “My father!” And he said, “Here I am, my son.” Then he said, “Look, the fire and the wood, but where is the lamb for a burnt offering?”
8 And Abraham said, “My son, God will provide for Himself the lamb for a burnt offering.” So the two of them went together.
9 Then they came to the place of which God had told him. And Abraham built an altar there and placed the wood in order; and he bound Isaac his son and laid him on the altar, upon the wood.
10 And Abraham stretched out his hand and took the knife to slay his son.
11 But the Angel of the Lord called to him from heaven and said, “Abraham, Abraham!” So he said, “Here I am.”
12 And He said, “Do not lay your hand on the lad, or do anything to him; for now I know that you fear God, since you have not withheld your son, your only son, from Me.”
13 Then Abraham lifted his eyes and looked, and there behind him was a ram caught in a thicket by its horns. So Abraham went and took the ram, and offered it up for a burnt offering instead of his son.
14 And Abraham called the name of the place, The-Lord-Will-Provide; as it is said to this day, “In the Mount of the Lord it shall be provided.”
15 Then the Angel of the Lord called to Abraham a second time out of heaven,
16 and said: “By Myself I have sworn, says the Lord, because you have done this thing, and have not withheld your son, your only son—
17 blessing I will bless you, and multiplying I will multiply your descendants as the stars of the heaven and as the sand which is on the seashore; and your descendants shall possess the gate of their enemies.
18 In your seed all the nations of the earth shall be blessed, because you have obeyed My voice.”
19 So Abraham returned to his young men, and they rose and went together to Beersheba; and Abraham dwelt at Beersheba.
20 Now it came to pass after these things that it was told Abraham, saying, “Indeed Milcah also has borne children to your brother Nahor:
21 Huz his firstborn, Buz his brother, Kemuel the father of Aram,
22 Chesed, Hazo, Pildash, Jidlaph, and Bethuel.”
23 And Bethuel begot Rebekah. These eight Milcah bore to Nahor, Abraham’s brother.
24 His concubine, whose name was Reumah, also bore Tebah, Gaham, Thahash, and Maachah.`,
  },
  23: {
    title: "Sarah's Death and Burial",
    text: `Sarah's Death and Burial
1 Sarah lived one hundred and twenty-seven years; these were the years of the life of Sarah.
2 So Sarah died in Kirjath Arba (that is, Hebron) in the land of Canaan, and Abraham came to mourn for Sarah and to weep for her.
3 Then Abraham stood up from before his dead, and spoke to the sons of Heth, saying,
4 “I am a foreigner and a visitor among you. Give me property for a burial place among you, that I may bury my dead out of my sight.”
5 And the sons of Heth answered Abraham, saying to him,
6 “Hear us, my lord: You are a mighty prince among us; bury your dead in the choicest of our burial places. None of us will withhold from you his burial place, that you may bury your dead.”
7 Then Abraham stood up and bowed himself to the people of the land, the sons of Heth.
8 And he spoke with them, saying, “If it is your wish that I bury my dead out of my sight, hear me, and meet with Ephron the son of Zohar for me,
9 that he may give me the cave of Machpelah which he has, which is at the end of his field. Let him give it to me at the full price, as property for a burial place among you.”
10 Now Ephron dwelt among the sons of Heth; and Ephron the Hittite answered Abraham in the presence of the sons of Heth, all who entered at the gate of his city, saying,
11 “No, my lord, hear me: I give you the field and the cave that is in it; I give it to you in the presence of the sons of my people. I give it to you. Bury your dead!”
12 Then Abraham bowed himself down before the people of the land;
13 and he spoke to Ephron in the hearing of the people of the land, saying, “If you will give it, please hear me. I will give you money for the field; take it from me and I will bury my dead there.”
14 And Ephron answered Abraham, saying to him,
15 “My lord, listen to me; the land is worth four hundred shekels of silver. What is that between you and me? So bury your dead.”
16 And Abraham listened to Ephron; and Abraham weighed out the silver for Ephron which he had named in the hearing of the sons of Heth, four hundred shekels of silver, currency of the merchants.
17 So the field of Ephron which was in Machpelah, which was before Mamre, the field and the cave which was in it, and all the trees that were in the field, which were within all the surrounding borders, were deeded
18 to Abraham as a possession in the presence of the sons of Heth, before all who went in at the gate of his city.
19 And after this, Abraham buried Sarah his wife in the cave of the field of Machpelah, before Mamre (that is, Hebron) in the land of Canaan.
20 So the field and the cave that is in it were deeded to Abraham by the sons of Heth as property for a burial place.`,
  },
};

const GENESIS_17_TO_23_MILESTONES: Record<number, GenesisMilestoneSpec[]> = {
  17: [
    { day: 1, startVerse: 1, endVerse: 8, title: 'Abram Becomes Abraham', subtitle: 'Father of many nations', objective: 'Walk to Beacon 1 to hear God’s everlasting covenant.' },
    { day: 2, startVerse: 9, endVerse: 14, title: 'Sign of Circumcision', subtitle: 'Token of the covenant', objective: 'Walk to Beacon 2 to learn the covenant sign.' },
    { day: 3, startVerse: 15, endVerse: 16, title: 'Sarai Becomes Sarah', subtitle: 'Mother of nations and kings', objective: 'Walk to Beacon 3 to hear God’s promise for Sarah.' },
    { day: 4, startVerse: 17, endVerse: 18, title: 'Abraham’s Wonder & Prayer', subtitle: '“Oh, that Ishmael might live”', objective: 'Walk to Beacon 4 to witness Abraham’s awe.' },
    { day: 5, startVerse: 19, endVerse: 22, title: 'Promise of Isaac & Ishmael', subtitle: 'Set time next year', objective: 'Walk to Beacon 5 to hear God’s sure decree.' },
    { day: 6, startVerse: 23, endVerse: 27, title: 'Obedient That Same Day', subtitle: 'Abraham and his household', objective: 'Walk to the summit beacon to complete Genesis 17.' },
  ],
  18: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'Three Visitors at Mamre', subtitle: 'By the terebinth trees', objective: 'Walk to Beacon 1 to greet the three visitors.' },
    { day: 2, startVerse: 6, endVerse: 8, title: 'Abraham’s Hospitality', subtitle: 'A feast under the tree', objective: 'Walk to Beacon 2 to join the meal at Mamre.' },
    { day: 3, startVerse: 9, endVerse: 15, title: '“Is Anything Too Hard?”', subtitle: 'Sarah laughs at the promise', objective: 'Walk to Beacon 3 outside Sarah’s tent.' },
    { day: 4, startVerse: 16, endVerse: 21, title: 'Outcry Against Sodom', subtitle: 'The Lord confides in Abraham', objective: 'Walk to Beacon 4 overlooking the valley.' },
    { day: 5, startVerse: 22, endVerse: 26, title: 'Pleading for Fifty Righteous', subtitle: '“Judge of all the earth”', objective: 'Walk to Beacon 5 to stand before the Lord.' },
    { day: 6, startVerse: 27, endVerse: 33, title: 'Interceding Down to Ten', subtitle: 'Mercy for the righteous', objective: 'Walk to the summit beacon to complete Genesis 18.' },
  ],
  19: [
    { day: 1, startVerse: 1, endVerse: 3, title: 'Two Angels Enter Sodom', subtitle: 'Lot welcomes them at the gate', objective: 'Walk to Beacon 1 at the gate of Sodom.' },
    { day: 2, startVerse: 4, endVerse: 11, title: 'Protected in the House', subtitle: 'The mob struck with blindness', objective: 'Walk to Beacon 2 as the angels rescue Lot.' },
    { day: 3, startVerse: 12, endVerse: 16, title: 'Urgent Warning at Dawn', subtitle: 'Led out by the Lord’s mercy', objective: 'Walk to Beacon 3 before morning breaks.' },
    { day: 4, startVerse: 17, endVerse: 23, title: 'Refuge in Little Zoar', subtitle: '“Escape for your life!”', objective: 'Walk to Beacon 4 on the road to Zoar.' },
    { day: 5, startVerse: 24, endVerse: 29, title: 'Brimstone & Pillar of Salt', subtitle: 'God remembered Abraham', objective: 'Walk to Beacon 5 overlooking the smoking plain.' },
    { day: 6, startVerse: 30, endVerse: 38, title: 'Lot in the Mountain Cave', subtitle: 'Moab and Ben-Ammi', objective: 'Walk to the summit beacon to complete Genesis 19.' },
  ],
  20: [
    { day: 1, startVerse: 1, endVerse: 2, title: 'Abraham Stays in Gerar', subtitle: 'Between Kadesh and Shur', objective: 'Walk to Beacon 1 as Abraham arrives in Gerar.' },
    { day: 2, startVerse: 3, endVerse: 7, title: 'God Warns Abimelech', subtitle: 'A dream in the night', objective: 'Walk to Beacon 2 to hear God’s warning.' },
    { day: 3, startVerse: 8, endVerse: 10, title: 'Abimelech Calls Abraham', subtitle: '“What have you done to us?”', objective: 'Walk to Beacon 3 in the king’s court.' },
    { day: 4, startVerse: 11, endVerse: 13, title: 'Abraham Explains His Fear', subtitle: 'Wandering from his father’s house', objective: 'Walk to Beacon 4 to hear Abraham’s reply.' },
    { day: 5, startVerse: 14, endVerse: 16, title: 'Sarah Restored with Gifts', subtitle: 'A thousand pieces of silver', objective: 'Walk to Beacon 5 as Sarah is vindicated.' },
    { day: 6, startVerse: 17, endVerse: 18, title: 'Abraham Prays for Healing', subtitle: 'God restores Abimelech’s house', objective: 'Walk to the summit beacon to complete Genesis 20.' },
  ],
  21: [
    { day: 1, startVerse: 1, endVerse: 7, title: 'The Birth of Isaac', subtitle: '“God has made me laugh”', objective: 'Walk to Beacon 1 to celebrate Isaac’s birth.' },
    { day: 2, startVerse: 8, endVerse: 13, title: 'Weaning Feast & Promise', subtitle: '“In Isaac your seed shall be called”', objective: 'Walk to Beacon 2 at the great feast.' },
    { day: 3, startVerse: 14, endVerse: 16, title: 'Hagar in the Wilderness', subtitle: 'Wandering toward Beersheba', objective: 'Walk to Beacon 3 beneath the desert shrub.' },
    { day: 4, startVerse: 17, endVerse: 21, title: 'God Opens Hagar’s Eyes', subtitle: 'A well of water in the desert', objective: 'Walk to Beacon 4 beside the hidden well.' },
    { day: 5, startVerse: 22, endVerse: 26, title: 'Dispute Over the Well', subtitle: 'Abimelech and Phichol arrive', objective: 'Walk to Beacon 5 to settle the well dispute.' },
    { day: 6, startVerse: 27, endVerse: 34, title: 'Covenant at Beersheba', subtitle: 'A tamarisk tree planted in worship', objective: 'Walk to the summit beacon to complete Genesis 21.' },
  ],
  22: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'Journey to Mount Moriah', subtitle: 'Three days to the mountain', objective: 'Walk to Beacon 1 as Abraham sets out in faith.' },
    { day: 2, startVerse: 6, endVerse: 8, title: '“God Will Provide”', subtitle: 'Father and son climb together', objective: 'Walk to Beacon 2 along the mountain ascent.' },
    { day: 3, startVerse: 9, endVerse: 10, title: 'The Altar on Moriah', subtitle: 'Unwavering obedience', objective: 'Walk to Beacon 3 at the stone altar.' },
    { day: 4, startVerse: 11, endVerse: 14, title: 'The Ram in the Thicket', subtitle: 'The-Lord-Will-Provide', objective: 'Walk to Beacon 4 to witness God’s rescue.' },
    { day: 5, startVerse: 15, endVerse: 19, title: 'Blessing Sworn by Oath', subtitle: 'Stars of heaven and seashore sand', objective: 'Walk to Beacon 5 to hear the confirmed promise.' },
    { day: 6, startVerse: 20, endVerse: 24, title: 'News of Nahor’s Family', subtitle: 'Rebekah is born to Bethuel', objective: 'Walk to the summit beacon to complete Genesis 22.' },
  ],
  23: [
    { day: 1, startVerse: 1, endVerse: 2, title: 'Sarah Dies in Hebron', subtitle: 'One hundred twenty-seven years', objective: 'Walk to Beacon 1 to honor Sarah’s memory.' },
    { day: 2, startVerse: 3, endVerse: 6, title: 'Before the Sons of Heth', subtitle: 'Seeking a burial place in Canaan', objective: 'Walk to Beacon 2 to meet the people of the land.' },
    { day: 3, startVerse: 7, endVerse: 9, title: 'Requesting Machpelah’s Cave', subtitle: 'At the full price', objective: 'Walk to Beacon 3 overlooking the field.' },
    { day: 4, startVerse: 10, endVerse: 13, title: 'Ephron’s Offer at the Gate', subtitle: 'Public negotiation in Hebron', objective: 'Walk to Beacon 4 at the city gate.' },
    { day: 5, startVerse: 14, endVerse: 16, title: 'Four Hundred Shekels', subtitle: 'Silver weighed before witnesses', objective: 'Walk to Beacon 5 to seal the purchase.' },
    { day: 6, startVerse: 17, endVerse: 20, title: 'Burial at Machpelah', subtitle: 'A lasting possession in Canaan', objective: 'Walk to the summit beacon to complete Genesis 23.' },
  ],
};

const PARSED_CACHE = new Map<number, ParsedGenesisChapter>();

function parseChapterVerses(chapter: number, rawText: string): ChapterVerseEntry[] {
  const verses: ChapterVerseEntry[] = [];
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  let pendingHeading: string | undefined;
  for (const line of lines) {
    const match = line.match(/^(\d{1,3})\s+(.+)$/);
    if (match) {
      const verseNum = Number(match[1]);
      verses.push({
        verse: verseNum,
        heading: pendingHeading,
        text: match[2].trim(),
        nkjvRef: `Genesis ${chapter}:${verseNum} (NKJV)`,
      });
      pendingHeading = undefined;
    } else {
      pendingHeading = line;
    }
  }
  return verses;
}

export function getGenesis17to23Chapter(chapter: number): ParsedGenesisChapter | null {
  if (chapter < 17 || chapter > 23) return null;
  const cached = PARSED_CACHE.get(chapter);
  if (cached) return cached;

  const raw = RAW_GENESIS_17_TO_23[chapter];
  if (!raw) return null;

  const parsed: ParsedGenesisChapter = {
    chapter,
    title: raw.title,
    rawText: raw.text,
    verses: parseChapterVerses(chapter, raw.text),
  };
  PARSED_CACHE.set(chapter, parsed);
  return parsed;
}

export function getGenesis17to23Milestones(chapter: number): GenesisMilestone[] | null {
  const specs = GENESIS_17_TO_23_MILESTONES[chapter];
  if (!specs) return null;
  const parsed = getGenesis17to23Chapter(chapter);
  if (!parsed) return null;

  return specs.map((spec) => {
    const slice = parsed.verses.filter(
      (v) => v.verse >= spec.startVerse && v.verse <= spec.endVerse
    );
    const text = slice.map((v) => `${v.verse}. ${v.text}`).join(' ');
    const nkjvRef =
      spec.startVerse === spec.endVerse
        ? `Genesis ${chapter}:${spec.startVerse} (NKJV)`
        : `Genesis ${chapter}:${spec.startVerse}–${spec.endVerse} (NKJV)`;

    return {
      day: spec.day,
      startVerse: spec.startVerse,
      endVerse: spec.endVerse,
      title: spec.title,
      subtitle: spec.subtitle,
      nkjvRef,
      objective: spec.objective,
      text,
    };
  });
}

export function hasGenesis17to23Chapter(bookId: string, chapter: number): boolean {
  return bookId === 'genesis' && chapter >= 17 && chapter <= 23;
}

export function releaseGenesis17to23Cache(): void {
  PARSED_CACHE.clear();
}
