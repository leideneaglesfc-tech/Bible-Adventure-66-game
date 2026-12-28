// Dedicated lazy-loaded scripture data module for Genesis Chapters 42–50.
// Keeps the main 3D engine bundle lean for mobile browsers while providing
// exact verbatim user-supplied NKJV text and chronological beacon milestones.

import type {
  ChapterVerseEntry,
  GenesisMilestone,
  GenesisMilestoneSpec,
  ParsedGenesisChapter,
} from './genesis2to11';

const RAW_GENESIS_42_TO_50: Record<number, { title: string; text: string }> = {
  42: {
    title: 'Joseph’s Brothers Go to Egypt',
    text: `Joseph’s Brothers Go to Egypt
1 When Jacob saw that there was grain in Egypt, Jacob said to his sons, “Why do you look at one another?”
2 And he said, “Indeed I have heard that there is grain in Egypt; go down to that place and buy for us there, that we may live and not die.”
3 So Joseph’s ten brothers went down to buy grain in Egypt.
4 But Jacob did not send Joseph’s brother Benjamin with his brothers, for he said, “Lest some calamity befall him.”
5 And the sons of Israel went to buy grain among those who journeyed, for the famine was in the land of Canaan.
6 Now Joseph was governor over the land; and it was he who sold to all the people of the land. And Joseph’s brothers came and bowed down before him with their faces to the earth.
7 Joseph saw his brothers and recognized them, but he acted as a stranger to them and spoke roughly to them. Then he said to them, “Where do you come from?” And they said, “From the land of Canaan to buy food.”
8 So Joseph recognized his brothers, but they did not recognize him.
9 Then Joseph remembered the dreams which he had dreamed about them, and said to them, “You are spies! You have come to see the nakedness of the land!”
10 And they said to him, “No, my lord, but your servants have come to buy food.
11 We are all one man’s sons; we are honest men; your servants are not spies.”
12 But he said to them, “No, but you have come to see the nakedness of the land.”
13 And they said, “Your servants are twelve brothers, the sons of one man in the land of Canaan; and in fact, the youngest is with our father today, and one is no more.”
14 But Joseph said to them, “It is as I spoke to you, saying, ‘You are spies!’
15 In this manner you shall be tested: By the life of Pharaoh, you shall not leave this place unless your youngest brother comes here.
16 Send one of you, and let him bring your brother; and you shall be kept in prison, that your words may be tested to see whether there is any truth in you; or else, by the life of Pharaoh, surely you are spies!”
17 So he put them all together in prison three days.
18 Then Joseph said to them the third day, “Do this and live, for I fear God:
19 If you are honest men, let one of your brothers be confined to your prison house; but you, go and carry grain for the famine of your houses.
20 And bring your youngest brother to me; so your words will be verified, and you shall not die.” And they did so.
21 Then they said to one another, “We are truly guilty concerning our brother, for we saw the anguish of his soul when he pleaded with us, and we would not hear; therefore this distress has come upon us.”
22 And Reuben answered them, saying, “Did I not speak to you, saying, ‘Do not sin against the boy’; and you would not listen? Therefore behold, his blood is now required of us.”
23 But they did not know that Joseph understood them, for he spoke to them through an interpreter.
24 And he turned himself away from them and wept. Then he returned to them again, and talked with them. And he took Simeon from them and bound him before their eyes.
The Brothers Return to Canaan
25 Then Joseph gave a command to fill their sacks with grain, to restore every man’s money to his sack, and to give them provisions for the journey. Thus he did for them.
26 So they loaded their donkeys with the grain and departed from there.
27 But as one of them opened his sack to give his donkey feed at the encampment, he saw his money; and there it was, in the mouth of his sack.
28 So he said to his brothers, “My money has been restored, and there it is, in my sack!” Then their hearts failed them and they were afraid, saying to one another, “What is this that God has done to us?”
29 Then they went to Jacob their father in the land of Canaan and told him all that had happened to them, saying:
30 “The man who is lord of the land spoke roughly to us, and took us for spies of the country.
31 But we said to him, ‘We are honest men; we are not spies.
32 We are twelve brothers, sons of our father; one is no more, and the youngest is with our father this day in the land of Canaan.’
33 Then the man, the lord of the country, said to us, ‘By this I will know that you are honest men: Leave one of your brothers here with me, take food for the famine of your households, and be gone.
34 And bring your youngest brother to me; so I shall know that you are not spies, but that you are honest men. I will grant your brother to you, and you may trade in the land.’ ”
35 Then it happened as they emptied their sacks, that surprisingly each man’s bundle of money was in his sack; and when they and their father saw the bundles of money, they were afraid.
36 And Jacob their father said to them, “You have bereaved me: Joseph is no more, Simeon is no more, and you want to take Benjamin. All these things are against me.”
37 Then Reuben spoke to his father, saying, “Kill my two sons if I do not bring him back to you; put him in my hands, and I will bring him back to you.”
38 But he said, “My son shall not go down with you, for his brother is dead, and he is left alone. If any calamity should befall him along the way in which you go, then you would bring down my gray hair with sorrow to the grave.”`,
  },
  43: {
    title: 'Joseph’s Brothers Return with Benjamin',
    text: `Joseph’s Brothers Return with Benjamin
1 Now the famine was severe in the land.
2 And it came to pass, when they had eaten up the grain which they had brought from Egypt, that their father said to them, “Go back, buy us a little food.”
3 But Judah spoke to him, saying, “The man solemnly warned us, saying, ‘You shall not see my face unless your brother is with you.’
4 If you send our brother with us, we will go down and buy you food.
5 But if you will not send him, we will not go down; for the man said to us, ‘You shall not see my face unless your brother is with you.’ ”
6 And Israel said, “Why did you deal so wrongfully with me as to tell the man whether you had still another brother?”
7 But they said, “The man asked us pointedly about ourselves and our family, saying, ‘Is your father still alive? Have you another brother?’ And we told him according to these words. Could we possibly have known that he would say, ‘Bring your brother down’?”
8 Then Judah said to Israel his father, “Send the lad with me, and we will arise and go, that we may live and not die, both we and you and also our little ones.
9 I myself will be surety for him; from my hand you shall require him. If I do not bring him back to you and set him before you, then let me bear the blame forever.
10 For if we had not lingered, surely by now we would have returned this second time.”
11 And their father Israel said to them, “If it must be so, then do this: Take some of the best fruits of the land in your vessels and carry down a present for the man—a little balm and a little honey, spices and myrrh, pistachio nuts and almonds.
12 Take double money in your hand, and take back in your hand the money that was returned in the mouth of your sacks; perhaps it was an oversight.
13 Take your brother also, and arise, go back to the man.
14 And may God Almighty give you mercy before the man, that he may release your other brother and Benjamin. If I am bereaved, I am bereaved!”
15 So the men took that present and Benjamin, and they took double money in their hand, and arose and went down to Egypt; and they stood before Joseph.
16 When Joseph saw Benjamin with them, he said to the steward of his house, “Take these men to my home, and slaughter an animal and make ready; for these men will dine with me at noon.”
17 Then the man did as Joseph ordered, and the man brought the men into Joseph’s house.
18 Now the men were afraid because they were brought into Joseph’s house; and they said, “It is because of the money, which was returned in our sacks the first time, that we are brought in, so that he may make a case against us and seize us, to take us as slaves with our donkeys.”
19 When they drew near to the steward of Joseph’s house, they talked with him at the door of the house,
20 and said, “O sir, we indeed came down the first time to buy food;
21 but it happened, when we came to the encampment, that we opened our sacks, and there, each man’s money was in the mouth of his sack, our money in full weight; so we have brought it back in our hand.
22 And we have brought down other money in our hands to buy food. We do not know who put our money in our sacks.”
23 But he said, “Peace be with you, do not be afraid. Your God and the God of your father has given you treasure in your sacks; I had your money.” Then he brought Simeon out to them.
24 So the man brought the men into Joseph’s house and gave them water, and they washed their feet; and he gave their donkeys feed.
25 Then they made the present ready for Joseph’s coming at noon, for they heard that they would eat bread there.
26 And when Joseph came home, they brought him the present which was in their hand into the house, and bowed down before him to the earth.
27 Then he asked them about their well-being, and said, “Is your father well, the old man of whom you spoke? Is he still alive?”
28 And they answered, “Your servant our father is in good health; he is still alive.” And they bowed their heads down and prostrated themselves.
29 Then he lifted his eyes and saw his brother Benjamin, his mother’s son, and said, “Is this your younger brother of whom you spoke to me?” And he said, “God be gracious to you, my son.”
30 Now his heart yearned for his brother; so Joseph made haste and sought somewhere to weep. And he went into his chamber and wept there.
31 Then he washed his face and came out; and he restrained himself, and said, “Serve the bread.”
32 So they set him a place by himself, and them by themselves, and the Egyptians who ate with him by themselves; because the Egyptians could not eat food with the Hebrews, for that is an abomination to the Egyptians.
33 And they sat before him, the firstborn according to his birthright and the youngest according to his youth; and the men looked in astonishment at one another.
34 Then he took servings to them from before him, but Benjamin’s serving was five times as much as any of theirs. So they drank and were merry with him.`,
  },
  44: {
    title: 'Joseph’s Cup',
    text: `Joseph’s Cup
1 And he commanded the steward of his house, saying, “Fill the men’s sacks with food, as much as they can carry, and put each man’s money in the mouth of his sack.
2 Also put my cup, the silver cup, in the mouth of the sack of the youngest, and his grain money.” So he did according to the word that Joseph had spoken.
3 As soon as the morning dawned, the men were sent away, they and their donkeys.
4 When they had gone out of the city, and were not yet far off, Joseph said to his steward, “Get up, follow the men; and when you overtake them, say to them, ‘Why have you repaid evil for good?
5 Is not this the one from which my lord drinks, and with which he indeed practices divination? You have done evil in so doing.’ ”
6 So he overtook them, and he spoke to them these same words.
7 And they said to him, “Why does my lord say these words? Far be it from us that your servants should do such a thing.
8 Look, we brought back to you from the land of Canaan the money which we found in the mouth of our sacks. How then could we steal silver or gold from your lord’s house?
9 With whomever of your servants it is found, let him die, and we also will be my lord’s slaves.”
10 And he said, “Now also let it be according to your words; he with whom it is found shall be my slave, and you shall be blameless.”
11 Then each man speedily let down his sack to the ground, and each opened his sack.
12 So he searched. He began with the oldest and left off with the youngest; and the cup was found in Benjamin’s sack.
13 Then they tore their clothes, and each man loaded his donkey and returned to the city.
14 So Judah and his brothers came to Joseph’s house, and he was still there; and they fell before him on the ground.
15 And Joseph said to them, “What deed is this you have done? Did you not know that such a man as I can certainly practice divination?”
16 Then Judah said, “What shall we say to my lord? What shall we speak? Or how shall we clear ourselves? God has found out the iniquity of your servants; here we are, my lord’s slaves, both we and he also with whom the cup was found.”
17 But he said, “Far be it from me that I should do so; the man in whose hand the cup was found, he shall be my slave. And as for you, go up in peace to your father.”
Judah Intercedes for Benjamin
18 Then Judah came near to him and said: “O my lord, please let your servant speak a word in my lord’s hearing, and do not let your anger burn against your servant; for you are even like Pharaoh.
19 My lord asked his servants, saying, ‘Have you a father or a brother?’
20 And we said to my lord, ‘We have a father, an old man, and a child of his old age, who is young; his brother is dead, and he alone is left of his mother’s children, and his father loves him.’
21 Then you said to your servants, ‘Bring him down to me, that I may set my eyes on him.’
22 And we said to my lord, ‘The lad cannot leave his father, for if he should leave his father, his father would die.’
23 But you said to your servants, ‘Unless your youngest brother comes down with you, you shall see my face no more.’
24 “So it was, when we went up to your servant my father, that we told him the words of my lord.
25 And our father said, ‘Go back and buy us a little food.’
26 But we said, ‘We cannot go down; if our youngest brother is with us, then we will go down; for we may not see the man’s face unless our youngest brother is with us.’
27 Then your servant my father said to us, ‘You know that my wife bore me two sons;
28 and the one went out from me, and I said, “Surely he is torn to pieces”; and I have not seen him since.
29 But if you take this one also from me, and calamity befalls him, you shall bring down my gray hair with sorrow to the grave.’
30 “Now therefore, when I come to your servant my father, and the lad is not with us, since his life is bound up in the lad’s life,
31 it will happen, when he sees that the lad is not with us, that he will die. So your servants will bring down the gray hair of your servant our father with sorrow to the grave.
32 For your servant became surety for the lad to my father, saying, ‘If I do not bring him back to you, then I shall bear the blame before my father forever.’
33 Now therefore, please let your servant remain instead of the lad as a slave to my lord, and let the lad go up with his brothers.
34 For how shall I go up to my father if the lad is not with me, lest perhaps I see the evil that would come upon my father?”`,
  },
  45: {
    title: 'Joseph Revealed to His Brothers',
    text: `Joseph Revealed to His Brothers
1 Then Joseph could not restrain himself before all those who stood by him, and he cried out, “Make everyone go out from me!” So no one stood with him while Joseph made himself known to his brothers.
2 And he wept aloud, and the Egyptians and the house of Pharaoh heard it.
3 Then Joseph said to his brothers, “I am Joseph; does my father still live?” But his brothers could not answer him, for they were dismayed in his presence.
4 And Joseph said to his brothers, “Please come near to me.” So they came near. Then he said: “I am Joseph your brother, whom you sold into Egypt.
5 But now, do not therefore be grieved or angry with yourselves because you sold me here; for God sent me before you to preserve life.
6 For these two years the famine has been in the land, and there are still five years in which there will be neither plowing nor harvesting.
7 And God sent me before you to preserve a posterity for you in the earth, and to save your lives by a great deliverance.
8 So now it was not you who sent me here, but God; and He has made me a father to Pharaoh, and lord of all his house, and a ruler throughout all the land of Egypt.
9 “Hurry and go up to my father, and say to him, ‘Thus says your son Joseph: “God has made me lord of all Egypt; come down to me, do not tarry.
10 You shall dwell in the land of Goshen, and you shall be near to me, you and your children, your children’s children, your flocks and your herds, and all that you have.
11 There I will provide for you, lest you and your household, and all that you have, come to poverty; for there are still five years of famine.” ’
12 “And behold, your eyes and the eyes of my brother Benjamin see that it is my mouth that speaks to you.
13 So you shall tell my father of all my glory in Egypt, and of all that you have seen; and you shall hurry and bring my father down here.”
14 Then he fell on his brother Benjamin’s neck and wept, and Benjamin wept on his neck.
15 Moreover he kissed all his brothers and wept over them, and after that his brothers talked with him.
16 Now the report of it was heard in Pharaoh’s house, saying, “Joseph’s brothers have come.” So it pleased Pharaoh and his servants well.
17 And Pharaoh said to Joseph, “Say to your brothers, ‘Do this: Load your animals and depart; go to the land of Canaan.
18 Bring your father and your households and come to me; I will give you the best of the land of Egypt, and you will eat the fat of the land.
19 Now you are commanded—do this: Take carts out of the land of Egypt for your little ones and your wives; bring your father and come.
20 Also do not be concerned about your goods, for the best of all the land of Egypt is yours.’ ”
21 Then the sons of Israel did so; and Joseph gave them carts, according to the command of Pharaoh, and he gave them provisions for the journey.
22 He gave to all of them, to each man, changes of garments; but to Benjamin he gave three hundred pieces of silver and five changes of garments.
23 And he sent to his father these things: ten donkeys loaded with the good things of Egypt, and ten female donkeys loaded with grain, bread, and food for his father for the journey.
24 So he sent his brothers away, and they departed; and he said to them, “See that you do not become troubled along the way.”
25 Then they went up out of Egypt, and came to the land of Canaan to Jacob their father.
26 And they told him, saying, “Joseph is still alive, and he is governor over all the land of Egypt.” And Jacob’s heart stood still, because he did not believe them.
27 But when they told him all the words which Joseph had said to them, and when he saw the carts which Joseph had sent to carry him, the spirit of Jacob their father revived.
28 Then Israel said, “It is enough. Joseph my son is still alive. I will go and see him before I die.”`,
  },
  46: {
    title: 'Jacob’s Journey to Egypt',
    text: `Jacob’s Journey to Egypt
1 So Israel took his journey with all that he had, and came to Beersheba, and offered sacrifices to the God of his father Isaac.
2 Then God spoke to Israel in the visions of the night, and said, “Jacob, Jacob!” And he said, “Here I am.”
3 So He said, “I am God, the God of your father; do not fear to go down to Egypt, for I will make of you a great nation there.
4 I will go down with you to Egypt, and I will also surely bring you up again; and Joseph will put his hand on your eyes.”
5 Then Jacob arose from Beersheba; and the sons of Israel carried their father Jacob, their little ones, and their wives, in the carts which Pharaoh had sent to carry him.
6 So they took their livestock and their goods, which they had acquired in the land of Canaan, and went to Egypt, Jacob and all his descendants with him.
7 His sons and his sons’ sons, his daughters and his sons’ daughters, and all his descendants he brought with him to Egypt.
8 Now these were the names of the children of Israel, Jacob and his sons, who went to Egypt: Reuben was Jacob’s firstborn.
9 The sons of Reuben were Hanoch, Pallu, Hezron, and Carmi.
10 The sons of Simeon were Jemuel, Jamin, Ohad, Jachin, Zohar, and Shaul, the son of a Canaanite woman.
11 The sons of Levi were Gershon, Kohath, and Merari.
12 The sons of Judah were Er, Onan, Shelah, Perez, and Zerah (but Er and Onan died in the land of Canaan). The sons of Perez were Hezron and Hamul.
13 The sons of Issachar were Tola, Puvah, Job, and Shimron.
14 The sons of Zebulun were Sered, Elon, and Jahleel.
15 These were the sons of Leah, whom she bore to Jacob in Padan Aram, with his daughter Dinah. All the persons, his sons and his daughters, were thirty-three.
16 The sons of Gad were Ziphion, Haggi, Shuni, Ezbon, Eri, Arodi, and Areli.
17 The sons of Asher were Jimnah, Ishuah, Isui, Beriah, and Serah, their sister. And the sons of Beriah were Heber and Malchiel.
18 These were the sons of Zilpah, whom Laban gave to Leah his daughter; and these she bore to Jacob: sixteen persons.
19 The sons of Rachel, Jacob’s wife, were Joseph and Benjamin.
20 And to Joseph in the land of Egypt were born Manasseh and Ephraim, whom Asenath, the daughter of Poti-Pherah priest of On, bore to him.
21 The sons of Benjamin were Belah, Becher, Ashbel, Gera, Naaman, Ehi, Rosh, Muppim, Huppim, and Ard.
22 These were the sons of Rachel, who were born to Jacob: fourteen persons in all.
23 The son of Dan was Hushim.
24 The sons of Naphtali were Jahzeel, Guni, Jezer, and Shillem.
25 These were the sons of Bilhah, whom Laban gave to Rachel his daughter, and she bore these to Jacob: seven persons in all.
26 All the persons who went with Jacob to Egypt, who came from his body, besides Jacob’s sons’ wives, were sixty-six persons in all.
27 And the sons of Joseph who were born to him in Egypt were two persons. All the persons of the house of Jacob who went to Egypt were seventy.
Jacob Settles in Goshen
28 Then he sent Judah before him to Joseph, to point out before him the way to Goshen. And they came to the land of Goshen.
29 So Joseph made ready his chariot and went up to Goshen to meet his father Israel; and he presented himself to him, and fell on his neck and wept on his neck a good while.
30 And Israel said to Joseph, “Now let me die, since I have seen your face, because you are still alive.”
31 Then Joseph said to his brothers and to his father’s household, “I will go up and tell Pharaoh, and say to him, ‘My brothers and those of my father’s house, who were in the land of Canaan, have come to me.
32 And the men are shepherds, for their occupation has been to feed livestock; and they have brought their flocks, their herds, and all that they have.’
33 So it shall be, when Pharaoh calls you and says, ‘What is your occupation?’
34 that you shall say, ‘Your servants’ occupation has been with livestock from our youth even till now, both we and also our fathers,’ that you may dwell in the land of Goshen; for every shepherd is an abomination to the Egyptians.”`,
  },
  47: {
    title: 'Jacob Before Pharaoh & Joseph’s Vow',
    text: `Jacob Before Pharaoh
1 Then Joseph went and told Pharaoh, and said, “My father and my brothers, their flocks and their herds and all that they possess, have come from the land of Canaan; and indeed they are in the land of Goshen.”
2 And he took five men from among his brothers and presented them to Pharaoh.
3 Then Pharaoh said to his brothers, “What is your occupation?” And they said to Pharaoh, “Your servants are shepherds, both we and also our fathers.”
4 And they said to Pharaoh, “We have come to dwell in the land, because your servants have no pasture for their flocks, for the famine is severe in the land of Canaan. Now therefore, please let your servants dwell in the land of Goshen.”
5 Then Pharaoh spoke to Joseph, saying, “Your father and your brothers have come to you.
6 The land of Egypt is before you. Have your father and brothers dwell in the best of the land; let them dwell in the land of Goshen. And if you know any competent men among them, then make them chief herdsmen over my livestock.”
7 Then Joseph brought in his father Jacob and set him before Pharaoh; and Jacob blessed Pharaoh.
8 Pharaoh said to Jacob, “How old are you?”
9 And Jacob said to Jacob’s?`,
  },
  48: {
    title: 'Jacob Blesses Joseph’s Sons',
    text: `Jacob Blesses Joseph’s Sons
1 Now it came to pass after these things that Joseph was told, “Indeed your father is sick”; and he took with him his two sons, Manasseh and Ephraim.
2 And Jacob was told, “Look, your son Joseph is coming to you”; and Israel strengthened himself and sat up on the bed.
3 Then Jacob said to Joseph: “God Almighty appeared to me at Luz in the land of Canaan and blessed me,
4 and said to me, ‘Behold, I will make you fruitful and multiply you, and I will make of you a multitude of people, and give this land to your descendants after you as an everlasting possession.’
5 And now your two sons, Ephraim and Manasseh, who were born to you in the land of Egypt before I came to you in Egypt, are mine; as Reuben and Simeon, they shall be mine.
6 Your offspring whom you beget after them shall be yours; they will be called by the name of their brothers in their inheritance.
7 But as for me, when I came from Padan, Rachel died beside me in the land of Canaan on the way, when there was but a little distance to go to Ephrath; and I buried her there on the way to Ephrath (that is, Bethlehem).”
8 Then Israel saw Joseph’s sons, and said, “Who are these?”
9 And Joseph said to his father, “They are my sons, whom God has given me in this place.” And he said, “Please bring them to me, and I will bless them.”
10 Now the eyes of Israel were dim with age, so that he could not see. Then Joseph brought them near him, and he kissed them and embraced them.
11 And Israel said to Joseph, “I had not thought to see your face; but in fact, God has also shown me your offspring!”
12 So Joseph brought them from beside his knees, and he bowed down with his face to the earth.
13 And Joseph took them both, Ephraim with his right hand toward Israel’s left hand, and Manasseh with his left hand toward Israel’s right hand, and brought them near him.
14 Then Israel stretched out his right hand and laid it on Ephraim’s head, who was the younger, and his left hand on Manasseh’s head, guiding his hands knowingly, for Manasseh was the firstborn.
15 And he blessed Joseph, and said: “God, before whom my fathers Abraham and Isaac walked, The God who has fed me all my life long to this day,
16 The Angel who has redeemed me from all evil, Bless the lads; Let my name be named upon them, And the name of my fathers Abraham and Isaac; And let them grow into a multitude in the midst of the earth.”
17 Now when Joseph saw that his father laid his right hand on the head of Ephraim, it displeased him; so he took hold of his father’s hand to remove it from Ephraim’s head to Manasseh’s head.
18 And Joseph said to his father, “Not so, my father, for this one is the firstborn; put your right hand on his head.”
19 But his father refused and said, “I know, my son, I know. He also shall become a people, and he also shall be great; but truly his younger brother shall be greater than he, and his descendants shall become a multitude of nations.”
20 So he blessed them that day, saying, “By you Israel will bless, saying, ‘May God make you as Ephraim and as Manasseh!’ ” And thus he set Ephraim before Manasseh.
21 Then Israel said to Joseph, “Behold, I am dying, but God will be with you and bring you back to the land of your fathers.
22 Moreover I have given to you one portion above your brothers, which I took from the hand of the Amorite with my sword and my bow.”`,
  },
  49: {
    title: 'Jacob’s Last Words to His Sons',
    text: `Jacob’s Last Words to His Sons
1 And Jacob called his sons and said, “Gather together, that I may tell you what shall befall you in the last days:
2 “Gather together and hear, you sons of Jacob, And listen to Israel your father.
3 “Reuben, you are my firstborn, My might and the beginning of my strength, The excellency of dignity and the excellency of power.
4 Unstable as water, you shall not excel, Because you went up to your father’s bed; Then you defiled it— He went up to my couch.
5 “Simeon and Levi are brothers; Instruments of cruelty are in their dwelling place.
6 Let not my soul enter their council; Let not my honor be united to their assembly; For in their anger they slew a man, And in their self-will they hamstrung an ox.
7 Cursed be their anger, for it is fierce; And their wrath, for it is cruel! I will divide them in Jacob And scatter them in Israel.
8 “Judah, you are he whom your brothers shall praise; Your hand shall be on the neck of your enemies; Your father’s children shall bow down before you.
9 Judah is a lion’s whelp; From the prey, my son, you have gone up. He bows down, he lies down as a lion; And as a lion, who shall rouse him?
10 The scepter shall not depart from Judah, Nor a lawgiver from between his feet, Until Shiloh comes; And to Him shall be the obedience of the people.
11 Binding his donkey to the vine, And his donkey’s colt to the choice vine, He washed his garments in wine, And his clothes in the blood of grapes.
12 His eyes are darker than wine, And his teeth whiter than milk.
13 “Zebulun shall dwell by the haven of the sea; He shall become a haven for ships, And his border shall adjoin Sidon.
14 “Issachar is a strong donkey, Lying down between two burdens;
15 He saw that rest was good, And that the land was pleasant; He bowed his shoulder to bear a burden, And became a band of slaves.
16 “Dan shall judge his people As one of the tribes of Israel.
17 Dan shall be a serpent by the way, A viper by the path, That bites the horse’s heels So that its rider shall fall backward.
18 I have waited for your salvation, O Lord!
19 “Gad, a troop shall tramp upon him, But he shall triumph at last.
20 “Bread from Asher shall be rich, And he shall yield royal dainties.
21 “Naphtali is a deer let loose; He uses beautiful words.
22 “Joseph is a fruitful bough, A fruitful bough by a well; His branches run over the wall.
23 The archers have bitterly grieved him, Shot at him and hated him.
24 But his bow remained in strength, And the arms of his hands were made strong By the hands of the Mighty God of Jacob (From there is the Shepherd, the Stone of Israel),
25 By the God of your father who will help you, And by the Almighty who will bless you With blessings of heaven above, Blessings of the deep that lies beneath, Blessings of the breasts and of the womb.
26 The blessings of your father Have excelled the blessings of my ancestors, Up to the utmost bound of the everlasting hills. They shall be on the head of Joseph, And on the crown of the head of him who was separate from his brothers.
27 “Benjamin is a ravenous wolf; In the morning he shall devour the prey, And at night he shall divide the spoil.”
28 All these are the twelve tribes of Israel, and this is what their father spoke to them. And he blessed them; he blessed each one according to his own blessing.
Jacob’s Death and Burial
29 Then he charged them and said to them: “I am to be gathered to my people; bury me with my fathers in the cave that is in the field of Ephron the Hittite,
30 in the cave that is in the field of Machpelah, which is before Mamre in the land of Canaan, which Abraham bought with the field of Ephron the Hittite as a possession for a burial place.
31 There they buried Abraham and Sarah his wife, there they buried Isaac and Rebekah his wife, and there I buried Leah.
32 The field and the cave that is there were purchased from the sons of Heth.”
33 And when Jacob had finished commanding his sons, he drew his feet up into the bed and breathed his last, and was gathered to his people.`,
  },
  50: {
    title: 'Burial of Jacob & Death of Joseph',
    text: `Burial of Jacob
1 Then Joseph fell on his father’s face, and wept over him, and kissed him.
2 And Joseph commanded his servants the physicians to embalm his father. So the physicians embalmed Israel.
3 Forty days were required for him, for such are the days required for those who are embalmed; and the Egyptians mourned for him seventy days.
4 Now when the days of his mourning were past, Joseph spoke to the household of Pharaoh, saying, “If now I have found favor in your eyes, please speak in the hearing of Pharaoh, saying,
5 ‘My father made me swear, saying, “Behold, I am dying; in my grave which I dug for myself in the land of Canaan, there you shall bury me.” Now therefore, please let me go up and bury my father, and I will come back.’ ”
6 And Pharaoh said, “Go up and bury your father, as he made you swear.”
7 So Joseph went up to bury his father; and with him went up all the servants of Pharaoh, the elders of his house, and all the elders of the land of Egypt,
8 as well as all the house of Joseph, his brothers, and his father’s house. Only their little ones, their flocks, and their herds they left in the land of Goshen.
9 And there went up with him both chariots and horsemen, and it was a very great gathering.
10 Then they came to the threshing floor of Atad, which is beyond the Jordan, and they mourned there with a great and very solemn lamentation. He observed seven days of mourning for his father.
11 And when the inhabitants of the land, the Canaanites, saw the mourning at the threshing floor of Atad, they said, “This is a deep mourning of the Egyptians.” Therefore its name was called Abel Mizraim, which is beyond the Jordan.
12 So his sons did for him just as he had commanded them.
13 For his sons carried him to the land of Canaan, and buried him in the cave of the field of Machpelah, before Mamre, which Abraham bought with the field from Ephron the Hittite as property for a burial place.
14 And after he had buried his father, Joseph returned to Egypt, he and his brothers and all who went up with him to bury his father.
Joseph Reassures His Brothers
15 When Joseph’s brothers saw that their father was dead, they said, “Perhaps Joseph will hate us, and may actually repay us for all the evil which we did to him.”
16 So they sent messengers to Joseph, saying, “Before your father died he commanded, saying,
17 ‘Thus you shall say to Joseph: “I beg you, please forgive the trespass of your brothers and their sin; for they did evil to you.” ’ Now, please, forgive the trespass of the servants of the God of your father.” And Joseph wept when they spoke to him.
18 Then his brothers also went and fell down before his face, and they said, “Behold, we are your servants.”
19 Joseph said to them, “Do not be afraid, for am I in the place of God?
20 But as for you, you meant evil against me; but God meant it for good, in order to bring it about as it is this day, to save many people alive.
21 Now therefore, do not be afraid; I will provide for you and your little ones.” And he comforted them and spoke kindly to them.
Death of Joseph
22 So Joseph dwelt in Egypt, he and his father’s household. And Joseph lived one hundred and ten years.
23 Joseph saw Ephraim’s children to the third generation. The children of Machir, the son of Manasseh, were also brought up on Joseph’s knees.
24 And Joseph said to his brethren, “I am dying; but God will surely visit you, and bring you out of this land to the land of which He swore to Abraham, to Isaac, and to Jacob.”
25 Then Joseph took an oath from the children of Israel, saying, “God will surely visit you, and you shall carry up my bones from here.”
26 So Joseph died, being one hundred and ten years old; and they embalmed him, and he was put in a coffin in Egypt.`,
  },
};

const GENESIS_42_TO_50_MILESTONES: Record<number, GenesisMilestoneSpec[]> = {
  42: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'Ten Brothers Travel to Egypt', subtitle: 'Grain in the midst of famine', objective: 'Walk to Beacon 1 to begin the brothers’ journey.' },
    { day: 2, startVerse: 6, endVerse: 13, title: 'Bowing Before the Governor', subtitle: 'Joseph’s dreams fulfilled', objective: 'Walk to Beacon 2 before Joseph’s court.' },
    { day: 3, startVerse: 14, endVerse: 20, title: 'The Three-Day Test', subtitle: '“Bring your youngest brother to me”', objective: 'Walk to Beacon 3 to hear Joseph’s condition.' },
    { day: 4, startVerse: 21, endVerse: 24, title: 'Guilt Remembered & Simeon Bound', subtitle: 'Joseph turns away and weeps', objective: 'Walk to Beacon 4 to witness the brothers’ remorse.' },
    { day: 5, startVerse: 25, endVerse: 28, title: 'Money Restored in the Sacks', subtitle: 'Fear along the road home', objective: 'Walk to Beacon 5 at the encampment.' },
    { day: 6, startVerse: 29, endVerse: 38, title: 'Jacob’s Sorrow & Hesitation', subtitle: '“My son shall not go down”', objective: 'Walk to the summit beacon to complete Genesis 42.' },
  ],
  43: [
    { day: 1, startVerse: 1, endVerse: 7, title: 'The Famine Deepens', subtitle: 'Judah reminds Jacob of the warning', objective: 'Walk to Beacon 1 in Canaan.' },
    { day: 2, startVerse: 8, endVerse: 14, title: 'Judah Stands as Surety', subtitle: 'Balm, honey, double money, and Benjamin', objective: 'Walk to Beacon 2 to hear Jacob’s prayer.' },
    { day: 3, startVerse: 15, endVerse: 23, title: 'Peace at Joseph’s Door', subtitle: 'Simeon is released to his brothers', objective: 'Walk to Beacon 3 at Joseph’s house.' },
    { day: 4, startVerse: 24, endVerse: 28, title: 'Warm Welcome & Gifts', subtitle: '“Is your father well?”', objective: 'Walk to Beacon 4 in the dining court.' },
    { day: 5, startVerse: 29, endVerse: 31, title: 'Joseph Sees Benjamin', subtitle: 'He hurries to his chamber to weep', objective: 'Walk to Beacon 5 to witness Joseph’s love.' },
    { day: 6, startVerse: 32, endVerse: 34, title: 'A Fivefold Feast', subtitle: 'Seated by birthright in astonishment', objective: 'Walk to the summit beacon to complete Genesis 43.' },
  ],
  44: [
    { day: 1, startVerse: 1, endVerse: 5, title: 'The Silver Cup Placed', subtitle: 'Hidden in Benjamin’s sack', objective: 'Walk to Beacon 1 before dawn.' },
    { day: 2, startVerse: 6, endVerse: 13, title: 'The Search along the Road', subtitle: 'Found in the youngest brother’s sack', objective: 'Walk to Beacon 2 to see the torn garments.' },
    { day: 3, startVerse: 14, endVerse: 17, title: 'Returning to Joseph’s House', subtitle: '“God has found out our iniquity”', objective: 'Walk to Beacon 3 before Joseph.' },
    { day: 4, startVerse: 18, endVerse: 23, title: 'Judah Pleads Respectfully', subtitle: 'Recalling their father’s love', objective: 'Walk to Beacon 4 to hear Judah’s speech.' },
    { day: 5, startVerse: 24, endVerse: 29, title: 'A Father’s Grief Retold', subtitle: 'Bound up with the lad’s life', objective: 'Walk to Beacon 5 to feel Jacob’s sorrow.' },
    { day: 6, startVerse: 30, endVerse: 34, title: 'Judah Offers Himself', subtitle: 'Taking Benjamin’s place as slave', objective: 'Walk to the summit beacon to complete Genesis 44.' },
  ],
  45: [
    { day: 1, startVerse: 1, endVerse: 4, title: '“I Am Joseph!”', subtitle: 'Weeping aloud before his brothers', objective: 'Walk to Beacon 1 for the great reveal.' },
    { day: 2, startVerse: 5, endVerse: 8, title: 'God Sent Me Before You', subtitle: 'Preserving life through mercy', objective: 'Walk to Beacon 2 to hear Joseph’s forgiveness.' },
    { day: 3, startVerse: 9, endVerse: 15, title: 'Invitation to Goshen', subtitle: 'Embracing Benjamin and every brother', objective: 'Walk to Beacon 3 for the reunion.' },
    { day: 4, startVerse: 16, endVerse: 20, title: 'Pharaoh’s Generous Welcome', subtitle: '“The best of the land of Egypt is yours”', objective: 'Walk to Beacon 4 by Pharaoh’s court.' },
    { day: 5, startVerse: 21, endVerse: 24, title: 'Carts, Garments & Provisions', subtitle: 'Sent home in peace', objective: 'Walk to Beacon 5 with the loaded wagons.' },
    { day: 6, startVerse: 25, endVerse: 28, title: 'Jacob’s Spirit Revives', subtitle: '“Joseph my son is still alive!”', objective: 'Walk to the summit beacon to complete Genesis 45.' },
  ],
  46: [
    { day: 1, startVerse: 1, endVerse: 4, title: 'Vision at Beersheba', subtitle: '“Do not fear to go down to Egypt”', objective: 'Walk to Beacon 1 at the altar of Beersheba.' },
    { day: 2, startVerse: 5, endVerse: 7, title: 'Israel’s Caravan Departs', subtitle: 'Carried in Pharaoh’s carts', objective: 'Walk to Beacon 2 along the Egypt road.' },
    { day: 3, startVerse: 8, endVerse: 15, title: 'The Household of Leah', subtitle: 'Thirty-three descendants numbered', objective: 'Walk to Beacon 3 to honor the family line.' },
    { day: 4, startVerse: 16, endVerse: 22, title: 'Zilpah’s & Rachel’s Children', subtitle: 'Sixteen and fourteen persons', objective: 'Walk to Beacon 4 to remember Ephraim & Manasseh.' },
    { day: 5, startVerse: 23, endVerse: 27, title: 'Seventy in Egypt', subtitle: 'Bilhah’s line and the complete count', objective: 'Walk to Beacon 5 as Israel arrives.' },
    { day: 6, startVerse: 28, endVerse: 34, title: 'Reunion in Goshen', subtitle: 'Joseph falls on his father’s neck', objective: 'Walk to the summit beacon to complete Genesis 46.' },
  ],
  47: [
    { day: 1, startVerse: 1, endVerse: 6, title: 'Presented to Pharaoh', subtitle: 'Granted the best of the land in Goshen', objective: 'Walk to Beacon 1 before Pharaoh’s throne.' },
    { day: 2, startVerse: 7, endVerse: 12, title: 'Jacob Blesses Pharaoh', subtitle: 'One hundred and thirty years of pilgrimage', objective: 'Walk to Beacon 2 to witness Jacob’s blessing.' },
    { day: 3, startVerse: 13, endVerse: 17, title: 'Grain for Money & Livestock', subtitle: 'Preserving Egypt as the famine deepens', objective: 'Walk to Beacon 3 by the royal storehouses.' },
    { day: 4, startVerse: 18, endVerse: 22, title: 'Land Bought for Pharaoh', subtitle: 'Only the priests’ land remained theirs', objective: 'Walk to Beacon 4 to hear the people’s plea.' },
    { day: 5, startVerse: 23, endVerse: 26, title: 'Seed & the One-Fifth Law', subtitle: 'Four-fifths kept for every household', objective: 'Walk to Beacon 5 to learn Joseph’s decree.' },
    { day: 6, startVerse: 27, endVerse: 31, title: 'Joseph’s Oath to Jacob', subtitle: '“Carry me out of Egypt to my fathers”', objective: 'Walk to the summit beacon to complete Genesis 47.' },
  ],
  48: [
    { day: 1, startVerse: 1, endVerse: 4, title: 'God’s Promise at Luz', subtitle: 'Jacob sits up on his bed', objective: 'Walk to Beacon 1 beside Israel.' },
    { day: 2, startVerse: 5, endVerse: 7, title: 'Adopting Ephraim & Manasseh', subtitle: 'Remembering Rachel on the road', objective: 'Walk to Beacon 2 to hear Jacob’s words.' },
    { day: 3, startVerse: 8, endVerse: 12, title: 'Embracing Joseph’s Sons', subtitle: '“God has also shown me your offspring”', objective: 'Walk to Beacon 3 to witness their embrace.' },
    { day: 4, startVerse: 13, endVerse: 16, title: 'Crossing Hands in Blessing', subtitle: 'The God who fed me all my life', objective: 'Walk to Beacon 4 for the prophetic blessing.' },
    { day: 5, startVerse: 17, endVerse: 20, title: 'Ephraim Set Before Manasseh', subtitle: '“I know, my son, I know”', objective: 'Walk to Beacon 5 to learn God’s sovereign choice.' },
    { day: 6, startVerse: 21, endVerse: 22, title: 'Return to Canaan Promised', subtitle: 'One extra portion for Joseph', objective: 'Walk to the summit beacon to complete Genesis 48.' },
  ],
  49: [
    { day: 1, startVerse: 1, endVerse: 7, title: 'Reuben, Simeon & Levi', subtitle: 'Jacob gathers his twelve sons', objective: 'Walk to Beacon 1 to hear the opening words.' },
    { day: 2, startVerse: 8, endVerse: 12, title: 'The Scepter of Judah', subtitle: '“Until Shiloh comes”', objective: 'Walk to Beacon 2 for the royal promise.' },
    { day: 3, startVerse: 13, endVerse: 18, title: 'Zebulun, Issachar & Dan', subtitle: '“I have waited for your salvation”', objective: 'Walk to Beacon 3 to hear the blessings.' },
    { day: 4, startVerse: 19, endVerse: 21, title: 'Gad, Asher & Naphtali', subtitle: 'Triumph, royal bread, and graceful words', objective: 'Walk to Beacon 4 for the northern tribes.' },
    { day: 5, startVerse: 22, endVerse: 27, title: 'Joseph the Fruitful Bough & Benjamin', subtitle: 'Strengthened by the Stone of Israel', objective: 'Walk to Beacon 5 to honor Joseph’s blessing.' },
    { day: 6, startVerse: 28, endVerse: 33, title: 'Charge of Burial at Machpelah', subtitle: 'Jacob breathed his last', objective: 'Walk to the summit beacon to complete Genesis 49.' },
  ],
  50: [
    { day: 1, startVerse: 1, endVerse: 6, title: 'Mourning for Israel', subtitle: 'Forty days embalmed, seventy mourned', objective: 'Walk to Beacon 1 in Pharaoh’s court.' },
    { day: 2, startVerse: 7, endVerse: 11, title: 'Procession to Atad', subtitle: 'Deep mourning at Abel Mizraim', objective: 'Walk to Beacon 2 along the funeral road.' },
    { day: 3, startVerse: 12, endVerse: 14, title: 'Buried in Machpelah', subtitle: 'Beside Abraham, Isaac, Sarah & Leah', objective: 'Walk to Beacon 3 near Hebron.' },
    { day: 4, startVerse: 15, endVerse: 18, title: 'The Brothers’ Plea for Mercy', subtitle: 'Joseph weeps at their message', objective: 'Walk to Beacon 4 to witness humble repentance.' },
    { day: 5, startVerse: 19, endVerse: 21, title: 'God Meant It for Good', subtitle: 'Speaking kindly and reassuring them', objective: 'Walk to Beacon 5 for Joseph’s grace.' },
    { day: 6, startVerse: 22, endVerse: 26, title: 'Joseph’s Final Oath of Hope', subtitle: '“Carry up my bones from here”', objective: 'Walk to the summit beacon to complete Genesis.' },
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

export function getGenesis42to50Chapter(chapter: number): ParsedGenesisChapter | null {
  if (chapter < 42 || chapter > 50) return null;
  const cached = PARSED_CACHE.get(chapter);
  if (cached) return cached;

  const raw = RAW_GENESIS_42_TO_50[chapter];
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

export function getGenesis42to50Milestones(chapter: number): GenesisMilestone[] | null {
  const specs = GENESIS_42_TO_50_MILESTONES[chapter];
  if (!specs) return null;
  const parsed = getGenesis42to50Chapter(chapter);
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

export function hasGenesis42to50Chapter(bookId: string, chapter: number): boolean {
  return bookId === 'genesis' && chapter in RAW_GENESIS_42_TO_50;
}

export function releaseGenesis42to50Cache(): void {
  PARSED_CACHE.clear();
}
