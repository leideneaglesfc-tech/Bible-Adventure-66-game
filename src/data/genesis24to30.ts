// Dedicated lazy-loaded scripture data module for Genesis Chapters 24–30.
// Keeps the main 3D engine bundle lean for mobile browsers while providing
// exact verbatim user-supplied NKJV text and chronological beacon milestones.

import type {
  ChapterVerseEntry,
  GenesisMilestone,
  GenesisMilestoneSpec,
  ParsedGenesisChapter,
} from './genesis2to11';

const RAW_GENESIS_24_TO_30: Record<number, { title: string; text: string }> = {
  24: {
    title: 'A Bride for Isaac',
    text: `A Bride for Isaac
1 Now Abraham was old, well advanced in age; and the Lord had blessed Abraham in all things.
2 So Abraham said to the oldest servant of his house, who ruled over all that he had, “Please, put your hand under my thigh,
3 and I will make you swear by the Lord, the God of heaven and the God of the earth, that you will not take a wife for my son from the daughters of the Canaanites, among whom I dwell;
4 but you shall go to my country and to my family, and take a wife for my son Isaac.”
5 And the servant said to him, “Perhaps the woman will not be willing to follow me to this land. Must I take your son back to the land from which you came?”
6 But Abraham said to him, “Beware that you do not take my son back there.
7 The Lord God of heaven, who took me from my father’s house and from the land of my family, and who spoke to me and swore to me, saying, ‘To your descendants I give this land,’ He will send His angel before you, and you shall take a wife for my son from there.
8 And if the woman is not willing to follow you, then you will be released from this oath; only do not take my son back there.”
9 So the servant put his hand under the thigh of Abraham his master, and swore to him concerning this matter.
10 Then the servant took ten of his master’s camels and departed, for all his master’s goods were in his hand. And he arose and went to Mesopotamia, to the city of Nahor.
11 And he made his camels kneel down outside the city by a well of water at evening time, the time when women go out to draw water.
12 Then he said, “O Lord God of my master Abraham, please give me success this day, and show kindness to my master Abraham.
13 Behold, here I stand by the well of water, and the daughters of the men of the city are coming out to draw water.
14 Now let it be that the young woman to whom I say, ‘Please let down your pitcher that I may drink,’ and she says, ‘Drink, and I will also give your camels a drink’—let her be the one You have appointed for Your servant Isaac. And by this I will know that You have shown kindness to my master.”
15 And it happened, before he had finished speaking, that behold, Rebekah, who was born to Bethuel, son of Milcah, the wife of Nahor, Abraham’s brother, came out with her pitcher on her shoulder.
16 Now the young woman was very beautiful to behold, a virgin; no man had known her. And she went down to the well, filled her pitcher, and came up.
17 And the servant ran to meet her and said, “Please let me drink a little water from your pitcher.”
18 So she said, “Drink, my lord.” Then she quickly let her pitcher down to her hand, and gave him a drink.
19 And when she had finished giving him a drink, she said, “I will draw water for your camels also, until they have finished drinking.”
20 Then she quickly emptied her pitcher into the trough, ran back to the well to draw water, and drew for all his camels.
21 And the man, wondering at her, remained silent so as to know whether the Lord had made his journey prosperous or not.
22 So it was, when the camels had finished drinking, that the man took a golden nose ring weighing half a shekel, and two bracelets for her wrists weighing ten shekels of gold,
23 and said, “Whose daughter are you? Tell me, please, is there room in your father’s house for us to lodge?”
24 So she said to him, “I am the daughter of Bethuel, Milcah’s son, whom she bore to Nahor.”
25 Moreover she said to him, “We have both straw and feed enough, and room to lodge.”
26 Then the man bowed down his head and worshiped the Lord.
27 And he said, “Blessed be the Lord God of my master Abraham, who has not forsaken His mercy and His truth toward my master. As for me, being on the way, the Lord led me to the house of my master’s brethren.”
28 So the young woman ran and told her mother’s household these things.
29 Now Rebekah had a brother whose name was Laban, and Laban ran out to the man by the well.
30 So it came to pass, when he saw the nose ring, and the bracelets on his sister’s wrists, and when he heard the words of his sister Rebekah, saying, “Thus the man spoke to me,” that he went to the man. And there he stood by the camels at the well.
31 And he said, “Come in, O blessed of the Lord! Why do you stand outside? For I have prepared the house, and a place for the camels.”
32 Then the man came to the house. And he unloaded the camels, and provided straw and feed for the camels, and water to wash his feet and the feet of the men who were with him.
33 Food was set before him to eat, but he said, “I will not eat until I have told about my errand.” And he said, “Speak on.”
34 So he said, “I am Abraham’s servant.
35 The Lord has blessed my master greatly, and he has become great; and He has given him flocks and herds, silver and gold, male and female servants, and camels and donkeys.
36 And Sarah my master’s wife bore a son to my master when she was old; and to him he has given all that he has.
37 Now my master made me swear, saying, ‘You shall not take a wife for my son from the daughters of the Canaanites, in whose land I dwell;
38 but you shall go to my father’s house and to my family, and take a wife for my son.’
39 And I said to my master, ‘Perhaps the woman will not follow me.’
40 But he said to me, ‘The Lord, before whom I walk, will send His angel with you and prosper your way; and you shall take a wife for my son from my family and from my father’s house.
41 You will be clear from this oath when you arrive among my family; for if they will not give her to you, then you will be released from my oath.’
42 “And this day I came to the well and said, ‘O Lord God of my master Abraham, if You will now prosper the way in which I go,
43 behold, I stand by the well of water; and it shall come to pass that when the virgin comes out to draw water, and I say to her, “Please give me a little water from your pitcher to drink,”
44 and she says to me, “Drink, and I will draw for your camels also,”—let her be the woman whom the Lord has appointed for my master’s son.’
45 “But before I had finished speaking in my heart, there was Rebekah, coming out with her pitcher on her shoulder; and she went down to the well and drew water. And I said to her, ‘Please let me drink.’
46 And she made haste and let her pitcher down from her shoulder, and said, ‘Drink, and I will give your camels a drink also.’ So I drank, and she gave the camels a drink also.
47 Then I asked her, and said, ‘Whose daughter are you?’ And she said, ‘The daughter of Bethuel, Nahor’s son, whom Milcah bore to him.’ So I put the nose ring on her nose and the bracelets on her wrists.
48 And I bowed my head and worshiped the Lord, and blessed the Lord God of my master Abraham, who had led me in the way of truth to take the daughter of my master’s brother for his son.
49 Now if you will deal kindly and truly with my master, tell me. And if not, tell me, that I may turn to the right hand or to the left.”
50 Then Laban and Bethuel answered and said, “The thing comes from the Lord; we cannot speak to you either bad or good.
51 Here is Rebekah before you; take her and go, and let her be your master’s son’s wife, as the Lord has spoken.”
52 And it came to pass, when Abraham’s servant heard their words, that he worshiped the Lord, bowing himself to the earth.
53 Then the servant brought out jewelry of silver, jewelry of gold, and clothing, and gave them to Rebekah. He also gave precious things to her brother and to her mother.
54 And he and the men who were with him ate and drank and stayed all night. Then they arose in the morning, and he said, “Send me away to my master.”
55 But her brother and her mother said, “Let the young woman stay with us a few days, at least ten; after that she may go.”
56 And he said to them, “Do not hinder me, since the Lord has prospered my way; send me away so that I may go to my master.”
57 So they said, “We will call the young woman and ask her personally.”
58 Then they called Rebekah and said to her, “Will you go with this man?” And she said, “I will go.”
59 So they sent away Rebekah their sister and her nurse, and Abraham’s servant and his men.
60 And they blessed Rebekah and said to her: “Our sister, may you become The mother of thousands of ten thousands; And may your descendants possess The gates of those who hate them.”
61 Then Rebekah and her maids arose, and they rode on the camels and followed the man. So the servant took Rebekah and departed.
62 Now Isaac came from the way of Beer Lahai Roi, for he dwelt in the South.
63 And Isaac went out to meditate in the field in the evening; and he lifted his eyes and looked, and there, the camels were coming.
64 Then Rebekah lifted her eyes, and when she saw Isaac she dismounted from her camel;
65 for she had said to the servant, “Who is this man walking in the field to meet us?” The servant said, “It is my master.” So she took a veil and covered herself.
66 And the servant told Isaac all the things that he had done.
67 Then Isaac brought her into his mother Sarah’s tent; and he took Rebekah and she became his wife, and he loved her. So Isaac was comforted after his mother’s death.`,
  },
  25: {
    title: 'Abraham and Keturah',
    text: `Abraham and Keturah
1 Abraham again took a wife, and her name was Keturah.
2 And she bore him Zimran, Jokshan, Medan, Midian, Ishbak, and Shuah.
3 Jokshan begot Sheba and Dedan. And the sons of Dedan were Asshurim, Letushim, and Leummim.
4 And the sons of Midian were Ephah, Epher, Hanoch, Abidah, and Eldaah. All these were the children of Keturah.
5 And Abraham gave all that he had to Isaac.
6 But Abraham gave gifts to the sons of the concubines which Abraham had; and while he was still living he sent them eastward, away from Isaac his son, to the country of the east.
7 This is the sum of the years of Abraham’s life which he lived: one hundred and seventy-five years.
8 Then Abraham breathed his last and died in a good old age, an old man and full of years, and was gathered to his people.
9 And his sons Isaac and Ishmael buried him in the cave of Machpelah, which is before Mamre, in the field of Ephron the son of Zohar the Hittite,
10 the field which Abraham purchased from the sons of Heth. There Abraham was buried, and Sarah his wife.
11 And it came to pass, after the death of Abraham, that God blessed his son Isaac. And Isaac dwelt at Beer Lahai Roi.
12 Now this is the genealogy of Ishmael, Abraham’s son, whom Hagar the Egyptian, Sarah’s maidservant, bore to Abraham.
13 And these were the names of the sons of Ishmael, by their names, according to their generations: The firstborn of Ishmael, Nebajoth; then Kedar, Adbeel, Mibsam,
14 Mishma, Dumah, Massa,
15 Hadar, Tema, Jetur, Naphish, and Kedemah.
16 These were the sons of Ishmael and these were their names, by their towns and their settlements, twelve princes according to their nations.
17 These were the years of the life of Ishmael: one hundred and thirty-seven years; and he breathed his last and died, and was gathered to his people.
18 (They dwelt from Havilah as far as Shur, which is east of Egypt as you go toward Assyria.) He died in the presence of all his brethren.
19 This is the genealogy of Isaac, Abraham’s son. Abraham begot Isaac.
20 Isaac was forty years old when he took Rebekah as wife, the daughter of Bethuel the Syrian of Padan Aram, the sister of Laban the Syrian.
21 Now Isaac pleaded with the Lord for his wife, because she was barren; and the Lord granted his plea, and Rebekah his wife conceived.
22 But the children struggled together within her; and she said, “If all is well, why am I like this?” So she went to inquire of the Lord.
23 And the Lord said to her: “Two nations are in your womb, Two peoples shall be separated from your body; One people shall be stronger than the other, And the older shall serve the younger.”
24 So when her days were fulfilled for her to give birth, indeed there were twins in her womb.
25 And the first came out red. He was like a hairy garment all over; so they called his name Esau.
26 Afterward his brother came out, and his hand took hold of Esau’s heel; so his name was called Jacob. Isaac was sixty years old when she bore them.
27 So the boys grew. And Esau was a skillful hunter, a man of the field; but Jacob was a mild man, dwelling in tents.
28 And Isaac loved Esau because he ate of his game, but Rebekah loved Jacob.
29 Now Jacob cooked a stew; and Esau came in from the field, and he was weary.
30 And Esau said to Jacob, “Please feed me with that same red stew, for I am weary.” Therefore his name was called Edom.
31 But Jacob said, “Sell me your birthright as of this day.”
32 And Esau said, “Look, I am about to die; so what is this birthright to me?”
33 Then Jacob said, “Swear to me as of this day.” So he swore to him, and sold his birthright to Jacob.
34 And Jacob gave Esau bread and stew of lentils; then he ate and drank, arose, and went his way. Thus Esau despised his birthright.`,
  },
  26: {
    title: 'Isaac and Abimelech',
    text: `Isaac and Abimelech
1 There was a famine in the land, besides the first famine that was in the days of Abraham. And Isaac went to Abimelech king of the Philistines, in Gerar.
2 Then the Lord appeared to him and said: “Do not go down to Egypt; live in the land of which I shall tell you.
3 Dwell in this land, and I will be with you and bless you; for to you and your descendants I give all these lands, and I will perform the oath which I swore to Abraham your father.
4 And I will make your descendants multiply as the stars of heaven; I will give to your descendants all these lands; and in your seed all the nations of the earth shall be blessed;
5 because Abraham obeyed My voice and kept My charge, My commandments, My statutes, and My laws.”
6 So Isaac dwelt in Gerar.
7 And the men of the place asked about his wife. And he said, “She is my sister”; for he was afraid to say, “She is my wife,” because he thought, “lest the men of the place kill me for Rebekah, because she is beautiful to behold.”
8 Now it came to pass, when he had been there a long time, that Abimelech king of the Philistines looked through a window, and saw, and there was Isaac, showing endearment to Rebekah his wife.
9 Then Abimelech called Isaac and said, “Quite obviously she is your wife; so how could you say, ‘She is my sister’?” Isaac said to him, “Because I said, ‘Lest I die on account of her.’ ”
10 And Abimelech said, “What is this you have done to us? One of the people might soon have lain with your wife, and you would have brought guilt on us.”
11 So Abimelech charged all his people, saying, “He who touches this man or his wife shall surely be put to death.”
12 Then Isaac sowed in that land, and reaped in the same year a hundredfold; and the Lord blessed him.
13 The man began to prosper, and continued prospering until he became very prosperous;
14 for he had possessions of flocks and possessions of herds and a great number of servants. So the Philistines envied him.
15 Now the Philistines had stopped up all the wells which his father’s servants had dug in the days of Abraham his father, and they had filled them with earth.
16 And Abimelech said to Isaac, “Go away from us, for you are much mightier than we.”
17 Then Isaac departed from there and pitched his tent in the Valley of Gerar, and dwelt there.
18 And Isaac dug again the wells of water which they had dug in the days of Abraham his father, for the Philistines had stopped them up after the death of Abraham. He called them by the names which his father had called them.
19 Also Isaac’s servants dug in the valley, and found a well of running water there.
20 But the herdsmen of Gerar quarreled with Isaac’s herdsmen, saying, “The water is ours.” So he called the name of the well Esek, because they quarreled with him.
21 Then they dug another well, and they quarreled over that one also. So he called its name Sitnah.
22 And he moved from there and dug another well, and they did not quarrel over it. So he called its name Rehoboth, because he said, “For now the Lord has made room for us, and we shall be fruitful in the land.”
23 Then he went up from there to Beersheba.
24 And the Lord appeared to him the same night and said, “I am the God of your father Abraham; do not fear, for I am with you. I will bless you and multiply your descendants for My servant Abraham’s sake.”
25 So he built an altar there and called on the name of the Lord, and he pitched his tent there; and there Isaac’s servants dug a well.
26 Then Abimelech came to him from Gerar with Ahuzzath, one of his friends, and Phichol the commander of his army.
27 And Isaac said to them, “Why have you come to me, since you hate me and have sent me away from you?”
28 But they said, “We have certainly seen that the Lord is with you. So we said, ‘Let there now be an oath between us, between you and us; and let us make a covenant with you,
29 that you will do us no harm, since we have not touched you, and since we have done nothing to you but good and have sent you away in peace. You are now the blessed of the Lord.’ ”
30 So he made them a feast, and they ate and drank.
31 Then they arose early in the morning and swore an oath with one another; and Isaac sent them away, and they departed from him in peace.
32 It came to pass the same day that Isaac’s servants came and told him about the well which they had dug, and said to him, “We have found water.”
33 So he called it Shebah. Therefore the name of the city is Beersheba to this day.
34 When Esau was forty years old, he took as wives Judith the daughter of Beeri the Hittite, and Basemath the daughter of Elon the Hittite.
35 And they were a grief of mind to Isaac and Rebekah.`,
  },
  27: {
    title: 'Isaac Blesses Jacob',
    text: `Isaac Blesses Jacob
1 Now it came to pass, when Isaac was old and his eyes were so dim that he could not see, that he called Esau his older son and said to him, “My son.” And he answered him, “Here I am.”
2 Then he said, “Behold now, I am old. I do not know the day of my death.
3 Now therefore, please take your weapons, your quiver and your bow, and go out to the field and hunt game for me.
4 And make me savory food, such as I love, and bring it to me that I may eat, that my soul may bless you before I die.”
5 Now Rebekah was listening when Isaac spoke to Esau his son. And Esau went to the field to hunt game and to bring it.
6 So Rebekah spoke to Jacob her son, saying, “Indeed I heard your father speak to Esau your brother, saying,
7 ‘Bring me game and make savory food for me, that I may eat it and bless you in the presence of the Lord before my death.’
8 Now therefore, my son, obey my voice according to what I command you.
9 Go now to the flock and bring me from there two choice kids of the goats, and I will make savory food from them for your father, such as he loves.
10 Then you shall take it to your father, that he may eat it, and that he may bless you before his death.”
11 And Jacob said to Rebekah his mother, “Look, Esau my brother is a hairy man, and I am a smooth-skinned man.
12 Perhaps my father will feel me, and I shall seem to be a deceiver to him; and I shall bring a curse on myself and not a blessing.”
13 But his mother said to him, “Let your curse be on me, my son; only obey my voice, and go, get them for me.”
14 And he went and got them and brought them to his mother, and his mother made savory food, such as his father loved.
15 Then Rebekah took the choice clothes of her elder son Esau, which were with her in the house, and put them on Jacob her younger son.
16 And she put the skins of the kids of the goats on his hands and on the smooth part of his neck.
17 Then she gave the savory food and the bread, which she had prepared, into the hand of her son Jacob.
18 So he went to his father and said, “My father.” And he said, “Here I am. Who are you, my son?”
19 Jacob said to his father, “I am Esau your firstborn; I have done just as you told me; please arise, sit and eat of my game, that your soul may bless me.”
20 But Isaac said to his son, “How is it that you have found it so quickly, my son?” And he said, “Because the Lord your God brought it to me.”
21 Isaac said to Jacob, “Please come near, that I may feel you, my son, whether you are really my son Esau or not.”
22 So Jacob went near to Isaac his father, and he felt him and said, “The voice is Jacob’s voice, but the hands are the hands of Esau.”
23 And he did not recognize him, because his hands were hairy like his brother Esau’s hands; so he blessed him.
24 Then he said, “Are you really my son Esau?” He said, “I am.”
25 He said, “Bring it near to me, and I will eat of my son’s game, so that my soul may bless you.” So he brought it near to him, and he ate; and he brought him wine, and he drank.
26 Then his father Isaac said to him, “Come near now and kiss me, my son.”
27 And he came near and kissed him; and he smelled the smell of his clothing, and blessed him and said: “Surely, the smell of my son Is like the smell of a field Which the Lord has blessed.
28 Therefore may God give you Of the dew of heaven, Of the fatness of the earth, And plenty of grain and wine.
29 Let peoples serve you, And nations bow down to you. Be master over your brethren, And let your mother’s sons bow down to you. Cursed be everyone who curses you, And blessed be those who bless you!”
30 Now it happened, as soon as Isaac had finished blessing Jacob, and Jacob had scarcely gone out from the presence of Isaac his father, that Esau his brother came in from his hunting.
31 He also had made savory food, and brought it to his father, and said to his father, “Let my father arise and eat of his son’s game, that your soul may bless me.”
32 And his father Isaac said to him, “Who are you?” So he said, “I am your son, your firstborn, Esau.”
33 Then Isaac trembled exceedingly, and said, “Who? Where is the one who hunted game and brought it to me? I ate all of it before you came, and I have blessed him—and indeed he shall be blessed.”
34 When Esau heard the words of his father, he cried with an exceedingly great and bitter cry, and said to his father, “Bless me—me also, O my father!”
35 But he said, “Your brother came with deceit and has taken away your blessing.”
36 And Esau said, “Is he not rightly named Jacob? For he has supplanted me these two times. He took away my birthright, and now look, he has taken away my blessing!” And he said, “Have you not reserved a blessing for me?”
37 Then Isaac answered and said to Esau, “Indeed I have made him your master, and all his brethren I have given to him as servants; with grain and wine I have sustained him. What shall I do now for you, my son?”
38 And Esau said to his father, “Have you only one blessing, my father? Bless me—me also, O my father!” And Esau lifted up his voice and wept.
39 Then Isaac his father answered and said to him: “Behold, your dwelling shall be of the fatness of the earth, And of the dew of heaven from above.
40 By your sword you shall live, And you shall serve your brother; And it shall come to pass, when you become restless, That you shall break his yoke from your neck.”
41 So Esau hated Jacob because of the blessing with which his father blessed him, and Esau said in his heart, “The days of mourning for my father are at hand; then I will kill my brother Jacob.”
42 And the words of Esau her older son were told to Rebekah. So she sent and called Jacob her younger son, and said to him, “Surely your brother Esau comforts himself concerning you by intending to kill you.
43 Now therefore, my son, obey my voice: arise, flee to my brother Laban in Haran.
44 And stay with him a few days, until your brother’s fury turns away,
45 until your brother’s anger turns away from you, and he forgets what you have done to him; then I will send and bring you from there. Why should I be bereaved also of you both in one day?”
46 And Rebekah said to Isaac, “I am weary of my life because of the daughters of Heth; if Jacob takes a wife of the daughters of Heth, like these who are the daughters of the land, what good will my life be to me?”`,
  },
  28: {
    title: 'Jacob’s Vow at Bethel',
    text: `Jacob’s Vow at Bethel
1 Then Isaac called Jacob and blessed him, and charged him, and said to him: “You shall not take a wife from the daughters of Canaan.
2 Arise, go to Padan Aram, to the house of Bethuel your mother’s father; and take yourself a wife from there of the daughters of Laban your mother’s brother.
3 “May God Almighty bless you, And make you fruitful and multiply you, That you may be an assembly of peoples;
4 And give you the blessing of Abraham, To you and your descendants with you, That you may inherit the land In which you are a stranger, Which God gave to Abraham.”
5 So Isaac sent Jacob away, and he went to Padan Aram, to Laban the son of Bethuel the Syrian, the brother of Rebekah, the mother of Jacob and Esau.
6 Esau saw that Isaac had blessed Jacob and sent him away to Padan Aram to take himself a wife from there, and that as he blessed him he gave him a charge, saying, “You shall not take a wife from the daughters of Canaan,”
7 and that Jacob had obeyed his father and his mother and had gone to Padan Aram.
8 Also Esau saw that the daughters of Canaan did not please his father Isaac.
9 So Esau went to Ishmael and took Mahalath the daughter of Ishmael, Abraham’s son, the sister of Nebajoth, to be his wife in addition to the wives he had.
10 Now Jacob went out from Beersheba and went toward Haran.
11 So he came to a certain place and stayed there all night, because the sun had set. And he took one of the stones of that place and put it at his head, and he lay down in that place to sleep.
12 Then he dreamed, and behold, a ladder was set up on the earth, and its top reached to heaven; and there the angels of God were ascending and descending on it.
13 And behold, the Lord stood above it and said: “I am the Lord God of Abraham your father and the God of Isaac; the land on which you lie I will give to you and your descendants.
14 Also your descendants shall be as the dust of the earth; you shall spread abroad to the west and the east, to the north and the south; and in you and in your seed all the families of the earth shall be blessed.
15 Behold, I am with you and will keep you wherever you go, and will bring you back to this land; for I will not leave you until I have done what I have spoken to you.”
16 Then Jacob awoke from his sleep and said, “Surely the Lord is in this place, and I did not know it.”
17 And he was afraid and said, “How awesome is this place! This is none other than the house of God, and this is the gate of heaven!”
18 Then Jacob rose early in the morning, and took the stone that he had put at his head, set it up as a pillar, and poured oil on top of it.
19 And he called the name of that place Bethel; but the name of that city had been Luz previously.
20 Then Jacob made a vow, saying, “If God will be with me, and keep me in this way that I am going, and give me bread to eat and clothing to put on,
21 so that I come back to my father’s house in peace, then the Lord shall be my God.
22 And this stone which I have set as a pillar shall be God’s house, and of all that You give me I will surely give a tenth to You.”`,
  },
  29: {
    title: 'Jacob Meets Rachel',
    text: `Jacob Meets Rachel
1 So Jacob went on his journey and came to the land of the people of the East.
2 And he looked, and saw a well in the field; and behold, there were three flocks of sheep lying by it; for out of that well they watered the flocks. A large stone was on the well’s mouth.
3 Now all the flocks would be gathered there; and they would roll the stone from the well’s mouth, water the sheep, and put the stone back in its place on the well’s mouth.
4 And Jacob said to them, “My brethren, where are you from?” And they said, “We are from Haran.”
5 Then he said to them, “Do you know Laban the son of Nahor?” And they said, “We know him.”
6 So he said to them, “Is he well?” And they said, “He is well. And look, his daughter Rachel is coming with the sheep.”
7 Then he said, “Look, it is still high day; it is not time for the cattle to be gathered together. Water the sheep, and go and feed them.”
8 But they said, “We cannot until all the flocks are gathered together, and they have rolled the stone from the well’s mouth; then we water the sheep.”
9 Now while he was still speaking with them, Rachel came with her father’s sheep, for she was a shepherdess.
10 And it came to pass, when Jacob saw Rachel the daughter of Laban his mother’s brother, and the sheep of Laban his mother’s brother, that Jacob went near and rolled the stone from the well’s mouth, and watered the flock of Laban his mother’s brother.
11 Then Jacob kissed Rachel, and lifted up his voice and wept.
12 And Jacob told Rachel that he was her father’s relative and that he was Rebekah’s son. So she ran and told her father.
13 Then it came to pass, when Laban heard the report about Jacob his sister’s son, that he ran to meet him, and embraced him and kissed him, and brought him to his house. So he told Laban all these things.
14 And Laban said to him, “Surely you are my bone and my flesh.” And he stayed with him for a month.
15 Then Laban said to Jacob, “Because you are my relative, should you therefore serve me for nothing? Tell me, what should your wages be?”
16 Now Laban had two daughters: the name of the elder was Leah, and the name of the younger was Rachel.
17 Leah’s eyes were delicate, but Rachel was beautiful of form and appearance.
18 Now Jacob loved Rachel; so he said, “I will serve you seven years for Rachel your younger daughter.”
19 And Laban said, “It is better that I give her to you than that I should give her to another man. Stay with me.”
20 So Jacob served seven years for Rachel, and they seemed only a few days to him because of the love he had for her.
21 Then Jacob said to Laban, “Give me my wife, for my days are fulfilled, that I may go in to her.”
22 And Laban gathered together all the men of the place and made a feast.
23 Now it came to pass in the evening, that he took Leah his daughter and brought her to Jacob; and he went in to her.
24 And Laban gave his maid Zilpah to his daughter Leah as a maid.
25 So it came to pass in the morning, that behold, it was Leah. And he said to Laban, “What is this you have done to me? Was it not for Rachel that I served you? Why then have you deceived me?”
26 And Laban said, “It must not be done so in our country, to give the younger before the firstborn.
27 Fulfill her week, and we will give you this one also for the service which you will serve with me still another seven years.”
28 Then Jacob did so and fulfilled her week. So he gave him his daughter Rachel as wife also.
29 And Laban gave his maid Bilhah to his daughter Rachel as a maid.
30 Then Jacob also went in to Rachel, and he also loved Rachel more than Leah. And he served with Laban still another seven years.
31 When the Lord saw that Leah was unloved, He opened her womb; but Rachel was barren.
32 So Leah conceived and bore a son, and she called his name Reuben; for she said, “The Lord has surely looked on my affliction. Now therefore, my husband will love me.”
33 Then she conceived again and bore a son, and said, “Because the Lord has heard that I am unloved, He has therefore given me this son also.” And she called his name Simeon.
34 She conceived again and bore a son, and said, “Now this time my husband will become attached to me, because I have borne him three sons.” Therefore his name was called Levi.
35 And she conceived again and bore a son, and said, “Now I will praise the Lord.” Therefore she called his name Judah. Then she stopped bearing.`,
  },
  30: {
    title: 'Jacob’s Children and Flocks',
    text: `Jacob’s Children and Flocks
1 Now when Rachel saw that she bore Jacob no children, Rachel envied her sister, and said to Jacob, “Give me children, or else I die!”
2 And Jacob’s anger was aroused against Rachel, and he said, “Am I in the place of God, who has withheld from you the fruit of the womb?”
3 So she said, “Here is my maid Bilhah; go in to her, and she will bear a child on my knees, that I also may have children by her.”
4 Then she gave him Bilhah her maid as wife, and Jacob went in to her.
5 And Bilhah conceived and bore Jacob a son.
6 Then Rachel said, “God has judged my case; and He has also heard my voice and given me a son.” Therefore she called his name Dan.
7 And Rachel’s maid Bilhah conceived again and bore Jacob a second son.
8 Then Rachel said, “With great wrestlings I have wrestled with my sister, and indeed I have prevailed.” So she called his name Naphtali.
9 When Leah saw that she had stopped bearing, she took Zilpah her maid and gave her to Jacob as wife.
10 And Leah’s maid Zilpah bore Jacob a son.
11 Then Leah said, “A troop comes!” So she called his name Gad.
12 And Leah’s maid Zilpah bore Jacob a second son.
13 Then Leah said, “I am happy, for the daughters will call me blessed.” So she called his name Asher.
14 Now Reuben went in the days of wheat harvest and found mandrakes in the field, and brought them to his mother Leah. Then Rachel said to Leah, “Please give me some of your son’s mandrakes.”
15 But she said to her, “Is it a small matter that you have taken away my husband? Would you take away my son’s mandrakes also?” And Rachel said, “Therefore he will lie with you tonight for your son’s mandrakes.”
16 When Jacob came out of the field in the evening, Leah went out to meet him and said, “You must come in to me, for I have surely hired you with my son’s mandrakes.” And he lay with her that night.
17 And God listened to Leah, and she conceived and bore Jacob a fifth son.
18 Leah said, “God has given me my wages, because I have given my maid to my husband.” So she called his name Issachar.
19 Then Leah conceived again and bore Jacob a sixth son.
20 And Leah said, “God has endowed me with a good endowment; now my husband will dwell with me, because I have borne him six sons.” So she called his name Zebulun.
21 Afterward she bore a daughter, and called her name Dinah.
22 Then God remembered Rachel, and God listened to her and opened her womb.
23 And she conceived and bore a son, and said, “God has taken away my reproach.”
24 So she called his name Joseph, and said, “The Lord shall add to me another son.”
25 And it came to pass, when Rachel had borne Joseph, that Jacob said to Laban, “Send me away, that I may go to my own place and to my country.
26 Give me my wives and my children for whom I have served you, and let me go; for you know my service which I have done for you.”
27 And Laban said to him, “Please stay, if I have found favor in your eyes, for I have learned by experience that the Lord has blessed me for your sake.”
28 Then he said, “Name me your wages, and I will give it.”
29 So Jacob said to him, “You know how I have served you and how your livestock has been with me.
30 For what you had before I came was little, and it has increased to a great amount; the Lord has blessed you since my coming. And now, when shall I also provide for my own house?”
31 So he said, “What shall I give you?” And Jacob said, “You shall not give me anything. If you will do this thing for me, I will again feed and keep your flocks:
32 Let me pass through all your flock today, removing from there all the speckled and spotted sheep, and all the brown ones among the lambs, and the spotted and speckled among the goats; and these shall be my wages.
33 So my righteousness will answer for me in time to come, when the subject of my wages comes before you: every one that is not speckled and spotted among the goats, and brown among the lambs, will be considered stolen, if it is with me.”
34 And Laban said, “Oh, that it were according to your word!”
35 So he removed that day the male goats that were speckled and spotted, all the female goats that were speckled and spotted, every one that had some white in it, and all the brown ones among the lambs, and gave them into the hand of his sons.
36 Then he put three days’ journey between himself and Jacob, and Jacob fed the rest of Laban’s flocks.
37 Now Jacob took for himself rods of green poplar and of the almond and chestnut trees, peeled white strips in them, and exposed the white which was in the rods.
38 And the rods which he had peeled, he set before the flocks in the gutters, in the watering troughs where the flocks came to drink, so that they should conceive when they came to drink.
39 So the flocks conceived before the rods, and the flocks brought forth streaked, speckled, and spotted.
40 Then Jacob separated the lambs, and made the flocks face toward the streaked and all the brown in the flock of Laban; but he put his own flocks by themselves and did not put them with Laban’s flock.
41 And it came to pass, whenever the stronger livestock conceived, that Jacob placed the rods before the eyes of the livestock in the gutters, that they might conceive among the rods.
42 But when the flocks were feeble, he did not put them in; so the feebler were Laban’s and the stronger Jacob’s.
43 Thus the man became exceedingly prosperous, and had large flocks, female and male servants, and camels and donkeys.`,
  },
};

const GENESIS_24_TO_30_MILESTONES: Record<number, GenesisMilestoneSpec[]> = {
  24: [
    { day: 1, startVerse: 1, endVerse: 9, title: 'The Servant’s Oath', subtitle: 'Seeking a bride for Isaac', objective: 'Walk to Beacon 1 to hear Abraham’s charge.' },
    { day: 2, startVerse: 10, endVerse: 14, title: 'Prayer at the Well', subtitle: 'Evening in the city of Nahor', objective: 'Walk to Beacon 2 beside the camels and well.' },
    { day: 3, startVerse: 15, endVerse: 28, title: 'Rebekah Waters the Camels', subtitle: 'Answered prayer before it ended', objective: 'Walk to Beacon 3 to greet Rebekah at the trough.' },
    { day: 4, startVerse: 29, endVerse: 49, title: 'The Errand Retold', subtitle: 'In Laban and Bethuel’s house', objective: 'Walk to Beacon 4 to hear the servant’s testimony.' },
    { day: 5, startVerse: 50, endVerse: 61, title: '“I Will Go”', subtitle: 'Blessed on her journey', objective: 'Walk to Beacon 5 as Rebekah sets out.' },
    { day: 6, startVerse: 62, endVerse: 67, title: 'Isaac Meets Rebekah', subtitle: 'Comfort after Sarah’s death', objective: 'Walk to the summit beacon to complete Genesis 24.' },
  ],
  25: [
    { day: 1, startVerse: 1, endVerse: 6, title: 'Abraham and Keturah', subtitle: 'Gifts sent eastward', objective: 'Walk to Beacon 1 to learn of Abraham’s household.' },
    { day: 2, startVerse: 7, endVerse: 11, title: 'Abraham’s Death and Burial', subtitle: 'Laid in Machpelah’s cave', objective: 'Walk to Beacon 2 in honor of Abraham.' },
    { day: 3, startVerse: 12, endVerse: 18, title: 'The Family of Ishmael', subtitle: 'Twelve princes fulfilled', objective: 'Walk to Beacon 3 to trace Ishmael’s generations.' },
    { day: 4, startVerse: 19, endVerse: 23, title: 'Isaac Prays for Rebekah', subtitle: '“Two nations are in your womb”', objective: 'Walk to Beacon 4 to hear the Lord’s reply.' },
    { day: 5, startVerse: 24, endVerse: 28, title: 'Birth of Esau and Jacob', subtitle: 'Hunter and tent-dweller', objective: 'Walk to Beacon 5 to meet the twin sons.' },
    { day: 6, startVerse: 29, endVerse: 34, title: 'Esau Sells His Birthright', subtitle: 'Bread and lentil stew', objective: 'Walk to the summit beacon to complete Genesis 25.' },
  ],
  26: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'Promise Renewed in Famine', subtitle: '“Do not go down to Egypt”', objective: 'Walk to Beacon 1 to hear God’s oath to Isaac.' },
    { day: 2, startVerse: 6, endVerse: 11, title: 'Isaac and Abimelech', subtitle: 'Protected in Gerar', objective: 'Walk to Beacon 2 at the king’s palace.' },
    { day: 3, startVerse: 12, endVerse: 16, title: 'Hundredfold Harvest', subtitle: 'Prospering in the land', objective: 'Walk to Beacon 3 overlooking Isaac’s fields.' },
    { day: 4, startVerse: 17, endVerse: 22, title: 'Esek, Sitnah, and Rehoboth', subtitle: 'Wells reopened in peace', objective: 'Walk to Beacon 4 beside the running well.' },
    { day: 5, startVerse: 23, endVerse: 25, title: 'Altar at Beersheba', subtitle: '“Do not fear, for I am with you”', objective: 'Walk to Beacon 5 to stand at Isaac’s altar.' },
    { day: 6, startVerse: 26, endVerse: 35, title: 'Oath of Peace at Shebah', subtitle: 'Covenant with Abimelech', objective: 'Walk to the summit beacon to complete Genesis 26.' },
  ],
  27: [
    { day: 1, startVerse: 1, endVerse: 4, title: 'Isaac Sends Esau Hunting', subtitle: 'Savory food before blessing', objective: 'Walk to Beacon 1 inside Isaac’s tent.' },
    { day: 2, startVerse: 5, endVerse: 17, title: 'Rebekah’s Plan for Jacob', subtitle: 'Esau’s garments and kids of goats', objective: 'Walk to Beacon 2 to follow Rebekah’s plan.' },
    { day: 3, startVerse: 18, endVerse: 29, title: 'Jacob Receives the Blessing', subtitle: 'Dew of heaven and plenty', objective: 'Walk to Beacon 3 to hear the blessing spoken.' },
    { day: 4, startVerse: 30, endVerse: 33, title: 'Esau Returns from the Field', subtitle: 'Isaac trembles exceedingly', objective: 'Walk to Beacon 4 as Esau arrives.' },
    { day: 5, startVerse: 34, endVerse: 40, title: 'Esau’s Bitter Cry', subtitle: '“Bless me—me also!”', objective: 'Walk to Beacon 5 to hear Esau’s plea.' },
    { day: 6, startVerse: 41, endVerse: 46, title: 'Jacob Flees to Haran', subtitle: 'Sent to Laban’s house', objective: 'Walk to the summit beacon to complete Genesis 27.' },
  ],
  28: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'Sent to Padan Aram', subtitle: 'The blessing of Abraham', objective: 'Walk to Beacon 1 as Isaac sends Jacob forth.' },
    { day: 2, startVerse: 6, endVerse: 9, title: 'Esau Marries Mahalath', subtitle: 'Daughter of Ishmael', objective: 'Walk to Beacon 2 to see Esau’s response.' },
    { day: 3, startVerse: 10, endVerse: 12, title: 'Dream of the Ladder', subtitle: 'Angels ascending and descending', objective: 'Walk to Beacon 3 beneath the night sky.' },
    { day: 4, startVerse: 13, endVerse: 15, title: 'Promise of the Lord', subtitle: '“I will not leave you”', objective: 'Walk to Beacon 4 to hear God’s covenant.' },
    { day: 5, startVerse: 16, endVerse: 19, title: '“The Gate of Heaven”', subtitle: 'A pillar named Bethel', objective: 'Walk to Beacon 5 beside the anointed stone.' },
    { day: 6, startVerse: 20, endVerse: 22, title: 'Jacob’s Vow at Bethel', subtitle: 'A tenth given to the Lord', objective: 'Walk to the summit beacon to complete Genesis 28.' },
  ],
  29: [
    { day: 1, startVerse: 1, endVerse: 8, title: 'The Well of Haran', subtitle: 'Flocks gathered by the stone', objective: 'Walk to Beacon 1 at the eastern well.' },
    { day: 2, startVerse: 9, endVerse: 14, title: 'Meeting Rachel and Laban', subtitle: 'Rolling away the large stone', objective: 'Walk to Beacon 2 as Jacob greets Rachel.' },
    { day: 3, startVerse: 15, endVerse: 20, title: 'Seven Years for Rachel', subtitle: 'Seeming only a few days', objective: 'Walk to Beacon 3 in Laban’s household.' },
    { day: 4, startVerse: 21, endVerse: 24, title: 'Laban’s Feast & Deception', subtitle: 'Leah brought in the evening', objective: 'Walk to Beacon 4 at the wedding feast.' },
    { day: 5, startVerse: 25, endVerse: 30, title: 'Seven More Years', subtitle: 'Jacob also marries Rachel', objective: 'Walk to Beacon 5 to hear Laban’s bargain.' },
    { day: 6, startVerse: 31, endVerse: 35, title: 'Reuben, Simeon, Levi & Judah', subtitle: '“Now I will praise the Lord”', objective: 'Walk to the summit beacon to complete Genesis 29.' },
  ],
  30: [
    { day: 1, startVerse: 1, endVerse: 8, title: 'Dan and Naphtali', subtitle: 'Rachel and Bilhah’s sons', objective: 'Walk to Beacon 1 in Jacob’s growing household.' },
    { day: 2, startVerse: 9, endVerse: 13, title: 'Gad and Asher', subtitle: 'Leah and Zilpah’s sons', objective: 'Walk to Beacon 2 to greet Gad and Asher.' },
    { day: 3, startVerse: 14, endVerse: 21, title: 'Issachar, Zebulun & Dinah', subtitle: 'Mandrakes from the wheat field', objective: 'Walk to Beacon 3 during the wheat harvest.' },
    { day: 4, startVerse: 22, endVerse: 24, title: 'Rachel Bears Joseph', subtitle: '“God has taken away my reproach”', objective: 'Walk to Beacon 4 to celebrate Joseph’s birth.' },
    { day: 5, startVerse: 25, endVerse: 36, title: 'Agreement Over the Flocks', subtitle: 'Speckled and spotted wages', objective: 'Walk to Beacon 5 by the flocks of Laban.' },
    { day: 6, startVerse: 37, endVerse: 43, title: 'Jacob Prospers Exceedingly', subtitle: 'Strong flocks at the troughs', objective: 'Walk to the summit beacon to complete Genesis 30.' },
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

export function getGenesis24to30Chapter(chapter: number): ParsedGenesisChapter | null {
  if (chapter < 24 || chapter > 30) return null;
  const cached = PARSED_CACHE.get(chapter);
  if (cached) return cached;

  const raw = RAW_GENESIS_24_TO_30[chapter];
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

export function getGenesis24to30Milestones(chapter: number): GenesisMilestone[] | null {
  const specs = GENESIS_24_TO_30_MILESTONES[chapter];
  if (!specs) return null;
  const parsed = getGenesis24to30Chapter(chapter);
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

export function hasGenesis24to30Chapter(bookId: string, chapter: number): boolean {
  return bookId === 'genesis' && chapter >= 24 && chapter <= 30;
}

export function releaseGenesis24to30Cache(): void {
  PARSED_CACHE.clear();
}
