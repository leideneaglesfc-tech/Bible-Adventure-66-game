// Dedicated lazy-loaded scripture data module for Genesis Chapters 31–41.
// Keeps the main 3D engine bundle lean for mobile browsers while providing
// exact verbatim user-supplied NKJV text and chronological beacon milestones.

import type {
  ChapterVerseEntry,
  GenesisMilestone,
  GenesisMilestoneSpec,
  ParsedGenesisChapter,
} from './genesis2to11';

const RAW_GENESIS_31_TO_41: Record<number, { title: string; text: string }> = {
  31: {
    title: 'Jacob Flees from Laban',
    text: `Jacob Flees from Laban
1 Now Jacob heard the words of Laban’s sons, saying, “Jacob has taken away all that was our father’s, and from what was our father’s he has acquired all this wealth.”
2 And Jacob saw the countenance of Laban, and indeed it was not favorable toward him as before.
3 Then the Lord said to Jacob, “Return to the land of your fathers and to your family, and I will be with you.”
4 So Jacob sent and called Rachel and Leah to the field, to his flock,
5 and said to them, “I see your father’s countenance, that it is not favorable toward me as before; but the God of my father has been with me.
6 And you know that with all my might I have served your father.
7 Yet your father has deceived me and changed my wages ten times, but God did not allow him to hurt me.
8 If he said thus: ‘The speckled shall be your wages,’ then all the flocks bore speckled. And if he said thus: ‘The streaked shall be your wages,’ then all the flocks bore streaked.
9 So God has taken away the livestock of your father and given them to me.
10 “And it happened, at the time when the flocks conceived, that I lifted my eyes and saw in a dream, and behold, the rams which leaped upon the flocks were streaked, speckled, and gray-spotted.
11 Then the Angel of God spoke to me in a dream, saying, ‘Jacob.’ And I said, ‘Here I am.’
12 And He said, ‘Lift your eyes now and see, all the rams which leap on the flocks are streaked, speckled, and gray-spotted; for I have seen all that Laban is doing to you.
13 I am the God of Bethel, where you anointed the pillar and where you made a vow to Me. Now arise, get out of this land, and return to the land of your family.’ ”
14 Then Rachel and Leah answered and said to him, “Is there still any portion or inheritance for us in our father’s house?
15 Are we not considered strangers by him? For he has sold us, and also completely consumed our money.
16 For all these riches which God has taken from our father are really ours and our children’s; now then, whatever God has said to you, do it.”
17 Then Jacob rose and set his sons and his wives on camels.
18 And he carried away all his livestock and all his possessions which he had gained, his acquired livestock which he had gained in Padan Aram, to go to his father Isaac in the land of Canaan.
19 Now Laban had gone to shear his sheep, and Rachel had stolen the household idols that were her father’s.
20 And Jacob stole away, unknown to Laban the Syrian, in that he did not tell him that he intended to flee.
21 So he fled with all that he had. He arose and crossed the river, and headed toward the mountains of Gilead.
22 And Laban was told on the third day that Jacob had fled.
23 Then he took his brethren with him and pursued him for seven days’ journey, and he overtook him in the mountains of Gilead.
24 But God had come to Laban the Syrian in a dream by night, and said to him, “Be careful that you speak to Jacob neither good nor bad.”
25 So Laban overtook Jacob. Now Jacob had pitched his tent in the mountains, and Laban with his brethren pitched in the mountains of Gilead.
26 And Laban said to Jacob: “What have you done, that you have stolen away unknown to me, and carried away my daughters like captives taken with the sword?
27 Why did you flee away secretly, and steal away from me, and not tell me; for I might have sent you away with joy and songs, with timbrel and harp?
28 And you did not allow me to kiss my sons and my daughters. Now you have done foolishly in so doing.
29 It is in my power to do you harm, but the God of your father spoke to me last night, saying, ‘Be careful that you speak to Jacob neither good nor bad.’
30 And now you have surely gone because you greatly long for your father’s house, but why did you steal my gods?”
31 Then Jacob answered and said to Laban, “Because I was afraid, for I said, ‘Perhaps you would take your daughters from me by force.’
32 With whomever you find your gods, do not let him live. In the presence of our brethren, identify what I have of yours and take it with you.” For Jacob did not know that Rachel had stolen them.
33 And Laban went into Jacob’s tent, into Leah’s tent, and into the two maids’ tents, but he did not find them. Then he went out of Leah’s tent and entered Rachel’s tent.
34 Now Rachel had taken the household idols, put them in the camel’s saddle, and sat on them. And Laban searched all about the tent but did not find them.
35 And she said to her father, “Let it not displease my lord that I cannot rise before you, for the manner of women is with me.” And he searched but did not find the household idols.
36 Then Jacob was angry and rebuked Laban, and Jacob answered and said to Laban: “What is my trespass? What is my sin, that you have so hotly pursued me?
37 Although you have searched all my things, what part of your household things have you found? Set it here before my brethren and your brethren, that they may judge between us both!
38 These twenty years I have been with you; your ewes and your female goats have not miscarried their young, and I have not eaten the rams of your flock.
39 That which was torn by beasts I did not bring to you; I bore the loss of it. You required it from my hand, whether stolen by day or stolen by night.
40 There I was! In the day the drought consumed me, and the frost by night, and my sleep departed from my eyes.
41 Thus I have been in your house twenty years; I served you fourteen years for your two daughters, and six years for your flock, and you have changed my wages ten times.
42 Unless the God of my father, the God of Abraham and the Fear of Isaac, had been with me, surely now you would have sent me away empty-handed. God has seen my affliction and the labor of my hands, and rebuked you last night.”
43 And Laban answered and said to Jacob, “These daughters are my daughters, and these children are my children, and this flock is my flock; all that you see is mine. But what can I do this day to these my daughters or to their children whom they have borne?
44 Now therefore, come, let us make a covenant, you and I, and let it be a witness between you and me.”
45 So Jacob took a stone and set it up as a pillar.
46 Then Jacob said to his brethren, “Gather stones.” And they took stones and made a heap, and they ate there on the heap.
47 Laban called it Jegar Sahadutha, but Jacob called it Galeed.
48 And Laban said, “This heap is a witness between you and me this day.” Therefore its name was called Galeed,
49 also Mizpah, because he said, “May the Lord watch between you and me when we are absent one from another.
50 If you afflict my daughters, or if you take other wives besides my daughters, although no man is with us—see, God is witness between you and me!”
51 Then Laban said to Jacob, “Here is this heap and here is this pillar, which I have placed between you and me.
52 This heap is a witness, and this pillar is a witness, that I will not pass beyond this heap to you, and you will not pass beyond this heap and this pillar to me, for harm.
53 The God of Abraham, the God of Nahor, and the God of their father judge between us.” And Jacob swore by the Fear of his father Isaac.
54 Then Jacob offered a sacrifice on the mountain, and called his brethren to eat bread. And they ate bread and stayed all night on the mountain.
55 And early in the morning Laban arose, and kissed his sons and daughters and blessed them. Then Laban departed and returned to his place.`,
  },
  32: {
    title: 'Esau Comes to Meet Jacob',
    text: `Esau Comes to Meet Jacob
1 So Jacob went on his way, and the angels of God met him.
2 When Jacob saw them, he said, “This is God’s camp.” And he called the name of that place Mahanaim.
3 Then Jacob sent messengers before him to Esau his brother in the land of Seir, the country of Edom.
4 And he commanded them, saying, “Speak thus to my lord Esau, ‘Thus your servant Jacob says: “I have dwelt with Laban and stayed there until now.
5 I have oxen, donkeys, flocks, and male and female servants; and I have sent to tell my lord, that I may find favor in your sight.” ’ ”
6 Then the messengers returned to Jacob, saying, “We came to your brother Esau, and he also is coming to meet you, and four hundred men are with him.”
7 So Jacob was greatly afraid and distressed; and he divided the people that were with him, and the flocks and herds and camels, into two companies.
8 And he said, “If Esau comes to the one company and attacks it, then the other company which is left will escape.”
9 Then Jacob said, “O God of my father Abraham and God of my father Isaac, the Lord who said to me, ‘Return to your country and to your family, and I will deal well with you’:
10 I am not worthy of the least of all the mercies and of all the truth which You have shown Your servant; for I crossed over this Jordan with my staff, and now I have become two companies.
11 Deliver me, I pray, from the hand of my brother, from the hand of Esau; for I fear him, lest he come and attack me and the mother with the children.
12 For You said, ‘I will surely treat you well, and make your descendants as the sand of the sea, which cannot be numbered for multitude.’ ”
13 So he lodged there that same night, and took what came to his hand as a present for Esau his brother:
14 two hundred female goats and twenty male goats, two hundred ewes and twenty rams,
15 thirty milk camels with their colts, forty cows and ten bulls, twenty female donkeys and ten foals.
16 Then he delivered them to the hand of his servants, every drove by itself, and said to his servants, “Pass over before me, and put some distance between successive droves.”
17 And he commanded the first one, saying, “When Esau my brother meets you and asks you, saying, ‘To whom do you belong, and where are you going? Whose are these in front of you?’
18 then you shall say, ‘They are your servant Jacob’s. It is a present sent to my lord Esau; and behold, he also is behind us.’ ”
19 So he commanded the second, the third, and all who followed the droves, saying, “In this manner you shall speak to Esau when you find him;
20 and also say, ‘Behold, your servant Jacob is behind us.’ ” For he said, “I will appease him with the present that goes before me, and afterward I will see his face; perhaps he will accept me.”
21 So the present went on over before him, but he himself lodged that night in the camp.
22 And he arose that night and took his two wives, his two female servants, and his eleven sons, and crossed over the ford of Jabbok.
23 He took them, sent them over the brook, and sent over what he had.
24 Then Jacob was left alone; and a Man wrestled with him until the breaking of day.
25 Now when He saw that He did not prevail against him, He touched the socket of his hip; and the socket of Jacob’s hip was out of joint as He wrestled with him.
26 And He said, “Let Me go, for the day breaks.” But he said, “I will not let You go unless You bless me!”
27 So He said to him, “What is your name?” He said, “Jacob.”
28 And He said, “Your name shall no longer be called Jacob, but Israel; for you have struggled with God and with men, and have prevailed.”
29 Then Jacob asked, saying, “Tell me Your name, I pray.” And He said, “Why is it that you ask about My name?” And He blessed him there.
30 So Jacob called the name of the place Peniel: “For I have seen God face to face, and my life is preserved.”
31 Just as he crossed over Penuel the sun rose on him, and he limped on his hip.
32 Therefore to this day the children of Israel do not eat the muscle that shrank, which is on the hip socket, because He touched the socket of Jacob’s hip in the muscle that shrank.`,
  },
  33: {
    title: 'Jacob and Esau Meet',
    text: `Jacob and Esau Meet
1 Now Jacob lifted his eyes and looked, and there, Esau was coming, and with him were four hundred men. So he divided the children among Leah, Rachel, and the two maidservants.
2 And he put the maidservants and their children in front, Leah and her children behind, and Rachel and Joseph last.
3 Then he crossed over before them and bowed himself to the ground seven times, until he came near to his brother.
4 But Esau ran to meet him, and embraced him, and fell on his neck and kissed him, and they wept.
5 And he lifted his eyes and saw the women and children, and said, “Who are these with you?” So he said, “The children whom God has graciously given your servant.”
6 Then the maidservants came near, they and their children, and bowed down.
7 And Leah also came near with her children, and they bowed down. Afterward Joseph and Rachel came near, and they bowed down.
8 Then Esau said, “What do you mean by all this company which I met?” And he said, “These are to find favor in the sight of my lord.”
9 But Esau said, “I have enough, my brother; keep what you have for yourself.”
10 And Jacob said, “No, please, if I have now found favor in your sight, then receive my present from my hand, inasmuch as I have seen your face as though I had seen the face of God, and you were pleased with me.
11 Please, take my blessing that is brought to you, because God has dealt graciously with me, and because I have enough.” So he urged him, and he took it.
12 Then Esau said, “Let us take our journey; let us go, and I will go before you.”
13 But Jacob said to him, “My lord knows that the children are weak, and the flocks and herds which are nursing are with me. And if the men should drive them hard one day, all the flock will die.
14 Please let my lord go on ahead before his servant. I will lead on slowly at a pace which the livestock that go before me, and the children, are able to endure, until I come to my lord in Seir.”
15 And Esau said, “Now let me leave with you some of the people who are with me.” But he said, “What need is there? Let me find favor in the sight of my lord.”
16 So Esau returned that day on his way to Seir.
17 And Jacob journeyed to Succoth, built himself a house, and made booths for his livestock. Therefore the name of the place is called Succoth.
18 Then Jacob came safely to the city of Shechem, which is in the land of Canaan, when he came from Padan Aram; and he pitched his tent before the city.
19 And he bought the parcel of land, where he had pitched his tent, from the children of Hamor, Shechem’s father, for one hundred pieces of money.
20 Then he erected an altar there and called it El Elohe Israel.`,
  },
  34: {
    title: 'The Dinah Incident',
    text: `The Dinah Incident
1 Now Dinah the daughter of Leah, whom she had borne to Jacob, went out to see the daughters of the land.
2 And when Shechem the son of Hamor the Hivite, prince of the country, saw her, he took her and lay with her, and violated her.
3 His soul was strongly attracted to Dinah the daughter of Jacob, and he loved the young woman and spoke kindly to the young woman.
4 So Shechem spoke to his father Hamor, saying, “Get me this young woman as a wife.”
5 And Jacob heard that he had defiled Dinah his daughter. Now his sons were with his livestock in the field; so Jacob held his peace until they came.
6 Then Hamor the father of Shechem went out to Jacob to speak with him.
7 And the sons of Jacob came in from the field when they heard it; and the men were grieved and very angry, because he had done a disgraceful thing in Israel by lying with Jacob’s daughter, a thing which ought not to be done.
8 But Hamor spoke with them, saying, “The soul of my son Shechem longs for your daughter. Please give her to him as a wife.
9 And make marriages with us; give your daughters to us, and take our daughters to yourselves.
10 So you shall dwell with us, and the land shall be before you. Dwell and trade in it, and acquire possessions for yourselves in it.”
11 Then Shechem said to her father and her brothers, “Let me find favor in your eyes, and whatever you say to me I will give.
12 Ask me ever so much dowry and gift, and I will give according to what you say to me; but give me the young woman as a wife.”
13 But the sons of Jacob answered Shechem and Hamor his father, and spoke deceitfully, because he had defiled Dinah their sister.
14 And they said to them, “We cannot do this thing, to give our sister to one who is uncircumcised, for that would be a reproach to us.
15 But on this condition we will consent to you: If you will become as we are, if every male of you is circumcised,
16 then we will give our daughters to you, and we will take your daughters to us; and we will dwell with you, and we will become one people.
17 But if you will not heed us and be circumcised, then we will take our daughter and be gone.”
18 And their words pleased Hamor and Shechem, Hamor’s son.
19 So the young man did not delay to do the thing, because he delighted in Jacob’s daughter. He was more honorable than all the household of his father.
20 And Hamor and Shechem his son came to the gate of their city, and spoke with the men of their city, saying:
21 “These men are at peace with us. Therefore let them dwell in the land and trade in it. For indeed the land is large enough for them. Let us take their daughters to us as wives, and let us give them our daughters.
22 Only on this condition will the men consent to dwell with us, to be one people: if every male among us is circumcised as they are circumcised.
23 Will not their livestock, their property, and every animal of theirs be ours? Only let us consent to them, and they will dwell with us.”
24 And all who went out of the gate of his city heeded Hamor and Shechem his son; every male was circumcised, all who went out of the gate of his city.
25 Now it came to pass on the third day, when they were in pain, that two of the sons of Jacob, Simeon and Levi, Dinah’s brothers, each took his sword and came boldly upon the city and killed all the males.
26 And they killed Hamor and Shechem his son with the edge of the sword, and took Dinah from Shechem’s house, and went out.
27 The sons of Jacob came upon the slain, and plundered the city, because their sister had been defiled.
28 They took their sheep, their oxen, and their donkeys, what was in the city and what was in the field,
29 and all their wealth. All their little ones and their wives they took captive; and they plundered even all that was in the houses.
30 Then Jacob said to Simeon and Levi, “You have troubled me by making me obnoxious among the inhabitants of the land, among the Canaanites and the Perizzites; and since I am few in number, they will gather themselves together against me and kill me. I shall be destroyed, my household and I.”
31 But they said, “Should he treat our sister like a harlot?”`,
  },
  35: {
    title: 'Jacob’s Return to Bethel',
    text: `Jacob’s Return to Bethel
1 Then God said to Jacob, “Arise, go up to Bethel and dwell there; and make an altar there to God, who appeared to you when you fled from the face of Esau your brother.”
2 And Jacob said to his household and to all who were with him, “Put away the foreign gods that are among you, purify yourselves, and change your garments.
3 Then let us arise and go up to Bethel; and I will make an altar there to God, who answered me in the day of my distress and has been with me in the way which I have gone.”
4 So they gave Jacob all the foreign gods which were in their hands, and the earrings which were in their ears; and Jacob hid them under the terebinth tree which was by Shechem.
5 And they journeyed, and the terror of God was upon the cities that were all around them, and they did not pursue the sons of Jacob.
6 So Jacob came to Luz (that is, Bethel), which is in the land of Canaan, he and all the people who were with him.
7 And he built an altar there and called the place El Bethel, because there God appeared to him when he fled from the face of his brother.
8 Now Deborah, Rebekah’s nurse, died, and she was buried below Bethel under the terebinth tree. So the name of it was called Allon Bachuth.
9 Then God appeared to Jacob again, when he came from Padan Aram, and blessed him.
10 And God said to him, “Your name is Jacob; your name shall not be called Jacob anymore, but Israel shall be your name.” So He called his name Israel.
11 Also God said to him: “I am God Almighty. Be fruitful and multiply; a nation and a company of nations shall proceed from you, and kings shall come from your body.
12 The land which I gave Abraham and Isaac I give to you; and to your descendants after you I give this land.”
13 Then God went up from him in the place where He talked with him.
14 So Jacob set up a pillar in the place where He talked with him, a pillar of stone; and he poured a drink offering on it, and he poured oil on it.
15 And Jacob called the name of the place where God spoke with him, Bethel.
16 Then they journeyed from Bethel. And when there was but a little distance to go to Ephrath, Rachel labored in childbirth, and she had hard labor.
17 Now it came to pass, when she was in hard labor, that the midwife said to her, “Do not fear; you will have this son also.”
18 And so it was, as her soul was departing (for she died), that she called his name Ben-Oni; but his father called him Benjamin.
19 So Rachel died and was buried on the way to Ephrath (that is, Bethlehem).
20 And Jacob set a pillar on her grave, which is the pillar of Rachel’s grave to this day.
21 Then Israel journeyed and pitched his tent beyond the tower of Eder.
22 And it happened, when Israel dwelt in that land, that Reuben went and lay with Bilhah his father’s concubine; and Israel heard about it. Now the sons of Jacob were twelve:
23 the sons of Leah were Reuben, Jacob’s firstborn, and Simeon, Levi, Judah, Issachar, and Zebulun;
24 the sons of Rachel were Joseph and Benjamin;
25 the sons of Bilhah, Rachel’s maidservant, were Dan and Naphtali;
26 and the sons of Zilpah, Leah’s maidservant, were Gad and Asher. These were the sons of Jacob who were born to him in Padan Aram.
27 Then Jacob came to his father Isaac at Mamre, or Kirjath Arba (that is, Hebron), where Abraham and Isaac had dwelt.
28 Now the days of Isaac were one hundred and eighty years.
29 So Isaac breathed his last and died, and was gathered to his people, being old and full of days. And his sons Esau and Jacob buried him.`,
  },
  36: {
    title: 'The Family of Esau',
    text: `The Family of Esau
1 Now this is the genealogy of Esau, who is Edom.
2 Esau took his wives from the daughters of Canaan: Adah the daughter of Elon the Hittite; Aholibamah the daughter of Anah, the daughter of Zibeon the Hivite;
3 and Basemath, Ishmael’s daughter, sister of Nebajoth.
4 Now Adah bore Eliphaz to Esau, and Basemath bore Reuel.
5 And Aholibamah bore Jeush, Jaalam, and Korah. These were the sons of Esau who were born to him in the land of Canaan.
6 Then Esau took his wives, his sons, his daughters, and all the persons of his household, his cattle and all his animals, and all his goods which he had gained in the land of Canaan, and went to a country away from the presence of his brother Jacob.
7 For their possessions were too great for them to dwell together, and the land where they were strangers could not support them because of their livestock.
8 So Esau dwelt in Mount Seir. Esau is Edom.
9 And this is the genealogy of Esau the father of the Edomites in Mount Seir.
10 These were the names of Esau’s sons: Eliphaz the son of Adah the wife of Esau, and Reuel the son of Basemath the wife of Esau.
11 And the sons of Eliphaz were Teman, Omar, Zepho, Gatam, and Kenaz.
12 Now Timna was the concubine of Eliphaz, Esau’s son, and she bore Amalek to Eliphaz. These were the sons of Adah, Esau’s wife.
13 These were the sons of Reuel: Nahath, Zerah, Shammah, and Mizzah. These were the sons of Basemath, Esau’s wife.
14 These were the sons of Aholibamah, Esau’s wife, the daughter of Anah, the daughter of Zibeon. And she bore to Esau: Jeush, Jaalam, and Korah.
15 These were the chiefs of the sons of Esau. The sons of Eliphaz, the firstborn son of Esau, were Chief Teman, Chief Omar, Chief Zepho, Chief Kenaz,
16 Chief Korah, Chief Gatam, and Chief Amalek. These were the chiefs of Eliphaz in the land of Edom. They were the sons of Adah.
17 These were the sons of Reuel, Esau’s son: Chief Nahath, Chief Zerah, Chief Shammah, and Chief Mizzah. These were the chiefs of Reuel in the land of Edom. These were the sons of Basemath, Esau’s wife.
18 And these were the sons of Aholibamah, Esau’s wife: Chief Jeush, Chief Jaalam, and Chief Korah. These were the chiefs who descended from Aholibamah, Esau’s wife, the daughter of Anah.
19 These were the sons of Esau, who is Edom, and these were their chiefs.
20 These were the sons of Seir the Horite who inhabited the land: Lotan, Shobal, Zibeon, Anah,
21 Dishon, Ezer, and Dishan. These were the chiefs of the Horites, the sons of Seir, in the land of Edom.
22 And the sons of Lotan were Hori and Hemam. Lotan’s sister was Timna.
23 These were the sons of Shobal: Alvan, Manahath, Ebal, Shepho, and Onam.
24 These were the sons of Zibeon: both Ajah and Anah. This was the Anah who found the water in the wilderness as he pastured the donkeys of his father Zibeon.
25 These were the children of Anah: Dishon and Aholibamah the daughter of Anah.
26 These were the sons of Dishon: Hemdan, Eshban, Ithran, and Cheran.
27 These were the sons of Ezer: Bilhan, Zaavan, and Akan.
28 These were the sons of Dishan: Uz and Aran.
29 These were the chiefs of the Horites: Chief Lotan, Chief Shobal, Chief Zibeon, Chief Anah,
30 Chief Dishon, Chief Ezer, and Chief Dishan. These were the chiefs of the Horites, according to their chiefs in the land of Seir.
31 Now these were the kings who reigned in the land of Edom before any king reigned over the children of Israel:
32 Bela the son of Beor reigned in Edom, and the name of his city was Dinhabah.
33 And when Bela died, Jobab the son of Zerah of Bozrah reigned in his place.
34 When Jobab died, Husham of the land of the Temanites reigned in his place.
35 And when Husham died, Hadad the son of Bedad, who attacked Midian in the field of Moab, reigned in his place. And the name of his city was Avith.
36 When Hadad died, Samlah of Masrekah reigned in his place.
37 And when Samlah died, Saul of Rehoboth-by-the-River reigned in his place.
38 When Saul died, Baal-Hanan the son of Achbor reigned in his place.
39 And when Baal-Hanan the son of Achbor died, Hadar reigned in his place; and the name of his city was Pau. His wife’s name was Mehetabel, the daughter of Matred, the daughter of Mezahab.
40 And these were the names of the chiefs of Esau, according to their families and their places, by their names: Chief Timnah, Chief Alvah, Chief Jetheth,
41 Chief Aholibamah, Chief Elah, Chief Pinon,
42 Chief Kenaz, Chief Teman, Chief Mibzar,
43 Chief Magdiel, and Chief Iram. These were the chiefs of Edom, according to their dwelling places in the land of their possession. Esau was the father of the Edomites.`,
  },
  37: {
    title: 'Joseph Dreams of Greatness',
    text: `Joseph Dreams of Greatness
1 Now Jacob dwelt in the land where his father was a stranger, in the land of Canaan.
2 This is the history of Jacob. Joseph, being seventeen years old, was feeding the flock with his brothers. And the lad was with the sons of Bilhah and the sons of Zilpah, his father’s wives; and Joseph brought a bad report of them to his father.
3 Now Israel loved Joseph more than all his children, because he was the son of his old age. Also he made him a tunic of many colors.
4 But when his brothers saw that their father loved him more than all his brothers, they hated him and could not speak peaceably to him.
5 Now Joseph had a dream, and he told it to his brothers; and they hated him even more.
6 So he said to them, “Please hear this dream which I have dreamed:
7 There we were, binding sheaves in the field. Then behold, my sheaf arose and also stood upright; and indeed your sheaves stood all around and bowed down to my sheaf.”
8 And his brothers said to him, “Shall you indeed reign over us? Or shall you indeed have dominion over us?” So they hated him even more for his dreams and for his words.
9 Then he dreamed still another dream and told it to his brothers, and said, “Look, I have dreamed another dream. And this time, the sun, the moon, and the eleven stars bowed down to me.”
10 So he told it to his father and his brothers; and his father rebuked him and said to him, “What is this dream that you have dreamed? Shall your mother and I and your brothers indeed come to bow down to the earth before you?”
11 And his brothers envied him, but his father kept the matter in mind.
12 Then his brothers went to feed their father’s flock in Shechem.
13 And Israel said to Joseph, “Are not your brothers feeding the flock in Shechem? Come, I will send you to them.” So he said to him, “Here I am.”
14 Then he said to him, “Please go and see if it is well with your brothers and well with the flocks, and bring back word to me.” So he sent him out of the Valley of Hebron, and he went to Shechem.
15 Now a certain man found him, and there he was, wandering in the field. And the man asked him, saying, “What are you seeking?”
16 So he said, “I am seeking my brothers. Please tell me where they are feeding their flocks.”
17 And the man said, “They have departed from here, for I heard them say, ‘Let us go to Dothan.’ ” So Joseph went after his brothers and found them in Dothan.
18 Now when they saw him afar off, even before he came near them, they conspired against him to kill him.
19 Then they said to one another, “Look, this dreamer is coming!
20 Come therefore, let us now kill him and cast him into some pit; and we shall say, ‘Some wild beast has devoured him.’ We shall see what will become of his dreams!”
21 But Reuben heard it, and he delivered him out of their hands, and said, “Let us not kill him.”
22 And Reuben said to them, “Shed no blood, but cast him into this pit which is in the wilderness, and do not lay a hand on him”—that he might deliver him out of their hands, and bring him back to his father.
23 So it came to pass, when Joseph had come to his brothers, that they stripped Joseph of his tunic, the tunic of many colors that was on him.
24 Then they took him and cast him into a pit. And the pit was empty; there was no water in it.
25 And they sat down to eat a meal. Then they lifted their eyes and looked, and there was a company of Ishmaelites, coming from Gilead with their camels, bearing spices, balm, and myrrh, on their way to carry them down to Egypt.
26 So Judah said to his brothers, “What profit is there if we kill our brother and conceal his blood?
27 Come and let us sell him to the Ishmaelites, and let not our hand be upon him, for he is our brother and our flesh.” And his brothers listened.
28 Then Midianite traders passed by; so the brothers pulled Joseph up and lifted him out of the pit, and sold him to the Ishmaelites for twenty shekels of silver. And they took Joseph to Egypt.
29 Then Reuben returned to the pit, and indeed Joseph was not in the pit; and he tore his clothes.
30 And he returned to his brothers and said, “The lad is no more; and I, where shall I go?”
31 So they took Joseph’s tunic, killed a kid of the goats, and dipped the tunic in the blood.
32 Then they sent the tunic of many colors, and they brought it to their father and said, “We have found this. Do you know whether it is your son’s tunic or not?”
33 And he recognized it and said, “It is my son’s tunic. A wild beast has devoured him. Without doubt Joseph is torn to pieces.”
34 Then Jacob tore his clothes, put sackcloth on his waist, and mourned for his son many days.
35 And all his sons and all his daughters arose to comfort him; but he refused to be comforted, and he said, “For I shall go down into the grave to my son in mourning.” Thus his father wept for him.
36 Now the Midianites had sold him in Egypt to Potiphar, an officer of Pharaoh and captain of the guard.`,
  },
  38: {
    title: 'Judah and Tamar',
    text: `Judah and Tamar
1 It came to pass at that time that Judah departed from his brothers, and visited a certain Adullamite whose name was Hirah.
2 And Judah saw there a daughter of a certain Canaanite whose name was Shua, and he married her and went in to her.
3 So she conceived and bore a son, and he called his name Er.
4 She conceived again and bore a son, and she called his name Onan.
5 And she conceived yet again and bore a son, and called his name Shelah. He was at Chezib when she bore him.
6 Then Judah took a wife for Er his firstborn, and her name was Tamar.
7 But Er, Judah’s firstborn, was wicked in the sight of the Lord, and the Lord killed him.
8 And Judah said to Onan, “Go in to your brother’s wife and marry her, and raise up an heir to your brother.”
9 But Onan knew that the heir would not be his; and it came to pass, when he went in to his brother’s wife, that he emitted on the ground, lest he should give an heir to his brother.
10 And the thing which he did displeased the Lord; therefore He killed him also.
11 Then Judah said to Tamar his daughter-in-law, “Remain a widow in your father’s house till my son Shelah is grown.” For he said, “Lest he also die like his brothers.” And Tamar went and dwelt in her father’s house.
12 Now in the process of time the daughter of Shua, Judah’s wife, died; and Judah was comforted, and went up to his sheepshearers at Timnah, he and his friend Hirah the Adullamite.
13 And it was told Tamar, saying, “Look, your father-in-law is going up to Timnah to shear his sheep.”
14 So she took off her widow’s garments, covered herself with a veil and wrapped herself, and sat in an open place which was on the way to Timnah; for she saw that Shelah was grown, and she was not given to him as a wife.
15 When Judah saw her, he thought she was a harlot, because she had covered her face.
16 Then he turned to her by the way, and said, “Please let me come in to you”; for he did not know that she was his daughter-in-law. So she said, “What will you give me, that you may come in to me?”
17 And he said, “I will send a young goat from the flock.” So she said, “Will you give me a pledge till you send it?”
18 Then he said, “What pledge shall I give you?” So she said, “Your signet and cord, and your staff that is in your hand.” Then he gave them to her, and went in to her, and she conceived by him.
19 So she arose and went away, and laid aside her veil and put on the garments of her widowhood.
20 And Judah sent the young goat by the hand of his friend the Adullamite, to receive his pledge from the woman’s hand, but he did not find her.
21 Then he asked the men of that place, saying, “Where is the harlot who was openly by the roadside?” And they said, “There was no harlot in this place.”
22 So he returned to Judah and said, “I cannot find her. Also, the men of the place said there was no harlot in this place.”
23 Then Judah said, “Let her take them for herself, lest we be shamed; for I sent this young goat and you have not found her.”
24 And it came to pass, about three months after, that Judah was told, saying, “Tamar your daughter-in-law has played the harlot; furthermore she is with child by harlotry.” So Judah said, “Bring her out and let her be burned!”
25 When she was brought out, she sent to her father-in-law, saying, “By the man to whom these belong, I am with child.” And she said, “Please determine whose these are—the signet and cord, and staff.”
26 So Judah acknowledged them and said, “She has been more righteous than I, because I did not give her to Shelah my son.” And he never knew her again.
27 Now it came to pass, at the time for giving birth, that behold, twins were in her womb.
28 And so it was, when she was giving birth, that the one put out his hand; and the midwife took a scarlet thread and bound it on his hand, saying, “This one came out first.”
29 Then it happened, as he drew back his hand, that his brother came out unexpectedly; and she said, “How did you break through? This breach be upon you!” Therefore his name was called Perez.
30 Afterward his brother came out who had the scarlet thread on his hand. And his name was called Zerah.`,
  },
  39: {
    title: 'Joseph a Slave in Egypt',
    text: `Joseph a Slave in Egypt
1 Now Joseph had been taken down to Egypt. And Potiphar, an officer of Pharaoh, captain of the guard, an Egyptian, bought him from the Ishmaelites who had taken him down there.
2 The Lord was with Joseph, and he was a successful man; and he was in the house of his master the Egyptian.
3 And his master saw that the Lord was with him and that the Lord made all he did to prosper in his hand.
4 So Joseph found favor in his sight, and served him. Then he made him overseer of his house, and all that he had he put under his authority.
5 So it was, from the time that he had made him overseer of his house and all that he had, that the Lord blessed the Egyptian’s house for Joseph’s sake; and the blessing of the Lord was on all that he had in the house and in the field.
6 Thus he left all that he had in Joseph’s hand, and he did not know what he had except for the bread which he ate. Now Joseph was handsome in form and appearance.
7 And it came to pass after these things that his master’s wife cast longing eyes on Joseph, and she said, “Lie with me.”
8 But he refused and said to his master’s wife, “Look, my master does not know what is with me in the house, and he has committed all that he has to my hand.
9 There is no one greater in this house than I, nor has he kept back anything from me but you, because you are his wife. How then can I do this great wickedness, and sin against God?”
10 So it was, as she spoke to Joseph day by day, that he did not heed her, to lie with her or to be with her.
11 But it happened about this time, when Joseph went into the house to do his work, and none of the men of the house was inside,
12 that she caught him by his garment, saying, “Lie with me.” But he left his garment in her hand, and fled and ran outside.
13 And so it was, when she saw that he had left his garment in her hand and fled outside,
14 that she called to the men of her house and spoke to them, saying, “See, he has brought in to us a Hebrew to mock us. He came in to me to lie with me, and I cried out with a loud voice.
15 And it happened, when he heard that I lifted my voice and cried out, that he left his garment with me, and fled and went outside.”
16 So she kept his garment with her until his master came home.
17 Then she spoke to him with words like these, saying, “The Hebrew servant whom you brought to us came in to me to mock me;
18 so it happened, as I lifted my voice and cried out, that he left his garment with me and fled outside.”
19 So it was, when his master heard the words which his wife spoke to him, saying, “Your servant did to me after this manner,” that his anger was aroused.
20 Then Joseph’s master took him and put him into the prison, a place where the king’s prisoners were confined. And he was there in the prison.
21 But the Lord was with Joseph and showed him mercy, and He gave him favor in the sight of the keeper of the prison.
22 And the keeper of the prison committed to Joseph’s hand all the prisoners who were in the prison; whatever they did there, it was his doing.
23 The keeper of the prison did not look into anything that was under Joseph’s authority, because the Lord was with him; and whatever he did, the Lord made it prosper.`,
  },
  40: {
    title: 'The Prisoners’ Dreams',
    text: `The Prisoners’ Dreams
1 It came to pass after these things that the butler and the baker of the king of Egypt offended their lord, the king of Egypt.
2 And Pharaoh was angry with his two officers, the chief butler and the chief baker.
3 So he put them in custody in the house of the captain of the guard, in the prison, the place where Joseph was confined.
4 And the captain of the guard charged Joseph with them, and he served them; so they were in custody for a while.
5 Then the butler and the baker of the king of Egypt, who were confined in the prison, had a dream, both of them, each man’s dream in one night and each man’s dream with its own interpretation.
6 And Joseph came in to them in the morning and looked at them, and saw that they were sad.
7 So he asked Pharaoh’s officers who were with him in the custody of his lord’s house, saying, “Why do you look so sad today?”
8 And they said to him, “We each have had a dream, and there is no interpreter of it.” So Joseph said to them, “Do not interpretations belong to God? Tell them to me, please.”
9 Then the chief butler told his dream to Joseph, and said to him, “Behold, in my dream a vine was before me,
10 and in the vine were three branches; it was as though it budded, its blossoms shot forth, and its clusters brought forth ripe grapes.
11 Then Pharaoh’s cup was in my hand; and I took the grapes and pressed them into Pharaoh’s cup, and placed the cup in Pharaoh’s hand.”
12 And Joseph said to him, “This is the interpretation of it: The three branches are three days.
13 Now within three days Pharaoh will lift up your head and restore you to your place, and you will put Pharaoh’s cup in his hand according to the former manner, when you were his butler.
14 But remember me when it is well with you, and please show kindness to me; make mention of me to Pharaoh, and get me out of this house.
15 For indeed I was stolen away from the land of the Hebrews; and also I have done nothing here that they should put me into the dungeon.”
16 When the chief baker saw that the interpretation was good, he said to Joseph, “I also was in my dream, and there were three white baskets on my head.
17 In the uppermost basket were all kinds of baked goods for Pharaoh, and the birds ate them out of the basket on my head.”
18 So Joseph answered and said, “This is the interpretation of it: The three baskets are three days.
19 Within three days Pharaoh will lift off your head from you and hang you on a tree; and the birds will eat your flesh from you.”
20 Now it came to pass on the third day, which was Pharaoh’s birthday, that he made a feast for all his servants; and he lifted up the head of the chief butler and of the chief baker among his servants.
21 Then he restored the chief butler to his butlership again, and he placed the cup in Pharaoh’s hand.
22 But he hanged the chief baker, as Joseph had interpreted to them.
23 Yet the chief butler did not remember Joseph, but forgot him.`,
  },
  41: {
    title: 'Pharaoh’s Dreams',
    text: `Pharaoh’s Dreams
1 Then it came to pass, at the end of two full years, that Pharaoh had a dream; and behold, he stood by the river.
2 Suddenly there came up out of the river seven cows, fine looking and fat; and they fed in the meadow.
3 Then behold, seven other cows came up after them out of the river, ugly and gaunt, and stood by the other cows on the bank of the river.
4 And the ugly and gaunt cows ate up the seven fine looking and fat cows. So Pharaoh awoke.
5 He slept and dreamed a second time; and suddenly seven heads of grain came up on one stalk, plump and good.
6 Then behold, seven thin heads, blighted by the east wind, sprang up after them.
7 And the seven thin heads devoured the seven plump and full heads. So Pharaoh awoke, and indeed, it was a dream.
8 Now it came to pass in the morning that his spirit was troubled, and he sent and called for all the magicians of Egypt and all its wise men. And Pharaoh told them his dreams, but there was no one who could interpret them for Pharaoh.
9 Then the chief butler spoke to Pharaoh, saying: “I remember my faults this day.
10 When Pharaoh was angry with his servants, and put me in custody in the house of the captain of the guard, both me and the chief baker,
11 we each had a dream in one night, he and I. Each of us dreamed according to the interpretation of his own dream.
12 Now there was a young Hebrew man with us there, a servant of the captain of the guard. And we told him, and he interpreted our dreams for us; to each man he interpreted according to his own dream.
13 And it came to pass, just as he interpreted for us, so it happened. He restored me to my office, and he hanged him.”
14 Then Pharaoh sent and called Joseph, and they brought him quickly out of the dungeon; and he shaved, changed his clothing, and came to Pharaoh.
15 And Pharaoh said to Joseph, “I have had a dream, and there is no one who can interpret it. But I have heard it said of you that you can understand a dream, to interpret it.”
16 So Joseph answered Pharaoh, saying, “It is not in me; God will give Pharaoh an answer of peace.”
17 Then Pharaoh said to Joseph: “Behold, in my dream I stood on the bank of the river.
18 Suddenly seven cows came up out of the river, fine looking and fat; and they fed in the meadow.
19 Then behold, seven other cows came up after them, poor and very ugly and gaunt, such ugliness as I have never seen in all the land of Egypt.
20 And the gaunt and ugly cows ate up the first seven, the fat cows.
21 When they had eaten them up, no one would have known that they had eaten them, for they were just as ugly as at the beginning. So I awoke.
22 Also I saw in my dream, and suddenly seven heads came up on one stalk, full and good.
23 Then behold, seven heads, withered, thin, and blighted by the east wind, sprang up after them.
24 And the thin heads devoured the seven good heads. So I told this to the magicians, but there was no one who could explain it to me.”
25 Then Joseph said to Pharaoh, “The dreams of Pharaoh are one; God has shown Pharaoh what He is about to do:
26 The seven good cows are seven years, and the seven good heads are seven years; the dreams are one.
27 And the seven thin and ugly cows which came up after them are seven years, and the seven empty heads blighted by the east wind are seven years of famine.
28 This is the thing which I have spoken to Pharaoh. God has shown Pharaoh what He is about to do.
29 Indeed seven years of great plenty will come throughout all the land of Egypt;
30 but after them seven years of famine will arise, and all the plenty will be forgotten in the land of Egypt; and the famine will deplete the land.
31 So the plenty will not be known in the land because of the famine following, for it will be very severe.
32 And the dream was repeated to Pharaoh twice because the thing is established by God, and God will shortly bring it to pass.
33 “Now therefore, let Pharaoh select a discerning and wise man, and set him over the land of Egypt.
34 Let Pharaoh do this, and let him appoint officers over the land, to collect one-fifth of the produce of the land of Egypt in the seven plentiful years.
35 And let them gather all the food of those good years that are coming, and store up grain under the authority of Pharaoh, and let them keep food in the cities.
36 Then that food shall be as a reserve for the land for the seven years of famine which shall be in the land of Egypt, that the land may not perish during the famine.”
37 So the advice was good in the eyes of Pharaoh and in the eyes of all his servants.
38 And Pharaoh said to his servants, “Can we find such a one as this, a man in whom is the Spirit of God?”
39 Then Pharaoh said to Joseph, “Inasmuch as God has shown you all this, there is no one as discerning and wise as you.
40 You shall be over my house, and all my people shall be ruled according to your word; only in regard to the throne will I be greater than you.”
41 And Pharaoh said to Joseph, “See, I have set you over all the land of Egypt.”
42 Then Pharaoh took his signet ring off his hand and put it on Joseph’s hand; and he clothed him in garments of fine linen and put a gold chain around his neck.
43 And he had him ride in the second chariot which he had; and they cried out before him, “Bow the knee!” So he set him over all the land of Egypt.
44 Pharaoh also said to Joseph, “I am Pharaoh, and without your consent no man may lift his hand or foot in all the land of Egypt.”
45 And Pharaoh called Joseph’s name Zaphnath-Paaneah. And he gave him as a wife Asenath, the daughter of Poti-Pherah priest of On. So Joseph went out over all the land of Egypt.
46 Joseph was thirty years old when he stood before Pharaoh king of Egypt. And Joseph went out from the presence of Pharaoh, and went throughout all the land of Egypt.
47 Now in the seven plentiful years the ground brought forth abundantly.
48 So he gathered up all the food of the seven years which were in the land of Egypt, and laid up the food in the cities; he laid up in every city the food of the fields which surrounded them.
49 Joseph gathered very much grain, as the sand of the sea, until he stopped counting, for it was immeasurable.
50 And to Joseph were born two sons before the years of famine came, whom Asenath, the daughter of Poti-Pherah priest of On, bore to him.
51 Joseph called the name of the firstborn Manasseh: “For God has made me forget all my toil and all my father’s house.”
52 And the name of the second he called Ephraim: “For God has caused me to be fruitful in the land of my affliction.”
53 Then the seven years of plenty which were in the land of Egypt ended,
54 and the seven years of famine began to come, as Joseph had said. The famine was in all lands, but in all the land of Egypt there was bread.
55 So when all the land of Egypt was famished, the people cried to Pharaoh for bread. Then Pharaoh said to all the Egyptians, “Go to Joseph; whatever he says to you, do.”
56 The famine was over all the face of the earth, and Joseph opened all the storehouses and sold to the Egyptians. And the famine became severe in the land of Egypt.
57 So all countries came to Joseph in Egypt to buy grain, because the famine was severe in all lands.`,
  },
};

const GENESIS_31_TO_41_MILESTONES: Record<number, GenesisMilestoneSpec[]> = {
  31: [
    { day: 1, startVerse: 1, endVerse: 9, title: 'Time to Return Home', subtitle: 'The Lord calls Jacob back', objective: 'Walk to Beacon 1 to hear God’s command to Jacob.' },
    { day: 2, startVerse: 10, endVerse: 16, title: 'Dream of the Flocks', subtitle: 'Rachel and Leah agree', objective: 'Walk to Beacon 2 in the pasture field.' },
    { day: 3, startVerse: 17, endVerse: 24, title: 'Flight Toward Gilead', subtitle: 'Laban warned in a dream', objective: 'Walk to Beacon 3 on the mountain road.' },
    { day: 4, startVerse: 25, endVerse: 35, title: 'Search of the Tents', subtitle: 'Household idols hidden', objective: 'Walk to Beacon 4 among the mountain tents.' },
    { day: 5, startVerse: 36, endVerse: 42, title: 'Twenty Years of Labor', subtitle: 'God saw Jacob’s affliction', objective: 'Walk to Beacon 5 to hear Jacob’s defense.' },
    { day: 6, startVerse: 43, endVerse: 55, title: 'Covenant at Mizpah', subtitle: 'Heap and pillar of witness', objective: 'Walk to the summit beacon to complete Genesis 31.' },
  ],
  32: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'Angels at Mahanaim', subtitle: '“This is God’s camp”', objective: 'Walk to Beacon 1 as messengers go to Esau.' },
    { day: 2, startVerse: 6, endVerse: 8, title: 'Two Companies', subtitle: 'Four hundred men approach', objective: 'Walk to Beacon 2 to prepare the camp.' },
    { day: 3, startVerse: 9, endVerse: 12, title: 'Jacob’s Humble Prayer', subtitle: '“Deliver me, I pray”', objective: 'Walk to Beacon 3 to hear Jacob’s prayer.' },
    { day: 4, startVerse: 13, endVerse: 21, title: 'Droves of Gifts Sent Ahead', subtitle: 'Seeking favor with Esau', objective: 'Walk to Beacon 4 beside the gift droves.' },
    { day: 5, startVerse: 22, endVerse: 27, title: 'Wrestling at Jabbok', subtitle: 'Until the breaking of day', objective: 'Walk to Beacon 5 by the ford of Jabbok.' },
    { day: 6, startVerse: 28, endVerse: 32, title: 'Renamed Israel at Peniel', subtitle: 'Dawn rises on a changed man', objective: 'Walk to the summit beacon to complete Genesis 32.' },
  ],
  33: [
    { day: 1, startVerse: 1, endVerse: 3, title: 'Bowing Seven Times', subtitle: 'Esau draws near with 400 men', objective: 'Walk to Beacon 1 to meet Esau approaching.' },
    { day: 2, startVerse: 4, endVerse: 7, title: 'Esau Embraces Jacob', subtitle: 'Tears of reconciliation', objective: 'Walk to Beacon 2 to witness the brothers’ reunion.' },
    { day: 3, startVerse: 8, endVerse: 11, title: 'Receiving the Blessing', subtitle: '“God has dealt graciously”', objective: 'Walk to Beacon 3 as gifts are accepted.' },
    { day: 4, startVerse: 12, endVerse: 16, title: 'Parting in Peace', subtitle: 'Esau returns to Seir', objective: 'Walk to Beacon 4 along the southward road.' },
    { day: 5, startVerse: 17, endVerse: 17, title: 'Booths at Succoth', subtitle: 'Rest for flocks and family', objective: 'Walk to Beacon 5 by the shelters of Succoth.' },
    { day: 6, startVerse: 18, endVerse: 20, title: 'Altar at Shechem', subtitle: 'El Elohe Israel', objective: 'Walk to the summit beacon to complete Genesis 33.' },
  ],
  34: [
    { day: 1, startVerse: 1, endVerse: 4, title: 'Dinah Visits Shechem', subtitle: 'Wrong done to Jacob’s house', objective: 'Walk to Beacon 1 outside the city.' },
    { day: 2, startVerse: 5, endVerse: 12, title: 'Hamor’s Proposal', subtitle: 'Jacob’s sons hear the news', objective: 'Walk to Beacon 2 to witness the tense council.' },
    { day: 3, startVerse: 13, endVerse: 19, title: 'A Deceitful Condition', subtitle: 'Terms demanded of Shechem', objective: 'Walk to Beacon 3 by the elders’ meeting.' },
    { day: 4, startVerse: 20, endVerse: 24, title: 'At the City Gate', subtitle: 'Men of Shechem consent', objective: 'Walk to Beacon 4 at the city gate.' },
    { day: 5, startVerse: 25, endVerse: 29, title: 'Simeon and Levi’s Revenge', subtitle: 'Dinah rescued with bloodshed', objective: 'Walk to Beacon 5 to witness the aftermath.' },
    { day: 6, startVerse: 30, endVerse: 31, title: 'Jacob’s Heavy Rebuke', subtitle: 'Fear of surrounding nations', objective: 'Walk to the summit beacon to complete Genesis 34.' },
  ],
  35: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'Putting Away Foreign Gods', subtitle: 'Journey back to Bethel', objective: 'Walk to Beacon 1 beneath the tree at Shechem.' },
    { day: 2, startVerse: 6, endVerse: 8, title: 'Altar at El Bethel', subtitle: 'Deborah buried at Allon Bachuth', objective: 'Walk to Beacon 2 beside Bethel’s altar.' },
    { day: 3, startVerse: 9, endVerse: 15, title: 'Promise Confirmed to Israel', subtitle: 'Anointed pillar of stone', objective: 'Walk to Beacon 3 to honor God’s renewal.' },
    { day: 4, startVerse: 16, endVerse: 20, title: 'Benjamin Born, Rachel Passes', subtitle: 'Pillar on the way to Ephrath', objective: 'Walk to Beacon 4 near Bethlehem’s road.' },
    { day: 5, startVerse: 21, endVerse: 26, title: 'Twelve Sons of Jacob', subtitle: 'Foundations of Israel’s tribes', objective: 'Walk to Beacon 5 to recall the twelve sons.' },
    { day: 6, startVerse: 27, endVerse: 29, title: 'Death of Isaac at 180', subtitle: 'Buried by Esau and Jacob', objective: 'Walk to the summit beacon to complete Genesis 35.' },
  ],
  36: [
    { day: 1, startVerse: 1, endVerse: 8, title: 'Esau Moves to Mount Seir', subtitle: 'Possessions too great together', objective: 'Walk to Beacon 1 along the road to Edom.' },
    { day: 2, startVerse: 9, endVerse: 14, title: 'Sons of Esau', subtitle: 'Adah, Basemath, and Aholibamah', objective: 'Walk to Beacon 2 to trace Esau’s household.' },
    { day: 3, startVerse: 15, endVerse: 19, title: 'Chiefs of Edom', subtitle: 'Lineage across Mount Seir', objective: 'Walk to Beacon 3 overlooking the red cliffs.' },
    { day: 4, startVerse: 20, endVerse: 30, title: 'Sons of Seir the Horite', subtitle: 'Springs in the wilderness', objective: 'Walk to Beacon 4 in the hill country of Seir.' },
    { day: 5, startVerse: 31, endVerse: 39, title: 'Kings of Edom', subtitle: 'Before Israel had a king', objective: 'Walk to Beacon 5 to survey Edom’s rulers.' },
    { day: 6, startVerse: 40, endVerse: 43, title: 'Dwelling Places of Edom', subtitle: 'Father of the Edomites', objective: 'Walk to the summit beacon to complete Genesis 36.' },
  ],
  37: [
    { day: 1, startVerse: 1, endVerse: 4, title: 'The Tunic of Many Colors', subtitle: 'Favored son at seventeen', objective: 'Walk to Beacon 1 to begin Joseph’s journey.' },
    { day: 2, startVerse: 5, endVerse: 11, title: 'Two Dreams of Greatness', subtitle: 'Sheaves, sun, moon, and stars', objective: 'Walk to Beacon 2 in the harvest field.' },
    { day: 3, startVerse: 12, endVerse: 17, title: 'Seeking His Brothers', subtitle: 'From Hebron to Dothan', objective: 'Walk to Beacon 3 along the northern road.' },
    { day: 4, startVerse: 18, endVerse: 24, title: 'Cast into the Empty Pit', subtitle: 'Reuben saves Joseph’s life', objective: 'Walk to Beacon 4 beside the dry pit.' },
    { day: 5, startVerse: 25, endVerse: 28, title: 'Sold for Twenty Shekels', subtitle: 'Caravan bound for Egypt', objective: 'Walk to Beacon 5 along the spice caravan trail.' },
    { day: 6, startVerse: 29, endVerse: 36, title: 'Jacob Mourns & Potiphar Buys', subtitle: 'The road leads into Egypt', objective: 'Walk to the summit beacon to complete Genesis 37.' },
  ],
  38: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'Judah’s Family in Adullam', subtitle: 'Er, Onan, and Shelah', objective: 'Walk to Beacon 1 in the hill country.' },
    { day: 2, startVerse: 6, endVerse: 11, title: 'Tamar Left Waiting', subtitle: 'Sent to her father’s house', objective: 'Walk to Beacon 2 to hear Judah’s promise.' },
    { day: 3, startVerse: 12, endVerse: 19, title: 'The Pledge at Timnah', subtitle: 'Signet, cord, and staff', objective: 'Walk to Beacon 3 along the road to Timnah.' },
    { day: 4, startVerse: 20, endVerse: 23, title: 'Unfound by the Roadside', subtitle: 'Hirah returns with the goat', objective: 'Walk to Beacon 4 at the crossroads.' },
    { day: 5, startVerse: 24, endVerse: 26, title: '“More Righteous Than I”', subtitle: 'Judah recognizes his pledge', objective: 'Walk to Beacon 5 to witness Judah’s confession.' },
    { day: 6, startVerse: 27, endVerse: 30, title: 'Birth of Perez and Zerah', subtitle: 'Scarlet thread on the hand', objective: 'Walk to the summit beacon to complete Genesis 38.' },
  ],
  39: [
    { day: 1, startVerse: 1, endVerse: 6, title: 'Overseer in Potiphar’s House', subtitle: 'The Lord made all prosper', objective: 'Walk to Beacon 1 inside Potiphar’s estate.' },
    { day: 2, startVerse: 7, endVerse: 10, title: 'Integrity Against Temptation', subtitle: '“Sin against God?”', objective: 'Walk to Beacon 2 to honor Joseph’s faithfulness.' },
    { day: 3, startVerse: 11, endVerse: 15, title: 'Fleeing Without His Garment', subtitle: 'Falsely accused before the house', objective: 'Walk to Beacon 3 outside the courtyard.' },
    { day: 4, startVerse: 16, endVerse: 19, title: 'Potiphar’s Anger', subtitle: 'An unjust report believed', objective: 'Walk to Beacon 4 before the master’s hall.' },
    { day: 5, startVerse: 20, endVerse: 20, title: 'Cast into the King’s Prison', subtitle: 'Confined yet not forsaken', objective: 'Walk to Beacon 5 at the prison gate.' },
    { day: 6, startVerse: 21, endVerse: 23, title: 'The Lord Was with Joseph', subtitle: 'Favored even in prison', objective: 'Walk to the summit beacon to complete Genesis 39.' },
  ],
  40: [
    { day: 1, startVerse: 1, endVerse: 4, title: 'Two Officers in Custody', subtitle: 'Butler and baker placed with Joseph', objective: 'Walk to Beacon 1 inside the royal prison.' },
    { day: 2, startVerse: 5, endVerse: 8, title: '“Interpretations Belong to God”', subtitle: 'Joseph notices their sadness', objective: 'Walk to Beacon 2 to listen to the prisoners.' },
    { day: 3, startVerse: 9, endVerse: 11, title: 'The Butler’s Dream', subtitle: 'Three branches and ripe grapes', objective: 'Walk to Beacon 3 to hear the butler’s dream.' },
    { day: 4, startVerse: 12, endVerse: 15, title: 'Three Days to Restoration', subtitle: '“Remember me when it is well”', objective: 'Walk to Beacon 4 to hear Joseph’s plea.' },
    { day: 5, startVerse: 16, endVerse: 19, title: 'The Baker’s Dream', subtitle: 'Three baskets and the birds', objective: 'Walk to Beacon 5 to hear the solemn meaning.' },
    { day: 6, startVerse: 20, endVerse: 23, title: 'Fulfilled Yet Forgotten', subtitle: 'Pharaoh’s birthday feast', objective: 'Walk to the summit beacon to complete Genesis 40.' },
  ],
  41: [
    { day: 1, startVerse: 1, endVerse: 8, title: 'Pharaoh’s Troubling Dreams', subtitle: 'Cows and heads of grain', objective: 'Walk to Beacon 1 beside Egypt’s river.' },
    { day: 2, startVerse: 9, endVerse: 16, title: 'Summoned from the Dungeon', subtitle: '“God will give an answer of peace”', objective: 'Walk to Beacon 2 before Pharaoh’s throne.' },
    { day: 3, startVerse: 17, endVerse: 32, title: 'Seven Plenty, Seven Famine', subtitle: 'The dream repeated twice', objective: 'Walk to Beacon 3 to hear the interpretation.' },
    { day: 4, startVerse: 33, endVerse: 36, title: 'Counsel to Store One-Fifth', subtitle: 'Preparing reserves for Egypt', objective: 'Walk to Beacon 4 by the royal storehouses.' },
    { day: 5, startVerse: 37, endVerse: 46, title: 'Second in Command of Egypt', subtitle: 'Ring, linen, gold chain, and chariot', objective: 'Walk to Beacon 5 to celebrate Joseph’s rise.' },
    { day: 6, startVerse: 47, endVerse: 57, title: 'Manasseh, Ephraim & Grain for All', subtitle: 'Bread in Egypt during famine', objective: 'Walk to the summit beacon to complete Genesis 41.' },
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

export function getGenesis31to41Chapter(chapter: number): ParsedGenesisChapter | null {
  if (chapter < 31 || chapter > 41) return null;
  const cached = PARSED_CACHE.get(chapter);
  if (cached) return cached;

  const raw = RAW_GENESIS_31_TO_41[chapter];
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

export function getGenesis31to41Milestones(chapter: number): GenesisMilestone[] | null {
  const specs = GENESIS_31_TO_41_MILESTONES[chapter];
  if (!specs) return null;
  const parsed = getGenesis31to41Chapter(chapter);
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

export function hasGenesis31to41Chapter(bookId: string, chapter: number): boolean {
  return bookId === 'genesis' && chapter >= 31 && chapter <= 41;
}

export function releaseGenesis31to41Cache(): void {
  PARSED_CACHE.clear();
}
