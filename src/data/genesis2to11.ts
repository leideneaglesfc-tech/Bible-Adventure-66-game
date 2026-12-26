// Dedicated lazy-loaded scripture data module for Genesis Chapters 2–11.
// Keeps the main 3D engine bundle lean for mobile browsers while providing
// chronological verse-by-verse entries for pooled 3D beacon progression.

export interface ChapterVerseEntry {
  verse: number;
  heading?: string;
  text: string;
  nkjvRef: string;
}

export interface ParsedGenesisChapter {
  chapter: number;
  title: string;
  rawText: string;
  verses: ChapterVerseEntry[];
}

const RAW_GENESIS_2_TO_11: Record<number, { title: string; text: string }> = {
  2: {
    title: 'Life in God’s Garden',
    text: `1Thus the heavens and the earth, and all the host of them, were finished. 2And on the seventh day God ended His work which He had done, and He rested on the seventh day from all His work which He had done. 3Then God blessed the seventh day and sanctified it, because in it He rested from all His work which God had created and made.
4This is the history of the heavens and the earth when they were created, in the day that the Lord God made the earth and the heavens, 5before any plant of the field was in the earth and before any herb of the field had grown. For the Lord God had not caused it to rain on the earth, and there was no man to till the ground; 6but a mist went up from the earth and watered the whole face of the ground.
7And the Lord God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living being.
Life in God’s Garden
8The Lord God planted a garden eastward in Eden, and there He put the man whom He had formed. 9And out of the ground the Lord God made every tree grow that is pleasant to the sight and good for food. The tree of life was also in the midst of the garden, and the tree of the knowledge of good and evil.
10Now a river went out of Eden to water the garden, and from there it parted and became four riverheads. 11The name of the first is Pishon; it is the one which skirts the whole land of Havilah, where there is gold. 12And the gold of that land is good. Bdellium and the onyx stone are there. 13The name of the second river is Gihon; it is the one which goes around the whole land of Cush. 14The name of the third river is Hiddekel; it is the one which goes toward the east of Assyria. The fourth river is the Euphrates.
15Then the Lord God took the man and put him in the garden of Eden to tend and keep it. 16And the Lord God commanded the man, saying, “Of every tree of the garden you may freely eat; 17but of the tree of the knowledge of good and evil you shall not eat, for in the day that you eat of it you shall surely die.”
18And the Lord God said, “It is not good that man should be alone; I will make him a helper comparable to him.” 19Out of the ground the Lord God formed every beast of the field and every bird of the air, and brought them to Adam to see what he would call them. And whatever Adam called each living creature, that was its name. 20So Adam gave names to all cattle, to the birds of the air, and to every beast of the field. But for Adam there was not found a helper comparable to him.
21And the Lord God caused a deep sleep to fall on Adam, and he slept; and He took one of his ribs, and closed up the flesh in its place. 22Then the rib which the Lord God had taken from man He made into a woman, and He brought her to the man.
23And Adam said:
“This is now bone of my bones
And flesh of my flesh;
She shall be called Woman,
Because she was taken out of Man.”
24Therefore a man shall leave his father and mother and be joined to his wife, and they shall become one flesh.
25And they were both naked, the man and his wife, and were not ashamed.`,
  },
  3: {
    title: 'The Temptation and Fall of Man',
    text: `The Temptation and Fall of Man
1Now the serpent was more cunning than any beast of the field which the Lord God had made. And he said to the woman, “Has God indeed said, ‘You shall not eat of every tree of the garden’?”
2And the woman said to the serpent, “We may eat the fruit of the trees of the garden; 3but of the fruit of the tree which is in the midst of the garden, God has said, ‘You shall not eat it, nor shall you touch it, lest you die.’ ”
4Then the serpent said to the woman, “You will not surely die. 5For God knows that in the day you eat of it your eyes will be opened, and you will be like God, knowing good and evil.”
6So when the woman saw that the tree was good for food, that it was pleasant to the eyes, and a tree desirable to make one wise, she took of its fruit and ate. She also gave to her husband with her, and he ate. 7Then the eyes of both of them were opened, and they knew that they were naked; and they sewed fig leaves together and made themselves coverings.
8And they heard the sound of the Lord God walking in the garden in the cool of the day, and Adam and his wife hid themselves from the presence of the Lord God among the trees of the garden.
9Then the Lord God called to Adam and said to him, “Where are you?”
10So he said, “I heard Your voice in the garden, and I was afraid because I was naked; and I hid myself.”
11And He said, “Who told you that you were naked? Have you eaten from the tree of which I commanded you that you should not eat?”
12Then the man said, “The woman whom You gave to be with me, she gave me of the tree, and I ate.”
13And the Lord God said to the woman, “What is this you have done?”
The woman said, “The serpent deceived me, and I ate.”
14So the Lord God said to the serpent:
“Because you have done this,
You are cursed more than all cattle,
And more than every beast of the field;
On your belly you shall go,
And you shall eat dust
All the days of your life.
15And I will put enmity
Between you and the woman,
And between your seed and her Seed;
He shall bruise your head,
And you shall bruise His heel.”
16To the woman He said:
“I will greatly multiply your sorrow and your conception;
In pain you shall bring forth children;
Your desire shall be for your husband,
And he shall rule over you.”
17Then to Adam He said, “Because you have heeded the voice of your wife, and have eaten from the tree of which I commanded you, saying, ‘You shall not eat of it’:
“Cursed is the ground for your sake;
In toil you shall eat of it
All the days of your life.
18Both thorns and thistles it shall bring forth for you,
And you shall eat the herb of the field.
19In the sweat of your face you shall eat bread
Till you return to the ground,
For out of it you were taken;
For dust you are,
And to dust you shall return.”
20And Adam called his wife’s name Eve, because she was the mother of all living.
21Also for Adam and his wife the Lord God made tunics of skin, and clothed them.
22Then the Lord God said, “Behold, the man has become like one of Us, to know good and evil. And now, lest he put out his hand and take also of the tree of life, and eat, and live forever”— 23therefore the Lord God sent him out of the garden of Eden to till the ground from which he was taken. 24So He drove out the man; and He placed cherubim at the east of the garden of Eden, and a flaming sword which turned every way, to guard the way to the tree of life.`,
  },
  4: {
    title: 'Cain Murders Abel',
    text: `Cain Murders Abel
1Now Adam knew Eve his wife, and she conceived and bore Cain, and said, “I have acquired a man from the Lord.” 2Then she bore again, this time his brother Abel. Now Abel was a keeper of sheep, but Cain was a tiller of the ground. 3And in the process of time it came to pass that Cain brought an offering of the fruit of the ground to the Lord. 4Abel also brought of the firstborn of his flock and of their fat. And the Lord respected Abel and his offering, 5but He did not respect Cain and his offering. And Cain was very angry, and his countenance fell.
6So the Lord said to Cain, “Why are you angry? And why has your countenance fallen? 7If you do well, will you not be accepted? And if you do not do well, sin lies at the door. And its desire is for you, but you should rule over it.”
8Now Cain talked with Abel his brother; and it came to pass, when they were in the field, that Cain rose up against Abel his brother and killed him.
9Then the Lord said to Cain, “Where is Abel your brother?”
He said, “I do not know. Am I my brother’s keeper?”
10And He said, “What have you done? The voice of your brother’s blood cries out to Me from the ground. 11So now you are cursed from the earth, which has opened its mouth to receive your brother’s blood from your hand. 12When you till the ground, it shall no longer yield its strength to you. A fugitive and a vagabond you shall be on the earth.”
13And Cain said to the Lord, “My punishment is greater than I can bear! 14Surely You have driven me out this day from the face of the ground; I shall be hidden from Your face; I shall be a fugitive and a vagabond on the earth, and it will happen that anyone who finds me will kill me.”
15And the Lord said to him, “Therefore, whoever kills Cain, vengeance shall be taken on him sevenfold.” And the Lord set a mark on Cain, lest anyone finding him should kill him.
The Family of Cain
16Then Cain went out from the presence of the Lord and dwelt in the land of Nod on the east of Eden. 17And Cain knew his wife, and she conceived and bore Ē´noch. And he built a city, and called the name of the city after the name of his son—Ē´noch. 18To Ē´noch was born Irad; and Irad begot Mehujael, and Mehujael begot Methushael, and Methushael begot Lamech.
19Then Lamech took for himself two wives: the name of one was Adah, and the name of the second was Zillah. 20And Adah bore Jabal. He was the father of those who dwell in tents and have livestock. 21His brother’s name was Jubal. He was the father of all those who play the harp and flute. 22And as for Zillah, she also bore Tubal-Cain, an instructor of every craftsman in bronze and iron. And the sister of Tubal-Cain was Naamah.
23Then Lamech said to his wives:
“Adah and Zillah, hear my voice;
Wives of Lamech, listen to my speech!
For I have killed a man for wounding me,
Even a young man for hurting me.
24If Cain shall be avenged sevenfold,
Then Lamech seventy-sevenfold.”
A New Son
25And Adam knew his wife again, and she bore a son and named him Seth, “For God has appointed another seed for me instead of Abel, whom Cain killed.” 26And as for Seth, to him also a son was born; and he named him Ē´nosh. Then men began to call on the name of the Lord.`,
  },
  5: {
    title: 'The Family of Adam',
    text: `The Family of Adam
1This is the book of the genealogy of Adam. In the day that God created man, He made him in the likeness of God. 2He created them male and female, and blessed them and called them Mankind in the day they were created. 3And Adam lived one hundred and thirty years, and begot a son in his own likeness, after his image, and named him Seth. 4After he begot Seth, the days of Adam were eight hundred years; and he had sons and daughters. 5So all the days that Adam lived were nine hundred and thirty years; and he died.
6Seth lived one hundred and five years, and begot Enosh. 7After he begot Enosh, Seth lived eight hundred and seven years, and had sons and daughters. 8So all the days of Seth were nine hundred and twelve years; and he died.
9Enosh lived ninety years, and begot Cainan. 10After he begot Cainan, Enosh lived eight hundred and fifteen years, and had sons and daughters. 11So all the days of Enosh were nine hundred and five years; and he died.
12Cainan lived seventy years, and begot Mahalalel. 13After he begot Mahalalel, Cainan lived eight hundred and forty years, and had sons and daughters. 14So all the days of Cainan were nine hundred and ten years; and he died.
15Mahalalel lived sixty-five years, and begot Jared. 16After he begot Jared, Mahalalel lived eight hundred and thirty years, and had sons and daughters. 17So all the days of Mahalalel were eight hundred and ninety-five years; and he died.
18Jared lived one hundred and sixty-two years, and begot Enoch. 19After he begot Enoch, Jared lived eight hundred years, and had sons and daughters. 20So all the days of Jared were nine hundred and sixty-two years; and he died.
21Enoch lived sixty-five years, and begot Methuselah. 22After he begot Methuselah, Enoch walked with God three hundred years, and had sons and daughters. 23So all the days of Enoch were three hundred and sixty-five years. 24And Enoch walked with God; and he was not, for God took him.
25Methuselah lived one hundred and eighty-seven years, and begot Lamech. 26After he begot Lamech, Methuselah lived seven hundred and eighty-two years, and had sons and daughters. 27So all the days of Methuselah were nine hundred and sixty-nine years; and he died.
28Lamech lived one hundred and eighty-two years, and had a son. 29And he called his name Noah, saying, “This one will comfort us concerning our work and the toil of our hands, because of the ground which the Lord has cursed.” 30After he begot Noah, Lamech lived five hundred and ninety-five years, and had sons and daughters. 31So all the days of Lamech were seven hundred and seventy-seven years; and he died.
32And Noah was five hundred years old, and Noah begot Shem, Ham, and Japheth.`,
  },
  6: {
    title: 'The Wickedness and Judgment of Man',
    text: `The Wickedness and Judgment of Man
1Now it came to pass, when men began to multiply on the face of the earth, and daughters were born to them, 2that the sons of God saw the daughters of men, that they were beautiful; and they took wives for themselves of all whom they chose.
3And the Lord said, “My Spirit shall not strive with man forever, for he is indeed flesh; yet his days shall be one hundred and twenty years.” 4There were giants on the earth in those days, and also afterward, when the sons of God came in to the daughters of men and they bore children to them. Those were the mighty men who were of old, men of renown.
5Then the Lord saw that the wickedness of man was great in the earth, and that every intent of the thoughts of his heart was only evil continually. 6And the Lord was sorry that He had made man on the earth, and He was grieved in His heart. 7So the Lord said, “I will destroy man whom I have created from the face of the earth, both man and beast, creeping thing and birds of the air, for I am sorry that I have made them.” 8But Noah found grace in the eyes of the Lord.
Noah Pleases God
9This is the genealogy of Noah. Noah was a just man, perfect in his generations. Noah walked with God. 10And Noah begot three sons: Shem, Ham, and Japheth.
11The earth also was corrupt before God, and the earth was filled with violence. 12So God looked upon the earth, and indeed it was corrupt; for all flesh had corrupted their way on the earth.
The Ark Prepared
13And God said to Noah, “The end of all flesh has come before Me, for the earth is filled with violence through them; and behold, I will destroy them with the earth. 14Make yourself an ark of gopherwood; make rooms in the ark, and cover it inside and outside with pitch. 15And this is how you shall make it: The length of the ark shall be three hundred cubits, its width fifty cubits, and its height thirty cubits. 16You shall make a window for the ark, and you shall finish it to a cubit from above; and set the door of the ark in its side. You shall make it with lower, second, and third decks. 17And behold, I Myself am bringing floodwaters on the earth, to destroy from under heaven all flesh in which is the breath of life; everything that is on the earth shall die. 18But I will establish My covenant with you; and you shall go into the ark—you, your sons, your wife, and your sons’ wives with you. 19And of every living thing of all flesh you shall bring two of every sort into the ark, to keep them alive with you; they shall be male and female. 20Of the birds after their kind, of animals after their kind, and of every creeping thing of the earth after its kind, two of every kind will come to you to keep them alive. 21And you shall take for yourself of all food that is eaten, and you shall gather it to yourself; and it shall be food for you and for them.”
22Thus Noah did; according to all that God commanded him, so he did.`,
  },
  7: {
    title: 'The Great Flood',
    text: `The Great Flood
1Then the Lord said to Noah, “Come into the ark, you and all your household, because I have seen that you are righteous before Me in this generation. 2You shall take with you seven each of every clean animal, a male and his female; two each of animals that are unclean, a male and his female; 3also seven each of birds of the air, male and female, to keep the species alive on the face of all the earth. 4For after seven more days I will cause it to rain on the earth forty days and forty nights, and I will destroy from the face of the earth all living things that I have made.” 5And Noah did according to all that the Lord commanded him. 6Noah was six hundred years old when the floodwaters were on the earth.
7So Noah, with his sons, his wife, and his sons’ wives, went into the ark because of the waters of the flood. 8Of clean animals, of animals that are unclean, of birds, and of everything that creeps on the earth, 9two by two they went into the ark to Noah, male and female, as God had commanded Noah. 10And it came to pass after seven days that the waters of the flood were on the earth. 11In the six hundredth year of Noah’s life, in the second month, the seventeenth day of the month, on that day all the fountains of the great deep were broken up, and the windows of heaven were opened. 12And the rain was on the earth forty days and forty nights.
13On the very same day Noah and Noah’s sons, Shem, Ham, and Japheth, and Noah’s wife and the three wives of his sons with them, entered the ark— 14they and every beast after its kind, all cattle after their kind, every creeping thing that creeps on the earth after its kind, and every bird after its kind, every bird of every sort. 15And they went into the ark to Noah, two by two, of all flesh in which is the breath of life. 16So those that entered, male and female of all flesh, went in as God had commanded him; and the Lord shut him in.
17Now the flood was on the earth forty days. The waters increased and lifted up the ark, and it rose high above the earth. 18The waters prevailed and greatly increased on the earth, and the ark moved about on the surface of the waters. 19And the waters prevailed exceedingly on the earth, and all the high hills under the whole heaven were covered. 20The waters prevailed fifteen cubits upward, and the mountains were covered. 21And all flesh died that moved on the earth: birds and cattle and beasts and every creeping thing that creeps on the earth, and every man. 22All in whose nostrils was the breath of the spirit of life, all that was on the dry land, died. 23So He destroyed all living things which were on the face of the ground: both man and cattle, creeping thing and bird of the air. They were destroyed from the earth. Only Noah and those who were with him in the ark remained alive. 24And the waters prevailed on the earth one hundred and fifty days.`,
  },
  8: {
    title: 'Noah’s Deliverance',
    text: `Noah’s Deliverance
1Then God remembered Noah, and every living thing, and all the animals that were with him in the ark. And God made a wind to pass over the earth, and the waters subsided. 2The fountains of the deep and the windows of heaven were also stopped, and the rain from heaven was restrained. 3And the waters receded continually from the earth. At the end of the hundred and fifty days the waters decreased. 4Then the ark rested in the seventh month, the seventeenth day of the month, on the mountains of Ararat. 5And the waters decreased continually until the tenth month. In the tenth month, on the first day of the month, the tops of the mountains were seen.
6So it came to pass, at the end of forty days, that Noah opened the window of the ark which he had made. 7Then he sent out a raven, which kept going to and fro until the waters had dried up from the earth. 8He also sent out from himself a dove, to see if the waters had receded from the face of the ground. 9But the dove found no resting place for the sole of her foot, and she returned into the ark to him, for the waters were on the face of the whole earth. So he put out his hand and took her, and drew her into the ark to himself. 10And he waited yet another seven days, and again he sent the dove out from the ark. 11Then the dove came to him in the evening, and behold, a freshly plucked olive leaf was in her mouth; and Noah knew that the waters had receded from the earth. 12So he waited yet another seven days and sent out the dove, which did not return again to him anymore.
13And it came to pass in the six hundred and first year, in the first month, the first day of the month, that the waters were dried up from the earth; and Noah removed the covering of the ark and looked, and indeed the surface of the ground was dry. 14And in the second month, on the twenty-seventh day of the month, the earth was dried.
15Then God spoke to Noah, saying, 16“Go out of the ark, you and your wife, and your sons and your sons’ wives with you. 17Bring out with you every living thing of all flesh that is with you: birds and cattle and every creeping thing that creeps on the earth, so that they may abound on the earth, and be fruitful and multiply on the earth.” 18So Noah went out, and his sons and his wife and his sons’ wives with him. 19Every animal, every creeping thing, every bird, and whatever creeps on the earth, according to their families, went out of the ark.
God’s Covenant with Creation
20Then Noah built an altar to the Lord, and took of every clean animal and of every clean bird, and offered burnt offerings on the altar. 21And the Lord smelled a soothing aroma. Then the Lord said in His heart, “I will never again curse the ground for man’s sake, although the imagination of man’s heart is evil from his youth; nor will I again destroy every living thing as I have done.
22“While the earth remains,
Seedtime and harvest,
Cold and heat,
Winter and summer,
And day and night
Shall not cease.”`,
  },
  9: {
    title: 'God’s Promise to Noah',
    text: `God’s Promise to Noah
1So God blessed Noah and his sons, and said to them: “Be fruitful and multiply, and fill the earth. 2And the fear of you and the dread of you shall be on every beast of the earth, on every bird of the air, on all that move on the earth, and on all the fish of the sea. They are given into your hand. 3Every moving thing that lives shall be food for you. I have given you all things, even as the green herbs. 4But you shall not eat flesh with its life, that is, its blood. 5Surely for your lifeblood I will demand a reckoning; from the hand of every beast I will require it, and from the hand of man. From the hand of every man’s brother I will require the life of man.
6“Whoever sheds man’s blood,
By man his blood shall be shed;
For in the image of God
He made man.
7And as for you, be fruitful and multiply;
Bring forth abundantly in the earth
And multiply in it.”
8Then God spoke to Noah and to his sons with him, saying: 9“And as for Me, behold, I establish My covenant with you and with your descendants after you, 10and with every living creature that is with you: the birds, the cattle, and every beast of the earth with you, of all that go out of the ark, every beast of the earth. 11Thus I establish My covenant with you: Never again shall all flesh be cut off by the waters of the flood; never again shall there be a flood to destroy the earth.”
12And God said: “This is the sign of the covenant which I make between Me and you, and every living creature that is with you, for perpetual generations: 13I set My rainbow in the cloud, and it shall be for the sign of the covenant between Me and the earth. 14It shall be, when I bring a cloud over the earth, that the rainbow shall be seen in the cloud; 15and I will remember My covenant which is between Me and you and every living creature of all flesh; the waters shall never again become a flood to destroy all flesh. 16The rainbow shall be in the cloud, and I will look on it to remember the everlasting covenant between God and every living creature of all flesh that is on the earth.” 17And God said to Noah, “This is the sign of the covenant which I have established between Me and all flesh that is on the earth.”
Noah and His Sons
18Now the sons of Noah who went out of the ark were Shem, Ham, and Japheth. And Ham was the father of Canaan. 19These three were the sons of Noah, and from these the whole earth was populated.
20And Noah began to be a farmer, and he planted a vineyard. 21Then he drank of the wine and was drunk, and became uncovered in his tent. 22And Ham, the father of Canaan, saw the nakedness of his father, and told his two brothers outside. 23But Shem and Japheth took a garment, laid it on both their shoulders, and went backward and covered the nakedness of their father. Their faces were turned away, and they did not see their father’s nakedness.
24So Noah awoke from his wine, and knew what his younger son had done to him. 25Then he said:
“Cursed be Canaan;
A servant of servants
He shall be to his brethren.”
26And he said:
“Blessed be the Lord,
The God of Shem,
And may Canaan be his servant.
27May God enlarge Japheth,
And may he dwell in the tents of Shem;
And may Canaan be his servant.”
28And Noah lived after the flood three hundred and fifty years. 29So all the days of Noah were nine hundred and fifty years; and he died.`,
  },
  10: {
    title: 'Nations Descended from Noah',
    text: `Nations Descended from Noah
1Now this is the genealogy of the sons of Noah: Shem, Ham, and Japheth. And sons were born to them after the flood.
2The sons of Japheth were Gomer, Magog, Madai, Javan, Tubal, Meshech, and Tiras. 3The sons of Gomer were Ashkenaz, Riphath, and Togarmah. 4The sons of Javan were Elishah, Tarshish, Kittim, and Dodanim. 5From these the coastland peoples of the Gentiles were separated into their lands, everyone according to his language, according to their families, into their nations.
6The sons of Ham were Cush, Mizraim, Put, and Canaan. 7The sons of Cush were Seba, Havilah, Sabtah, Raamah, and Sabtechah; and the sons of Raamah were Sheba and Dedan.
8Cush begot Nimrod; he began to be a mighty one on the earth. 9He was a mighty hunter before the Lord; therefore it is said, “Like Nimrod the mighty hunter before the Lord.” 10And the beginning of his kingdom was Babel, Erech, Accad, and Calneh, in the land of Shinar. 11From that land he went to Assyria and built Nineveh, Rehoboth Ir, Calah, 12and Resen between Nineveh and Calah (that is the principal city).
13Mizraim begot Ludim, Anamim, Lehabim, Naphtuhim, 14Pathrusim, and Casluhim (from whom came the Philistines and Caphtorim).
15Canaan begot Sidon his firstborn, and Heth; 16the Jebusite, the Amorite, and the Girgashite; 17the Hivite, the Arkite, and the Sinite; 18the Arvadite, the Zemarite, and the Hamathite. Afterward the families of the Canaanites were dispersed. 19And the border of the Canaanites was from Sidon as you go toward Gerar, as far as Gaza; then as you go toward Sodom, Gomorrah, Admah, and Zeboiim, as far as Lasha. 20These were the sons of Ham, according to their families, according to their languages, in their lands and in their nations.
21And children were born also to Shem, the father of all the children of Eber, the brother of Japheth the elder. 22The sons of Shem were Elam, Asshur, Arphaxad, Lud, and Aram. 23The sons of Aram were Uz, Hul, Gether, and Mash. 24Arphaxad begot Salah, and Salah begot Eber. 25To Eber were born two sons: the name of one was Peleg, for in his days the earth was divided; and his brother’s name was Joktan. 26Joktan begot Almodad, Sheleph, Hazarmaveth, Jerah, 27Hadoram, Uzal, Diklah, 28Obal, Abimael, Sheba, 29Ophir, Havilah, and Jobab. All these were the sons of Joktan. 30And their dwelling place was from Mesha as you go toward Sephar, the mountain of the east. 31These were the sons of Shem, according to their families, according to their languages, in their lands, according to their nations.
32These were the families of the sons of Noah, according to their generations, in their nations; and from these the nations were divided on the earth after the flood.`,
  },
  11: {
    title: 'The Tower of Babel',
    text: `The Tower of Babel
1Now the whole earth had one language and one speech. 2And it came to pass, as they journeyed from the east, that they found a plain in the land of Shinar, and they dwelt there. 3Then they said to one another, “Come, let us make bricks and bake them thoroughly.” They had brick for stone, and they had asphalt for mortar. 4And they said, “Come, let us build ourselves a city, and a tower whose top is in the heavens; let us make a name for ourselves, lest we be scattered abroad over the face of the whole earth.”
5But the Lord came down to see the city and the tower which the sons of men had built. 6And the Lord said, “Indeed the people are one and they all have one language, and this is what they begin to do; now nothing that they propose to do will be withheld from them. 7Come, let Us go down and there confuse their language, that they may not understand one another’s speech.” 8So the Lord scattered them abroad from there over the face of all the earth, and they ceased building the city. 9Therefore its name is called Babel, because there the Lord confused the language of all the earth; and from there the Lord scattered them abroad over the face of all the earth.
Shem’s Descendants
10This is the genealogy of Shem: Shem was one hundred years old, and begot Arphaxad two years after the flood. 11After he begot Arphaxad, Shem lived five hundred years, and begot sons and daughters.
12Arphaxad lived thirty-five years, and begot Salah. 13After he begot Salah, Arphaxad lived four hundred and three years, and begot sons and daughters.
14Salah lived thirty years, and begot Eber. 15After he begot Eber, Salah lived four hundred and three years, and begot sons and daughters.
16Eber lived thirty-four years, and begot Peleg. 17After he begot Peleg, Eber lived four hundred and thirty years, and begot sons and daughters.
18Peleg lived thirty years, and begot Reu. 19After he begot Reu, Peleg lived two hundred and nine years, and begot sons and daughters.
20Reu lived thirty-two years, and begot Serug. 21After he begot Serug, Reu lived two hundred and seven years, and begot sons and daughters.
22Serug lived thirty years, and begot Nahor. 23After he begot Nahor, Serug lived two hundred years, and begot sons and daughters.
24Nahor lived twenty-nine years, and begot Terah. 25After he begot Terah, Nahor lived one hundred and nineteen years, and begot sons and daughters.
26Now Terah lived seventy years, and begot Abram, Nahor, and Haran.
Terah’s Descendants
27This is the genealogy of Terah: Terah begot Abram, Nahor, and Haran. Haran begot Lot. 28And Haran died before his father Terah in his native land, in Ur of the Chaldeans. 29Then Abram and Nahor took wives: the name of Abram’s wife was Sarai, and the name of Nahor’s wife, Milcah, the daughter of Haran the father of Milcah and the father of Iscah. 30But Sarai was barren; she had no child.
31And Terah took his son Abram and his grandson Lot, the son of Haran, and his daughter-in-law Sarai, his son Abram’s wife, and they went out with them from Ur of the Chaldeans to go to the land of Canaan; and they came to Haran and dwelt there. 32So the days of Terah were two hundred and five years, and Terah died in Haran.`,
  },
};

const PARSED_CACHE = new Map<number, ParsedGenesisChapter>();

/**
 * Deterministically parses a raw chapter string containing section headings
 * and inline verse numbers (e.g. `1Thus`, `2And`) into ordered verse entries.
 */
function parseChapterVerses(chapter: number, rawText: string): ChapterVerseEntry[] {
  // Split out standalone headings vs verse-numbered segments
  const lines = rawText.replace(/\r?\n/g, '\n').split('\n');
  const verses: ChapterVerseEntry[] = [];
  let pendingHeading: string | undefined;
  let currentVerse: ChapterVerseEntry | null = null;

  const flushVerse = () => {
    if (currentVerse) {
      currentVerse.text = currentVerse.text.replace(/\s+/g, ' ').trim();
      if (currentVerse.text) {
        verses.push(currentVerse);
      }
      currentVerse = null;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Detect standalone section headings (no leading verse number, short, no terminal sentence punctuation)
    if (
      !/^\d{1,3}/.test(line) &&
      line.length < 60 &&
      !/[.!?;:,”’"]$/.test(line) &&
      !/^(And |But |Then |For |So |He |She |The woman|“)/i.test(line)
    ) {
      pendingHeading = line;
      continue;
    }

    // Split inline verse markers strictly where the number advances monotonically (avoids splitting dates/counts)
    const tokenRegex = /(^|\s)(\d{1,3})(?=[A-Za-z“"‘'])/g;
    const markers: { num: number; markerStart: number; textStart: number }[] = [];
    let match: RegExpExecArray | null;
    let lastNum = currentVerse ? currentVerse.verse : verses.length > 0 ? verses[verses.length - 1].verse : 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      const numVal = Number(match[2]);
      if (numVal === lastNum + 1) {
        markers.push({
          num: numVal,
          markerStart: match.index,
          textStart: match.index + match[0].length,
        });
        lastNum = numVal;
      }
    }

    if (markers.length === 0) {
      if (currentVerse) {
        currentVerse.text += ` ${line}`;
      }
    } else {
      // Any text before the first marker on this line belongs to the previous verse
      if (markers[0].markerStart > 0 && currentVerse) {
        const prefix = line.slice(0, markers[0].markerStart).trim();
        if (prefix) currentVerse.text += ` ${prefix}`;
      }

      for (let i = 0; i < markers.length; i++) {
        const cur = markers[i];
        const end = i + 1 < markers.length ? markers[i + 1].markerStart : line.length;
        const body = line.slice(cur.textStart, end).trim();
        flushVerse();
        currentVerse = {
          verse: cur.num,
          heading: pendingHeading,
          text: body,
          nkjvRef: `Genesis ${chapter}:${cur.num} (NKJV)`,
        };
        pendingHeading = undefined;
      }
    }
  }

  flushVerse();
  return verses;
}

export interface GenesisMilestoneSpec {
  day: number;
  startVerse: number;
  endVerse: number;
  title: string;
  subtitle: string;
  objective: string;
}

export interface GenesisMilestone {
  day: number;
  startVerse: number;
  endVerse: number;
  title: string;
  subtitle: string;
  nkjvRef: string;
  objective: string;
  text: string;
}

const GENESIS_2_TO_11_MILESTONES: Record<number, GenesisMilestoneSpec[]> = {
  2: [
    { day: 1, startVerse: 1, endVerse: 3, title: 'The Seventh Day Blessed', subtitle: 'God completes His work', objective: 'Walk to Beacon 1 to see God bless and sanctify the seventh day.' },
    { day: 2, startVerse: 4, endVerse: 6, title: 'Mist Waters the Earth', subtitle: 'God prepares the ground', objective: 'Walk to Beacon 2 as a mist rises from the earth.' },
    { day: 3, startVerse: 7, endVerse: 7, title: 'The Breath of Life', subtitle: 'God forms man from dust', objective: 'Walk to Beacon 3 where God breathes life into man.' },
    { day: 4, startVerse: 8, endVerse: 14, title: 'The Garden of Eden', subtitle: 'Four rivers flow eastward', objective: 'Walk to Beacon 4 to enter the garden God planted.' },
    { day: 5, startVerse: 15, endVerse: 17, title: 'The Command in the Garden', subtitle: 'Care and obedience', objective: 'Walk to Beacon 5 to hear God’s command of life.' },
    { day: 6, startVerse: 18, endVerse: 25, title: 'God Forms the Woman', subtitle: 'Helper and first family', objective: 'Walk to the summit beacon to complete Genesis 2.' },
  ],
  3: [
    { day: 1, startVerse: 1, endVerse: 7, title: 'The Serpent’s Deception', subtitle: 'The Fall in the garden', objective: 'Walk to Beacon 1 to read of the temptation and Fall.' },
    { day: 2, startVerse: 8, endVerse: 13, title: 'God Calls in the Garden', subtitle: '“Where are you?”', objective: 'Walk to Beacon 2 where God seeks Adam and Eve.' },
    { day: 3, startVerse: 14, endVerse: 15, title: 'Promise of the Seed', subtitle: 'First promise of victory', objective: 'Walk to Beacon 3 to hear God’s promise against the serpent.' },
    { day: 4, startVerse: 16, endVerse: 19, title: 'God Declares the Toil', subtitle: 'Sorrow and the ground', objective: 'Walk to Beacon 4 for God’s righteous judgment.' },
    { day: 5, startVerse: 20, endVerse: 21, title: 'God Clothes Adam and Eve', subtitle: 'Tunics of skin provided', objective: 'Walk to Beacon 5 to witness God’s covering grace.' },
    { day: 6, startVerse: 22, endVerse: 24, title: 'Cherubim Guard the Way', subtitle: 'The tree of life protected', objective: 'Walk to the summit beacon to complete Genesis 3.' },
  ],
  4: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'God Regards Abel’s Offering', subtitle: 'Two brothers bring gifts', objective: 'Walk to Beacon 1 to witness the offerings of Cain and Abel.' },
    { day: 2, startVerse: 6, endVerse: 8, title: 'God Warns Cain', subtitle: 'Sin lies at the door', objective: 'Walk to Beacon 2 to hear God’s warning to Cain.' },
    { day: 3, startVerse: 9, endVerse: 12, title: 'God Confronts Cain', subtitle: 'The voice of Abel’s blood', objective: 'Walk to Beacon 3 where God calls Cain to account.' },
    { day: 4, startVerse: 13, endVerse: 15, title: 'The Mark of Protection', subtitle: 'God sets a mark on Cain', objective: 'Walk to Beacon 4 to see God’s restraining mercy.' },
    { day: 5, startVerse: 16, endVerse: 24, title: 'The Families of Cain', subtitle: 'Cities, music, and craft', objective: 'Walk to Beacon 5 to follow the line of Cain.' },
    { day: 6, startVerse: 25, endVerse: 26, title: 'Seth & Calling on the Lord', subtitle: 'Another seed appointed', objective: 'Walk to the summit beacon to complete Genesis 4.' },
  ],
  5: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'Created in God’s Likeness', subtitle: 'God blesses mankind', objective: 'Walk to Beacon 1 to begin the book of Adam’s genealogy.' },
    { day: 2, startVerse: 6, endVerse: 11, title: 'Generations of Seth', subtitle: 'The faithful line continues', objective: 'Walk to Beacon 2 to trace Seth and Enosh.' },
    { day: 3, startVerse: 12, endVerse: 17, title: 'Cainan Through Mahalalel', subtitle: 'Centuries of life preserved', objective: 'Walk to Beacon 3 along the ridge of generations.' },
    { day: 4, startVerse: 18, endVerse: 24, title: 'God Takes Enoch Up', subtitle: 'Enoch walked with God', objective: 'Walk to Beacon 4 to witness God’s wonder with Enoch.' },
    { day: 5, startVerse: 25, endVerse: 27, title: 'Methuselah’s Years', subtitle: 'Nine hundred sixty-nine years', objective: 'Walk to Beacon 5 to recall God’s long patience.' },
    { day: 6, startVerse: 28, endVerse: 32, title: 'Noah Named for Comfort', subtitle: 'Hope for a weary earth', objective: 'Walk to the summit beacon to complete Genesis 5.' },
  ],
  6: [
    { day: 1, startVerse: 1, endVerse: 4, title: 'Mankind Multiplies', subtitle: 'The days before the flood', objective: 'Walk to Beacon 1 to see the growing earth.' },
    { day: 2, startVerse: 5, endVerse: 7, title: 'God Sees the Earth', subtitle: 'The Lord grieves over sin', objective: 'Walk to Beacon 2 to read God’s verdict.' },
    { day: 3, startVerse: 8, endVerse: 10, title: 'Noah Finds Grace', subtitle: 'A just man walks with God', objective: 'Walk to Beacon 3 where grace meets Noah.' },
    { day: 4, startVerse: 11, endVerse: 13, title: 'God Warns Noah', subtitle: 'Judgment revealed ahead', objective: 'Walk to Beacon 4 to hear God’s warning word.' },
    { day: 5, startVerse: 14, endVerse: 17, title: 'Blueprint of the Ark', subtitle: 'God designs deliverance', objective: 'Walk to Beacon 5 for God’s plan of safety.' },
    { day: 6, startVerse: 18, endVerse: 22, title: 'God’s Covenant & Obedience', subtitle: 'Noah does all God commanded', objective: 'Walk to the summit beacon to complete Genesis 6.' },
  ],
  7: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'God Calls Noah Inside', subtitle: 'Seven days before the rain', objective: 'Walk to Beacon 1 to hear God’s call into the ark.' },
    { day: 2, startVerse: 6, endVerse: 10, title: 'Animals Enter Two by Two', subtitle: 'Creation gathers in order', objective: 'Walk to Beacon 2 to see the creatures arrive.' },
    { day: 3, startVerse: 11, endVerse: 12, title: 'Fountains of the Deep Open', subtitle: 'Windows of heaven opened', objective: 'Walk to Beacon 3 as the great flood begins.' },
    { day: 4, startVerse: 13, endVerse: 16, title: 'The Lord Shuts Noah In', subtitle: 'Sealed by God’s own hand', objective: 'Walk to Beacon 4 to witness God shutting the door.' },
    { day: 5, startVerse: 17, endVerse: 20, title: 'The Ark Lifted High', subtitle: 'Waters rise above mountains', objective: 'Walk to Beacon 5 as God bears up the ark.' },
    { day: 6, startVerse: 21, endVerse: 24, title: 'Waters Prevail 150 Days', subtitle: 'Only those inside remain', objective: 'Walk to the summit beacon to complete Genesis 7.' },
  ],
  8: [
    { day: 1, startVerse: 1, endVerse: 3, title: 'God Remembers Noah', subtitle: 'God sends a wind across earth', objective: 'Walk to Beacon 1 as God turns back the waters.' },
    { day: 2, startVerse: 4, endVerse: 5, title: 'Ark Rests on Ararat', subtitle: 'Mountain tops appear', objective: 'Walk to Beacon 2 as dry peaks emerge.' },
    { day: 3, startVerse: 6, endVerse: 12, title: 'The Raven and the Dove', subtitle: 'Fresh olive leaf returned', objective: 'Walk to Beacon 3 to watch the dove return.' },
    { day: 4, startVerse: 13, endVerse: 14, title: 'God Dries the Earth', subtitle: 'The ground becomes dry', objective: 'Walk to Beacon 4 to see the renewed earth.' },
    { day: 5, startVerse: 15, endVerse: 19, title: 'God Calls Them Out', subtitle: 'Every creature walks free', objective: 'Walk to Beacon 5 as Noah steps onto dry land.' },
    { day: 6, startVerse: 20, endVerse: 22, title: 'Altar & Promise of Seasons', subtitle: 'Seedtime and harvest remain', objective: 'Walk to the summit beacon to complete Genesis 8.' },
  ],
  9: [
    { day: 1, startVerse: 1, endVerse: 7, title: 'God Blesses Noah’s Family', subtitle: 'Life made in God’s image', objective: 'Walk to Beacon 1 to receive God’s blessing.' },
    { day: 2, startVerse: 8, endVerse: 11, title: 'Everlasting Covenant', subtitle: 'Promise never to flood again', objective: 'Walk to Beacon 2 to hear God’s solemn covenant.' },
    { day: 3, startVerse: 12, endVerse: 17, title: 'Rainbow in the Clouds', subtitle: 'Sign of God’s faithfulness', objective: 'Walk to Beacon 3 to behold God’s rainbow sign.' },
    { day: 4, startVerse: 18, endVerse: 19, title: 'The Whole Earth Populated', subtitle: 'Shem, Ham, and Japheth', objective: 'Walk to Beacon 4 as families spread outward.' },
    { day: 5, startVerse: 20, endVerse: 24, title: 'Noah’s Vineyard', subtitle: 'Honor among brothers', objective: 'Walk to Beacon 5 to witness the brothers’ choice.' },
    { day: 6, startVerse: 25, endVerse: 29, title: 'Blessing & Noah’s Final Days', subtitle: 'Shem and Japheth blessed', objective: 'Walk to the summit beacon to complete Genesis 9.' },
  ],
  10: [
    { day: 1, startVerse: 1, endVerse: 1, title: 'Sons of Noah After the Flood', subtitle: 'One family becomes nations', objective: 'Walk to Beacon 1 to open the Table of Nations.' },
    { day: 2, startVerse: 2, endVerse: 5, title: 'Coastlands of Japheth', subtitle: 'Nations by their own lands', objective: 'Walk to Beacon 2 to trace Japheth’s nations.' },
    { day: 3, startVerse: 6, endVerse: 14, title: 'Kingdoms of Ham', subtitle: 'Cush, Egypt, and great cities', objective: 'Walk to Beacon 3 to follow the kingdoms of Ham.' },
    { day: 4, startVerse: 15, endVerse: 20, title: 'Families of Canaan', subtitle: 'Borders across the plain', objective: 'Walk to Beacon 4 to map the families of Canaan.' },
    { day: 5, startVerse: 21, endVerse: 25, title: 'Shem & the Days of Peleg', subtitle: 'In his days earth was divided', objective: 'Walk to Beacon 5 to honor the line of Shem.' },
    { day: 6, startVerse: 26, endVerse: 32, title: 'Nations Spread Across Earth', subtitle: 'God orders every people', objective: 'Walk to the summit beacon to complete Genesis 10.' },
  ],
  11: [
    { day: 1, startVerse: 1, endVerse: 4, title: 'One Language & Babel', subtitle: 'A tower toward the heavens', objective: 'Walk to Beacon 1 on the plain of Shinar.' },
    { day: 2, startVerse: 5, endVerse: 6, title: 'The Lord Comes Down', subtitle: 'God sees the city and tower', objective: 'Walk to Beacon 2 as the Lord inspects Babel.' },
    { day: 3, startVerse: 7, endVerse: 9, title: 'Languages Confused', subtitle: 'God scatters the nations', objective: 'Walk to Beacon 3 to witness the wonder at Babel.' },
    { day: 4, startVerse: 10, endVerse: 17, title: 'Line of Shem to Eber', subtitle: 'God preserves His line', objective: 'Walk to Beacon 4 to trace Shem’s faithful line.' },
    { day: 5, startVerse: 18, endVerse: 26, title: 'Peleg Through Terah', subtitle: 'Abram, Nahor, and Haran born', objective: 'Walk to Beacon 5 as Abram’s generation arrives.' },
    { day: 6, startVerse: 27, endVerse: 32, title: 'Journey Toward Canaan', subtitle: 'Terah settles in Haran', objective: 'Walk to the summit beacon to complete Genesis 11.' },
  ],
};

export function getGenesis2to11Milestones(chapter: number): GenesisMilestone[] | null {
  const specs = GENESIS_2_TO_11_MILESTONES[chapter];
  if (!specs) return null;
  const parsed = getGenesis2to11Chapter(chapter);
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

export function getGenesis2to11Chapter(chapter: number): ParsedGenesisChapter | null {
  if (chapter < 2 || chapter > 11) return null;
  const cached = PARSED_CACHE.get(chapter);
  if (cached) return cached;

  const raw = RAW_GENESIS_2_TO_11[chapter];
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

export function hasGenesis2to11Chapter(bookId: string, chapter: number): boolean {
  return bookId === 'genesis' && chapter >= 2 && chapter <= 11;
}

export function releaseGenesis2to11Cache(): void {
  PARSED_CACHE.clear();
}
