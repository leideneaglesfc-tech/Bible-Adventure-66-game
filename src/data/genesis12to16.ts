// Dedicated lazy-loaded scripture data module for Genesis Chapters 12–16.
// Keeps the main 3D engine bundle lean for mobile browsers while providing
// exact verbatim user-supplied NKJV text and chronological beacon milestones.

import type {
  ChapterVerseEntry,
  GenesisMilestone,
  GenesisMilestoneSpec,
  ParsedGenesisChapter,
} from './genesis2to11';

const RAW_GENESIS_12_TO_16: Record<number, { title: string; text: string }> = {
  12: {
    title: 'The Promise to Abram',
    text: `The Promise to Abram
1 Now the Lord had said to Abram: “Get out of your country, From your family And from your father’s house, To a land that I will show you.
2 I will make you a great nation; I will bless you And make your name great; And you shall be a blessing.
3 I will bless those who bless you, And I will curse him who curses you; And in you all the families of the earth shall be blessed.”
4 So Abram departed as the Lord had spoken to him, and Lot went with him. And Abram was seventy-five years old when he departed from Haran.
5 Then Abram took Sarai his wife and Lot his brother’s son, and all their possessions that they had gathered, and the people whom they had acquired in Haran, and they departed to go to the land of Canaan. So they came to the land of Canaan.
6 Abram passed through the land to the place of Shechem, as far as the terebinth tree of Moreh. And the Canaanites were then in the land.
7 Then the Lord appeared to Abram and said, “To your descendants I will give this land.” And there he built an altar to the Lord, who had appeared to him.
8 And he moved from there to the mountain east of Bethel, and he pitched his tent with Bethel on the west and Ai on the east; there he built an altar to the Lord and called on the name of the Lord.
9 So Abram journeyed, going on still toward the South.
10 Now there was a famine in the land, and Abram went down to Egypt to dwell there, for the famine was severe in the land.
11 And it came to pass, when he was close to entering Egypt, that he said to Sarai his wife, “Indeed I know that you are a woman of beautiful countenance.
12 Therefore it will happen, when the Egyptians see you, that they will say, ‘This is his wife’; and they will kill me, but they will let you live.
13 Please say you are my sister, that it may be well with me for your sake, and that I may live because of you.”
14 So it was, when Abram came into Egypt, that the Egyptians saw the woman, that she was very beautiful.
15 The princes of Pharaoh also saw her and commended her to Pharaoh. And the woman was taken to Pharaoh’s house.
16 He treated Abram well for her sake. He had sheep, oxen, male donkeys, male and female servants, female donkeys, and camels.
17 But the Lord plagued Pharaoh and his house with great plagues because of Sarai, Abram’s wife.
18 And Pharaoh called Abram and said, “What is this you have done to me? Why did you not tell me that she was your wife?
19 Why did you say, ‘She is my sister’? I might have taken her as my wife. Now therefore, here is your wife; take her and go your way.”
20 So Pharaoh commanded his men concerning him; and they sent him away, with his wife and all that he had.`,
  },
  13: {
    title: 'Abram Inherits Canaan',
    text: `Abram Inherits Canaan
1 Then Abram went up from Egypt, he and his wife and all that he had, and Lot with him, to the South.
2 Abram was very rich in livestock, in silver, and in gold.
3 And he went on his journey from the South as far as Bethel, to the place where his tent had been at the beginning, between Bethel and Ai,
4 to the place of the altar which he had made there at first. And there Abram called on the name of the Lord.
5 Lot also, who went with Abram, had flocks and herds and tents.
6 Now the land was not able to support them, that they might dwell together, for their possessions were so great that they could not dwell together.
7 And there was strife between the herdsmen of Abram’s livestock and the herdsmen of Lot’s livestock. The Canaanites and the Perizzites then dwelt in the land.
8 So Abram said to Lot, “Please let there be no strife between you and me, and between my herdsmen and your herdsmen; for we are brethren.
9 Is not the whole land before you? Please separate from me. If you take the left, then I will go to the right; or, if you go to the right, then I will go to the left.”
10 And Lot lifted his eyes and saw all the plain of Jordan, that it was well watered everywhere (before the Lord destroyed Sodom and Gomorrah) like the garden of the Lord, like the land of Egypt as you go toward Zoar.
11 Then Lot chose for himself all the plain of Jordan, and Lot journeyed east. And they separated from each other.
12 Abram dwelt in the land of Canaan, and Lot dwelt in the cities of the plain and pitched his tent even as far as Sodom.
13 But the men of Sodom were exceedingly wicked and sinful against the Lord.
14 And the Lord said to Abram, after Lot had separated from him: “Lift your eyes now and look from the place where you are—northward, southward, eastward, and westward;
15 for all the land which you see I give to you and your descendants forever.
16 And I will make your descendants as the dust of the earth; so that if a man could number the dust of the earth, then your descendants also could be numbered.
17 Arise, walk in the land through its length and its width, for I give it to you.”
18 Then Abram moved his tent, and went and dwelt by the terebinth trees of Mamre, which are in Hebron, and built an altar there to the Lord.`,
  },
  14: {
    title: 'Lot’s Captivity and Rescue',
    text: `Lot’s Captivity and Rescue
1 And it came to pass in the days of Amraphel king of Shinar, Arioch king of Ellasar, Chedorlaomer king of Elam, and Tidal king of nations,
2 that they made war with Bera king of Sodom, Birsha king of Gomorrah, Shinab king of Admah, Shemeber king of Zeboiim, and the king of Bela (that is, Zoar).
3 All these joined together in the Valley of Siddim (that is, the Salt Sea).
4 Twelve years they served Chedorlaomer, and in the thirteenth year they rebelled.
5 In the fourteenth year Chedorlaomer and the kings that were with him came and attacked the Rephaim in Ashteroth Karnaim, the Zuzim in Ham, the Emim in Shaveh Kiriathaim,
6 and the Horites in their mountain of Seir, as far as El Paran, which is by the wilderness.
7 Then they turned back and came to En Mishpat (that is, Kadesh), and attacked all the country of the Amalekites, and also the Amorites who dwelt in Hazezon Tamar.
8 And the king of Sodom, the king of Gomorrah, the king of Admah, the king of Zeboiim, and the king of Bela (that is, Zoar) went out and joined together in battle in the Valley of Siddim
9 against Chedorlaomer king of Elam, Tidal king of nations, Amraphel king of Shinar, and Arioch king of Ellasar—four kings against five.
10 Now the Valley of Siddim was full of asphalt pits; and the kings of Sodom and Gomorrah fled; some fell there, and the remainder fled to the mountains.
11 Then they took all the goods of Sodom and Gomorrah, and all their provisions, and went their way.
12 They also took Lot, Abram’s brother’s son who dwelt in Sodom, and his goods, and departed.
13 Then one who had escaped came and told Abram the Hebrew, for he dwelt by the terebinth trees of Mamre the Amorite, brother of Eshcol and brother of Aner; and they were allies with Abram.
14 Now when Abram heard that his brother was taken captive, he armed his three hundred and eighteen trained servants who were born in his own house, and went in pursuit as far as Dan.
15 He divided his forces against them by night, and he and his servants attacked them and pursued them as far as Hobah, which is north of Damascus.
16 So he brought back all the goods, and also brought back his brother Lot and his goods, as well as the women and the people.
17 And the king of Sodom went out to meet him at the Valley of Shaveh (that is, the King’s Valley), after his return from the defeat of Chedorlaomer and the kings who were with him.
18 Then Melchizedek king of Salem brought out bread and wine; he was the priest of God Most High.
19 And he blessed him and said: “Blessed be Abram of God Most High, Possessor of heaven and earth;
20 And blessed be God Most High, Who has delivered your enemies into your hand.” And he gave him a tithe of all.
21 Now the king of Sodom said to Abram, “Give me the persons, and take the goods for yourself.”
22 But Abram said to the king of Sodom, “I have raised my hand to the Lord, God Most High, the Possessor of heaven and earth,
23 that I will take nothing, from a thread to a sandal strap, and that I will not take anything that is yours, lest you should say, ‘I have made Abram rich’—
24 except only what the young men have eaten, and the portion of the men who went with me: Aner, Eshcol, and Mamre; let them take their portion.”`,
  },
  15: {
    title: 'God’s Covenant with Abram',
    text: `God’s Covenant with Abram
1 After these things the word of the Lord came to Abram in a vision, saying, “Do not be afraid, Abram. I am your shield, your exceedingly great reward.”
2 But Abram said, “Lord God, what will You give me, seeing I go childless, and the heir of my house is Eliezer of Damascus?”
3 Then Abram said, “Look, You have given me no offspring; indeed one born in my house is my heir!”
4 And behold, the word of the Lord came to him, saying, “This one shall not be your heir, but one who will come from your own body shall be your heir.”
5 Then He brought him outside and said, “Look now toward heaven, and count the stars if you are able to number them.” And He said to him, “So shall your descendants be.”
6 And he believed in the Lord, and He accounted it to him for righteousness.
7 Then He said to him, “I am the Lord, who brought you out of Ur of the Chaldeans, to give you this land to inherit it.”
8 And he said, “Lord God, how shall I know that I will inherit it?”
9 So He said to him, “Bring Me a three-year-old heifer, a three-year-old female goat, a three-year-old ram, a turtledove, and a young pigeon.”
10 Then he brought all these to Him and cut them in two, down the middle, and placed each piece opposite the other; but he did not cut the birds in two.
11 And when the vultures came down on the carcasses, Abram drove them away.
12 Now when the sun was going down, a deep sleep fell upon Abram; and behold, horror and great darkness fell upon him.
13 Then He said to Abram: “Know certainly that your descendants will be strangers in a land that is not theirs, and will serve them, and they will afflict them four hundred years.
14 And also the nation whom they serve I will judge; afterward they shall come out with great possessions.
15 Now as for you, you shall go to your fathers in peace; you shall be buried at a good old age.
16 But in the fourth generation they shall return here, for the iniquity of the Amorites is not yet complete.”
17 And it came to pass, when the sun went down and it was dark, that behold, there appeared a smoking oven and a burning torch that passed between those pieces.
18 On the same day the Lord made a covenant with Abram, saying: “To your descendants I have given this land, from the river of Egypt to the great river, the River Euphrates—
19 the Kenites, the Kenezzites, the Kadmonites,
20 the Hittites, the Perizzites, the Rephaim,
21 the Amorites, the Canaanites, the Girgashites, and the Jebusites.”`,
  },
  16: {
    title: 'Hagar and Ishmael',
    text: `Hagar and Ishmael
1 Now Sarai, Abram’s wife, had borne him no children. And she had an Egyptian maidservant whose name was Hagar.
2 So Sarai said to Abram, “See now, the Lord has restrained me from bearing children. Please, go in to my maid; perhaps I shall obtain children by her.” And Abram heeded the voice of Sarai.
3 Then Sarai, Abram’s wife, took Hagar her maid, the Egyptian, and gave her to her husband Abram to be his wife, after Abram had dwelt ten years in the land of Canaan.
4 So he went in to Hagar, and she conceived. And when she saw that she had conceived, her mistress became despised in her eyes.
5 Then Sarai said to Abram, “My wrong be upon you! I gave my maid into your embrace; and when she saw that she had conceived, I became despised in her eyes. The Lord judge between you and me.”
6 So Abram said to Sarai, “Indeed your maid is in your hand; do to her as you please.” And when Sarai dealt harshly with her, she fled from her presence.
7 Now the Angel of the Lord found her by a spring of water in the wilderness, by the spring on the way to Shur.
8 And He said, “Hagar, Sarai’s maid, where have you come from, and where are you going?” She said, “I am fleeing from the presence of my mistress Sarai.”
9 The Angel of the Lord said to her, “Return to your mistress, and submit yourself under her hand.”
10 Then the Angel of the Lord said to her, “I will multiply your descendants exceedingly, so that they shall not be counted for multitude.”
11 And the Angel of the Lord said to her: “Behold, you are with child, And you shall bear a son. You shall call his name Ishmael, Because the Lord has heard your affliction.
12 He shall be a wild man; His hand shall be against every man, And every man’s hand against him. And he shall dwell in the presence of all his brethren.”
13 Then she called the name of the Lord who spoke to her, You-Are-the-God-Who-Sees; for she said, “Have I also here seen Him who sees me?”
14 Therefore the well was called Beer Lahai Roi; observe, it is between Kadesh and Bered.
15 So Hagar bore Abram a son; and Abram named his son, whom Hagar bore, Ishmael.
16 Abram was eighty-six years old when Hagar bore Ishmael to Abram.`,
  },
};

const GENESIS_12_TO_16_MILESTONES: Record<number, GenesisMilestoneSpec[]> = {
  12: [
    { day: 1, startVerse: 1, endVerse: 3, title: 'The Call of Abram', subtitle: 'A land and great blessing', objective: 'Walk to Beacon 1 to hear God’s promise to Abram.' },
    { day: 2, startVerse: 4, endVerse: 5, title: 'Journey to Canaan', subtitle: 'Departing from Haran', objective: 'Walk to Beacon 2 as Abram and Sarai set out.' },
    { day: 3, startVerse: 6, endVerse: 9, title: 'Altars at Shechem & Bethel', subtitle: 'Calling on the name of the Lord', objective: 'Walk to Beacon 3 to visit Abram’s altars.' },
    { day: 4, startVerse: 10, endVerse: 13, title: 'Famine & Road to Egypt', subtitle: 'A fearful request to Sarai', objective: 'Walk to Beacon 4 along the road southward.' },
    { day: 5, startVerse: 14, endVerse: 17, title: 'The Lord Protects Sarai', subtitle: 'Great plagues on Pharaoh’s house', objective: 'Walk to Beacon 5 to witness God’s intervention.' },
    { day: 6, startVerse: 18, endVerse: 20, title: 'Sent Away in Safety', subtitle: 'God preserves the promise', objective: 'Walk to the summit beacon to complete Genesis 12.' },
  ],
  13: [
    { day: 1, startVerse: 1, endVerse: 4, title: 'Return to Bethel’s Altar', subtitle: 'Calling on the Lord again', objective: 'Walk to Beacon 1 as Abram returns from Egypt.' },
    { day: 2, startVerse: 5, endVerse: 7, title: 'Great Flocks & Strife', subtitle: 'Herdsmen contend for pasture', objective: 'Walk to Beacon 2 where herdsmen clash.' },
    { day: 3, startVerse: 8, endVerse: 9, title: 'Abram’s Peacemaking Offer', subtitle: '“We are brethren”', objective: 'Walk to Beacon 3 to witness Abram’s generosity.' },
    { day: 4, startVerse: 10, endVerse: 13, title: 'Lot Chooses Jordan’s Plain', subtitle: 'Looking eastward toward Sodom', objective: 'Walk to Beacon 4 to see Lot’s fateful choice.' },
    { day: 5, startVerse: 14, endVerse: 17, title: 'Promise of the Whole Land', subtitle: 'North, south, east, and west', objective: 'Walk to Beacon 5 to hear God renew His promise.' },
    { day: 6, startVerse: 18, endVerse: 18, title: 'Altar at Mamre in Hebron', subtitle: 'Dwelling by the terebinth trees', objective: 'Walk to the summit beacon to complete Genesis 13.' },
  ],
  14: [
    { day: 1, startVerse: 1, endVerse: 4, title: 'Four Kings Go to War', subtitle: 'Rebellion in the thirteenth year', objective: 'Walk to Beacon 1 overlooking the Valley of Siddim.' },
    { day: 2, startVerse: 5, endVerse: 9, title: 'Battle of Four Against Five', subtitle: 'Campaign across the highlands', objective: 'Walk to Beacon 2 to survey the kings’ battle.' },
    { day: 3, startVerse: 10, endVerse: 12, title: 'Lot Taken Captive', subtitle: 'Asphalt pits and plunder', objective: 'Walk to Beacon 3 where news of Lot begins.' },
    { day: 4, startVerse: 13, endVerse: 16, title: 'Abram’s Night Rescue', subtitle: 'Three hundred eighteen servants', objective: 'Walk to Beacon 4 to follow Abram’s rescue.' },
    { day: 5, startVerse: 17, endVerse: 20, title: 'Melchizedek’s Blessing', subtitle: 'Bread, wine, and a tithe', objective: 'Walk to Beacon 5 to meet the king of Salem.' },
    { day: 6, startVerse: 21, endVerse: 24, title: 'Abram Refuses Sodom’s Spoil', subtitle: 'Integrity before God Most High', objective: 'Walk to the summit beacon to complete Genesis 14.' },
  ],
  15: [
    { day: 1, startVerse: 1, endVerse: 4, title: '“I Am Your Shield”', subtitle: 'Promise of a true heir', objective: 'Walk to Beacon 1 to hear God’s vision to Abram.' },
    { day: 2, startVerse: 5, endVerse: 6, title: 'Count the Stars', subtitle: 'Credited as righteousness', objective: 'Walk to Beacon 2 beneath the starry promise.' },
    { day: 3, startVerse: 7, endVerse: 11, title: 'Preparing the Sacrifice', subtitle: 'Abram guards the offering', objective: 'Walk to Beacon 3 to set the covenant pieces.' },
    { day: 4, startVerse: 12, endVerse: 16, title: 'Deep Sleep & Prophecy', subtitle: 'Four hundred years foretold', objective: 'Walk to Beacon 4 as evening settles in.' },
    { day: 5, startVerse: 17, endVerse: 17, title: 'Smoking Oven & Torch', subtitle: 'God seals the covenant Himself', objective: 'Walk to Beacon 5 to behold the covenant fire.' },
    { day: 6, startVerse: 18, endVerse: 21, title: 'Borders of the Promised Land', subtitle: 'From Egypt to the Euphrates', objective: 'Walk to the summit beacon to complete Genesis 15.' },
  ],
  16: [
    { day: 1, startVerse: 1, endVerse: 3, title: 'Sarai & Hagar', subtitle: 'Ten years in Canaan', objective: 'Walk to Beacon 1 to begin Hagar’s story.' },
    { day: 2, startVerse: 4, endVerse: 6, title: 'Tension in the Household', subtitle: 'Hagar flees to the wilderness', objective: 'Walk to Beacon 2 as Hagar departs into the desert.' },
    { day: 3, startVerse: 7, endVerse: 9, title: 'Spring on the Way to Shur', subtitle: 'The Angel of the Lord speaks', objective: 'Walk to Beacon 3 by the wilderness spring.' },
    { day: 4, startVerse: 10, endVerse: 12, title: 'Promise of Ishmael', subtitle: 'The Lord has heard affliction', objective: 'Walk to Beacon 4 to hear the blessing of Ishmael.' },
    { day: 5, startVerse: 13, endVerse: 14, title: '“You-Are-the-God-Who-Sees”', subtitle: 'The well Beer Lahai Roi', objective: 'Walk to Beacon 5 to honor the God who sees.' },
    { day: 6, startVerse: 15, endVerse: 16, title: 'Birth of Ishmael', subtitle: 'Abram at eighty-six years', objective: 'Walk to the summit beacon to complete Genesis 16.' },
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

export function getGenesis12to16Chapter(chapter: number): ParsedGenesisChapter | null {
  if (chapter < 12 || chapter > 16) return null;
  const cached = PARSED_CACHE.get(chapter);
  if (cached) return cached;

  const raw = RAW_GENESIS_12_TO_16[chapter];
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

export function getGenesis12to16Milestones(chapter: number): GenesisMilestone[] | null {
  const specs = GENESIS_12_TO_16_MILESTONES[chapter];
  if (!specs) return null;
  const parsed = getGenesis12to16Chapter(chapter);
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

export function hasGenesis12to16Chapter(bookId: string, chapter: number): boolean {
  return bookId === 'genesis' && chapter >= 12 && chapter <= 16;
}

export function releaseGenesis12to16Cache(): void {
  PARSED_CACHE.clear();
}
