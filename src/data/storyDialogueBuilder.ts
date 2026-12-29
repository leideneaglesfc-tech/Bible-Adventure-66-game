// Transforms 3D gameplay station content from raw scripture text into
// engaging Narrator storytelling and human-to-human dialogue scripts.
// Raw scripture stays preserved outside 3D mode (Story Preview / Reader & Quizzes).

import { getBookCharacterConfig } from './bookCharacterMap';
import type { CreationMission } from '../types/game';

export type StoryRole = 'narrator' | 'human' | 'traveler';

export interface StoryLine {
  id: string;
  speaker: string;
  role: StoryRole;
  text: string;
  genderHint?: 'male' | 'female';
}

export interface WorldExchange {
  title: string;
  lines: StoryLine[];
  spokenText: string;
}

const KNOWN_FEMALE_SPEAKERS = new Set<string>([
  'eve',
  'sarah',
  'sarai',
  'hagar',
  'rebekah',
  'rachel',
  'leah',
  'dinah',
  'tamar',
  'miriam',
  'deborah',
  'rahab',
  'naomi',
  'ruth',
  'hannah',
  'esther',
  'mary',
  'martha',
  'elizabeth',
  'lydia',
  'priscilla',
  'woman',
  'wife',
  'mother',
  'daughter',
  'maid',
  'sister',
  'elder woman',
  'guide',
]);

const KNOWN_HUMAN_NAMES = [
  'Abraham',
  'Abram',
  'Sarah',
  'Sarai',
  'Hagar',
  'Isaac',
  'Rebekah',
  'Jacob',
  'Israel',
  'Esau',
  'Laban',
  'Rachel',
  'Leah',
  'Joseph',
  'Reuben',
  'Simeon',
  'Levi',
  'Judah',
  'Benjamin',
  'Pharaoh',
  'Steward',
  'Servant',
  'Bethuel',
  'Adam',
  'Eve',
  'Cain',
  'Abel',
  'Lamech',
  'Noah',
  'Shem',
  'Ham',
  'Japheth',
  'Lot',
  'Melchizedek',
  'Abimelech',
  'Ephron',
  'Moses',
  'Aaron',
  'Miriam',
  'Joshua',
  'Caleb',
  'Rahab',
  'Deborah',
  'Gideon',
  'Naomi',
  'Ruth',
  'Boaz',
  'Hannah',
  'Samuel',
  'David',
  'Jonathan',
  'Saul',
  'Solomon',
  'Elijah',
  'Elisha',
  'Nehemiah',
  'Esther',
  'Mordecai',
  'Job',
  'Isaiah',
  'Jeremiah',
  'Ezekiel',
  'Daniel',
  'Jonah',
  'Peter',
  'John',
  'James',
  'Andrew',
  'Matthew',
  'Thomas',
  'Philip',
  'Mary',
  'Martha',
  'Paul',
  'Silas',
  'Barnabas',
  'Timothy',
  'Luke',
  'Stephen',
  'Elder',
  'Shepherd',
  'Watchman',
  'Traveler',
  'Brothers',
  'The Brothers',
  'The Servant',
  'The Woman',
  'The Man',
  'The Father',
];

// Handcrafted immersive storytelling & human dialogue for Genesis 1 (Days 1–6)
const GENESIS_1_DIALOGUES: Record<number, StoryLine[]> = {
  1: [
    {
      id: 'g1_d1_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Long before any road, footstep, or sunrise, the world lay silent and dark over deep, still waters.',
    },
    {
      id: 'g1_d1_2',
      speaker: 'Traveler',
      role: 'traveler',
      text: 'Everything feels so quiet here. How did a world like this even begin?',
    },
    {
      id: 'g1_d1_3',
      speaker: 'Elder Storyteller',
      role: 'human',
      genderHint: 'male',
      text: 'Watch the horizon, traveler. Out of total darkness came the very first dawn—bright, warm, and unafraid.',
    },
    {
      id: 'g1_d1_4',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Day was separated from night for the first time. A soft golden glow warmed the ridge, marking the very first evening and morning.',
    },
    {
      id: 'g1_d1_5',
      speaker: 'Traveler',
      role: 'traveler',
      text: 'I can feel the light pushing back the shadows. Where should we walk next?',
    },
    {
      id: 'g1_d1_6',
      speaker: 'Elder Storyteller',
      role: 'human',
      genderHint: 'male',
      text: 'Follow the northern ridge. Now that light shines, the sky itself is ready to open above us.',
    },
  ],
  2: [
    {
      id: 'g1_d2_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'A gentle breeze rose across the ridge as misty waters lifted high and parted cleanly from the sea below.',
    },
    {
      id: 'g1_d2_2',
      speaker: 'Traveler',
      role: 'traveler',
      text: 'Look upward! Yesterday there was only stillness—now the whole sky stretches open like a giant dome.',
    },
    {
      id: 'g1_d2_3',
      speaker: 'Elder Storyteller',
      role: 'human',
      genderHint: 'male',
      text: 'Breath and weather need room to move. Above the waters, a blue canopy now shelters everything that will soon live beneath it.',
    },
    {
      id: 'g1_d2_4',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Drifting clouds gathered across the new sky. The second evening settled calmly over water and air.',
    },
  ],
  3: [
    {
      id: 'g1_d3_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Across the eastern horizon, swirling waters pulled back into deep blue basins, revealing warm dry earth beneath the sunlight.',
    },
    {
      id: 'g1_d3_2',
      speaker: 'Traveler',
      role: 'traveler',
      text: 'Wait—listen to the soil! Green blades are pushing straight through the stone dust, and trees are already bearing fruit.',
    },
    {
      id: 'g1_d3_3',
      speaker: 'Elder Storyteller',
      role: 'human',
      genderHint: 'male',
      text: 'Every seed carries tomorrow inside it. Grasses, herbs, and orchards clothe the hills so no living thing will ever go hungry.',
    },
    {
      id: 'g1_d3_4',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Wildflowers opened along the ridge while waves tapped gently against the shore. The third day closed in quiet beauty.',
    },
  ],
  4: [
    {
      id: 'g1_d4_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'From the western crest, the heavens deepened into crystal clarity—a stage set for rhythm, seasons, and travel.',
    },
    {
      id: 'g1_d4_2',
      speaker: 'Traveler',
      role: 'traveler',
      text: 'The sun feels steady overhead, and when dusk falls, the moon and thousands of stars trace paths across the dark.',
    },
    {
      id: 'g1_d4_3',
      speaker: 'Elder Storyteller',
      role: 'human',
      genderHint: 'male',
      text: 'People will measure journeys, harvests, and years by those lights. Even in the darkest night, we will never walk without a lamp above.',
    },
    {
      id: 'g1_d4_4',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Sunlight faded into silver starlight over the water, bringing the fourth day to a peaceful close.',
    },
  ],
  5: [
    {
      id: 'g1_d5_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Down at the southern cove, the quiet world suddenly burst into motion and song.',
    },
    {
      id: 'g1_d5_2',
      speaker: 'Traveler',
      role: 'traveler',
      text: 'Did you see that splash out in the deep? And look—flocks of birds are gliding right through the clouds above us!',
    },
    {
      id: 'g1_d5_3',
      speaker: 'Elder Storyteller',
      role: 'human',
      genderHint: 'male',
      text: 'Now the oceans and skies are no longer empty stages—they are homes alive with wingbeats, fins, and chorus.',
    },
    {
      id: 'g1_d5_4',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Gulls circled the sunlit cliffs while bright schools darted under the ripples, ending the fifth day with joyful energy.',
    },
  ],
  6: [
    {
      id: 'g1_d6_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Morning warmed the summit pavilion. Across the meadows walked herds of gentle creatures, and at last humanity stepped into the garden.',
    },
    {
      id: 'g1_d6_2',
      speaker: 'Adam',
      role: 'human',
      genderHint: 'male',
      text: 'Welcome to the summit, traveler. Look out over everything—the orchards, the cove, the sky filled with song. We have been given this home to care for together.',
    },
    {
      id: 'g1_d6_3',
      speaker: 'Eve',
      role: 'human',
      genderHint: 'female',
      text: 'Every seed and creature has a place here. Nothing was rushed, and nothing was forgotten—it is truly good.',
    },
    {
      id: 'g1_d6_4',
      speaker: 'Traveler',
      role: 'traveler',
      text: 'Standing here with both of you, the whole story feels alive. I am ready to remember every moment of it!',
    },
    {
      id: 'g1_d6_5',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'So the sixth day ended in warmth and wonder. Your walk across Creation is complete—step forward when you are ready for the chapter challenge.',
    },
  ],
};

// Handcrafted storytelling & dialogue for Genesis 24 (A Bride for Isaac)
const GENESIS_24_DIALOGUES: Record<number, StoryLine[]> = {
  1: [
    {
      id: 'g24_1_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Evening shadows lengthened outside Abraham’s tent. Old and weathered from many journeys, Abraham called his most trusted servant close.',
    },
    {
      id: 'g24_1_2',
      speaker: 'Abraham',
      role: 'human',
      genderHint: 'male',
      text: 'Promise me you will travel back to my homeland and family to find a wife for my son Isaac. Do not choose one from the towns around us here.',
    },
    {
      id: 'g24_1_3',
      speaker: 'Servant',
      role: 'human',
      genderHint: 'male',
      text: 'What if the young woman is unwilling to leave her home and travel all the way back with me? Should I take Isaac there instead?',
    },
    {
      id: 'g24_1_4',
      speaker: 'Abraham',
      role: 'human',
      genderHint: 'male',
      text: 'Never take my son back there. Trust that the way will be prepared ahead of you—and if she refuses, your oath is released.',
    },
  ],
  2: [
    {
      id: 'g24_2_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'With ten loaded camels and provisions from his master’s house, the servant crossed the desert road until dusk brought him to a stone well outside Nahor.',
    },
    {
      id: 'g24_2_2',
      speaker: 'Servant',
      role: 'human',
      genderHint: 'male',
      text: 'Let the travelers rest by the cool water. I will watch for a kind heart—someone who offers a drink not only to me, but to all these thirsty camels too.',
    },
    {
      id: 'g24_2_3',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Before his quiet hope was even finished, footsteps approached from the town gate carrying a clay pitcher.',
    },
  ],
  3: [
    {
      id: 'g24_3_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'A young woman named Rebekah came down the well steps, drew cool water, and hurried back up toward the travelers.',
    },
    {
      id: 'g24_3_2',
      speaker: 'Servant',
      role: 'human',
      genderHint: 'male',
      text: 'Excuse me—could I trouble you for a small drink from your pitcher?',
    },
    {
      id: 'g24_3_3',
      speaker: 'Rebekah',
      role: 'human',
      genderHint: 'female',
      text: 'Drink, my lord! And don’t worry about your camels—I will run back and fill the trough until every last one has had enough.',
    },
    {
      id: 'g24_3_4',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Silently amazed, the servant watched her make trip after trip until the whole caravan stood refreshed in the golden dusk.',
    },
  ],
  4: [
    {
      id: 'g24_4_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Once the camels finished drinking, the servant gifted Rebekah fine gold ornaments and asked whose family she belonged to.',
    },
    {
      id: 'g24_4_2',
      speaker: 'Rebekah',
      role: 'human',
      genderHint: 'female',
      text: 'I am Rebekah, daughter of Bethuel and granddaughter of Nahor. We have plenty of straw, feed, and room for you to lodge tonight.',
    },
    {
      id: 'g24_4_3',
      speaker: 'Servant',
      role: 'human',
      genderHint: 'male',
      text: 'What an extraordinary kindness! After all those miles, I have been led straight to my master’s own household.',
    },
  ],
  5: [
    {
      id: 'g24_5_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Inside the family home, Rebekah’s brother Laban and father Bethuel set out a meal—but the servant refused to eat before sharing his errand.',
    },
    {
      id: 'g24_5_2',
      speaker: 'Servant',
      role: 'human',
      genderHint: 'male',
      text: 'Every detail unfolded at the well just as I hoped. Now tell me plainly—will you let Rebekah go back with me as Isaac’s wife?',
    },
    {
      id: 'g24_5_3',
      speaker: 'Laban',
      role: 'human',
      genderHint: 'male',
      text: 'We cannot stand in the way of something so clearly meant to be. Ask Rebekah herself in the morning.',
    },
    {
      id: 'g24_5_4',
      speaker: 'Rebekah',
      role: 'human',
      genderHint: 'female',
      text: 'I am ready. I will go with this man.',
    },
  ],
  6: [
    {
      id: 'g24_6_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Days later, as twilight softened the southern hills, Isaac walked out into the open field in quiet thought and spotted camels approaching.',
    },
    {
      id: 'g24_6_2',
      speaker: 'Rebekah',
      role: 'human',
      genderHint: 'female',
      text: 'Who is that man walking through the field to meet us?',
    },
    {
      id: 'g24_6_3',
      speaker: 'Servant',
      role: 'human',
      genderHint: 'male',
      text: 'That is my master’s son, Isaac.',
    },
    {
      id: 'g24_6_4',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Rebekah covered herself modestly and stepped down to greet him. Isaac welcomed her into his mother’s tent, and after years of grief he finally found comfort and love.',
    },
  ],
};

// Handcrafted storytelling & dialogue for Genesis 42 (Joseph’s Brothers Go to Egypt)
const GENESIS_42_DIALOGUES: Record<number, StoryLine[]> = {
  1: [
    {
      id: 'g42_1_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Famine gripped Canaan, leaving grain bins nearly empty. Old Jacob looked at his anxious sons sitting silent around the camp.',
    },
    {
      id: 'g42_1_2',
      speaker: 'Jacob',
      role: 'human',
      genderHint: 'male',
      text: 'Why do you keep staring at one another? I have heard there is grain in Egypt. Go down and buy food so our families may live.',
    },
    {
      id: 'g42_1_3',
      speaker: 'Reuben',
      role: 'human',
      genderHint: 'male',
      text: 'We ten will leave at sunrise. Shall we bring young Benjamin along too?',
    },
    {
      id: 'g42_1_4',
      speaker: 'Jacob',
      role: 'human',
      genderHint: 'male',
      text: 'No—Benjamin stays beside me. I cannot risk losing him too.',
    },
  ],
  2: [
    {
      id: 'g42_2_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Weeks later, the ten brothers stood beneath the tall sandstone arches of Egypt’s royal granary. Without knowing it, they bowed face-down before Joseph himself.',
    },
    {
      id: 'g42_2_2',
      speaker: 'Joseph',
      role: 'human',
      genderHint: 'male',
      text: 'Where do you come from?',
    },
    {
      id: 'g42_2_3',
      speaker: 'Judah',
      role: 'human',
      genderHint: 'male',
      text: 'From the land of Canaan, my lord—we have only come to buy food.',
    },
    {
      id: 'g42_2_4',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Joseph recognized every face immediately, yet masked his voice and spoke sternly to test whether their hearts had changed.',
    },
    {
      id: 'g42_2_5',
      speaker: 'Joseph',
      role: 'human',
      genderHint: 'male',
      text: 'I say you are spies—come to inspect the weak places of this land!',
    },
  ],
  3: [
    {
      id: 'g42_3_1',
      speaker: 'Brothers',
      role: 'human',
      genderHint: 'male',
      text: 'No, my lord! We are honest men, all sons of one father. Twelve brothers in all—the youngest is home today, and one is gone.',
    },
    {
      id: 'g42_3_2',
      speaker: 'Joseph',
      role: 'human',
      genderHint: 'male',
      text: 'Then prove your words. You will not leave unless that youngest brother stands before me.',
    },
    {
      id: 'g42_3_3',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'For three long days the brothers waited behind prison doors, wondering how a simple trip for bread had turned so terrifying.',
    },
  ],
  4: [
    {
      id: 'g42_4_1',
      speaker: 'Joseph',
      role: 'human',
      genderHint: 'male',
      text: 'On this third day, hear my terms: leave one brother bound here while the rest carry grain back to your hungry homes. Return with your youngest brother, and you will live.',
    },
    {
      id: 'g42_4_2',
      speaker: 'Judah',
      role: 'human',
      genderHint: 'male',
      text: 'We are paying for what we did to our brother years ago. He pleaded with us, and we refused to listen.',
    },
    {
      id: 'g42_4_3',
      speaker: 'Reuben',
      role: 'human',
      genderHint: 'male',
      text: 'Didn’t I warn you not to harm the boy? Now his suffering is catching up with all of us.',
    },
    {
      id: 'g42_4_4',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'They had no idea Joseph understood every word without the interpreter. Quietly turning away so they could not see, he wept—then returned and had Simeon bound before their eyes.',
    },
  ],
  5: [
    {
      id: 'g42_5_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Secretly, Joseph ordered his servants to fill every sack with grain—and slip each brother’s silver money right back inside.',
    },
    {
      id: 'g42_5_2',
      speaker: 'Judah',
      role: 'human',
      genderHint: 'male',
      text: 'Stop the donkeys! Look at the top of my sack—my silver is right back inside! What is happening to us?',
    },
    {
      id: 'g42_5_3',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Their hearts sank with fear as the road stretched back toward Canaan, every coin feeling like a trap waiting to spring.',
    },
  ],
  6: [
    {
      id: 'g42_6_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Home in Canaan, the brothers poured out the grain—and every bundle of silver clattered out onto the woven mats.',
    },
    {
      id: 'g42_6_2',
      speaker: 'Jacob',
      role: 'human',
      genderHint: 'male',
      text: 'First Joseph is gone, now Simeon is held in Egypt, and you ask to take Benjamin too? Everything is turning against me!',
    },
    {
      id: 'g42_6_3',
      speaker: 'Reuben',
      role: 'human',
      genderHint: 'male',
      text: 'Place Benjamin in my hands, Father. I promise on everything dear to me that I will bring him safely back.',
    },
    {
      id: 'g42_6_4',
      speaker: 'Jacob',
      role: 'human',
      genderHint: 'male',
      text: 'Not now. He is all I have left of his mother. If harm touches him on the road, grief will carry me straight to the grave.',
    },
  ],
};

// Handcrafted storytelling & dialogue for Genesis 31 (Jacob Flees from Laban)
const GENESIS_31_DIALOGUES: Record<number, StoryLine[]> = {
  1: [
    {
      id: 'g31_1_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Trouble whispered through Laban’s pastures. Jacob overheard Laban’s sons grumbling that he had built his entire wealth from their father’s flocks.',
    },
    {
      id: 'g31_1_2',
      speaker: 'Jacob',
      role: 'human',
      genderHint: 'male',
      text: 'Rachel, Leah—come out to the field. Your father’s face has turned cold toward me, even though I served him with all my strength while he changed my wages ten times.',
    },
    {
      id: 'g31_1_3',
      speaker: 'Rachel',
      role: 'human',
      genderHint: 'female',
      text: 'What share or kindness is left for us in our father’s house anyway? It feels as if he treats us like strangers.',
    },
    {
      id: 'g31_1_4',
      speaker: 'Leah',
      role: 'human',
      genderHint: 'female',
      text: 'Everything we now have belongs to our children. It is time to leave and return home.',
    },
  ],
  2: [
    {
      id: 'g31_2_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'While Laban traveled far away to shear his sheep, Jacob loaded his family onto camels, gathered his flocks, and slipped quietly across the river toward the hills of Gilead.',
    },
    {
      id: 'g31_2_2',
      speaker: 'Traveler',
      role: 'traveler',
      text: 'Leaving without saying goodbye feels risky. Won’t Laban come chasing once he realizes the camp is gone?',
    },
    {
      id: 'g31_2_3',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'On the third day, news finally reached Laban—and he rode hard for seven days before catching up to Jacob’s tents on the mountain ridge.',
    },
  ],
  3: [
    {
      id: 'g31_3_1',
      speaker: 'Laban',
      role: 'human',
      genderHint: 'male',
      text: 'Why did you steal away in secret, carrying off my daughters without letting me kiss them goodbye? And why are my household idols missing?',
    },
    {
      id: 'g31_3_2',
      speaker: 'Jacob',
      role: 'human',
      genderHint: 'male',
      text: 'I left quietly because I feared you would take your daughters away from me by force. As for your idols, I know nothing of them—search every tent yourself.',
    },
    {
      id: 'g31_3_3',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Laban hurried through tent after tent, never suspecting Rachel sat calmly atop the camel saddle where she had tucked them away.',
    },
  ],
  4: [
    {
      id: 'g31_4_1',
      speaker: 'Jacob',
      role: 'human',
      genderHint: 'male',
      text: 'Twenty years I labored under scorching heat by day and bitter frost by night! If a lamb was lost, I paid for it from my own pocket—and you still treat me like a thief?',
    },
    {
      id: 'g31_4_2',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'After all the frustration poured out in the open air, Laban softened, remembering the quiet warning he had heard in a dream the night before.',
    },
  ],
  5: [
    {
      id: 'g31_5_1',
      speaker: 'Laban',
      role: 'human',
      genderHint: 'male',
      text: 'These daughters and children are my own flesh and blood. Let us stop fighting and pile up stones here as a witness of peace between us.',
    },
    {
      id: 'g31_5_2',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'Together their families stacked a tall stone cairn overlooking the valley—a boundary marker meaning neither would cross it to harm the other.',
    },
  ],
  6: [
    {
      id: 'g31_6_1',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'They shared a quiet supper beside the stones on the mountaintop. At dawn, Laban kissed his daughters and grandchildren goodbye and rode homeward.',
    },
    {
      id: 'g31_6_2',
      speaker: 'Traveler',
      role: 'traveler',
      text: 'What started as a desperate flight ended with peace between two families.',
    },
    {
      id: 'g31_6_3',
      speaker: 'Narrator',
      role: 'narrator',
      text: 'With the boundary heap behind him, Jacob turned his face toward Canaan—ready for whatever awaited ahead.',
    },
  ],
};

function inferGenderHint(speaker: string): 'male' | 'female' {
  const lower = speaker.toLowerCase();
  for (const name of KNOWN_FEMALE_SPEAKERS) {
    if (lower.includes(name)) return 'female';
  }
  return 'male';
}

function stripVerseNumbersAndRefs(raw: string): string {
  return raw
    // Remove "(NKJV)" or "(WEB)" tags
    .replace(/\((?:NKJV|WEB|ESV|KJV|NIV)\)/gi, '')
    // Remove standalone leading verse numbers like "1 " or "12 "
    .replace(/(^|\s)\d{1,3}(?=[A-Z“"'])/g, '$1')
    // Remove leftover verse references like "Genesis 1:1–5"
    .replace(/\b(?:Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Song|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon|Hebrews|James|Peter|Jude|Revelation)\s+\d+(?::\d+(?:[–-]\d+)?)?/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function detectSpeakerFromNarrative(prefix: string, fallbackName: string): string | null {
  const tail = prefix.slice(-140);
  // Look for "<Name> said/answered/spoke/replied/cried/called/asked/whispered"
  const verbs = 'said|answered|replied|spoke|cried|called|asked|told|warned|shouted|whispered|prayed|sang|blessed|commanded';
  for (const name of KNOWN_HUMAN_NAMES) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b${escaped}\\b[^.!?]{0,45}\\b(?:${verbs})\\b`, 'i');
    if (re.test(tail)) return name;
  }
  // Check for "Lord said" / "God said" — keep inside narrator storytelling!
  if (/\b(?:Lord|God|Spirit|Angel)\b[^.!?]{0,30}\b(?:said|spoke|called|commanded|asked)\b/i.test(tail)) {
    return null; // Frame smoothly as Narrator rather than putting raw scripture quotes as human speech
  }
  // Check generic human pronouns/nouns
  if (/\b(?:brothers|sons|men|people|crowd|servants)\b[^.!?]{0,25}\b(?:said|answered|cried|asked)\b/i.test(tail)) {
    return 'Travelers';
  }
  if (/\b(?:woman|mother|wife|daughter|girl|maid)\b[^.!?]{0,25}\b(?:said|answered|cried|asked)\b/i.test(tail)) {
    return 'Woman';
  }
  if (/\b(?:man|father|husband|king|elder|shepherd|servant|boy|steward)\b[^.!?]{0,25}\b(?:said|answered|cried|asked)\b/i.test(tail)) {
    return fallbackName;
  }
  return fallbackName;
}

function splitIntoChunks(text: string, maxLen = 200): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) ?? [text];
  const chunks: string[] = [];
  let current = '';
  for (const raw of sentences) {
    const s = raw.trim();
    if (!s) continue;
    if (current && current.length + s.length + 1 > maxLen) {
      chunks.push(current);
      current = s;
    } else {
      current = current ? `${current} ${s}` : s;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function buildGenericBookDialogue(
  bookId: string,
  bookName: string,
  chapter: number,
  stationDay: number,
  stationTitle: string,
  cleanedBody: string
): StoryLine[] {
  const cfg = getBookCharacterConfig(bookId);
  const npcA = cfg.npcs[0];
  const npcB = cfg.npcs[1];
  const leadNpc = stationDay % 2 === 1 ? npcA : (npcB ?? npcA);
  const sideNpc = stationDay % 2 === 1 ? (npcB ?? npcA) : npcA;
  const cleanTitle = stationTitle.replace(/^Station\s+\d+:\s*/i, '').trim() || `Scene ${stationDay}`;

  const lines: StoryLine[] = [
    {
      id: `${bookId}_${chapter}_s${stationDay}_n1`,
      speaker: 'Narrator',
      role: 'narrator',
      text: `You pause at ${cleanTitle} along the trail of ${bookName}, Chapter ${chapter}. A warm breeze carries the voices of travelers who know this story well.`,
    },
    {
      id: `${bookId}_${chapter}_s${stationDay}_t1`,
      speaker: 'Traveler',
      role: 'traveler',
      text: `Tell me what happens here, ${leadNpc?.label ?? 'friend'}. What should I remember from this moment?`,
    },
  ];

  if (cleanedBody) {
    const parts = splitIntoChunks(cleanedBody, 190);
    lines.push({
      id: `${bookId}_${chapter}_s${stationDay}_h1`,
      speaker: leadNpc?.label ?? 'Storyteller',
      role: 'human',
      genderHint: leadNpc?.build === 'female' ? 'female' : 'male',
      text: parts[0],
    });
    if (parts[1]) {
      lines.push({
        id: `${bookId}_${chapter}_s${stationDay}_n2`,
        speaker: 'Narrator',
        role: 'narrator',
        text: parts.slice(1).join(' '),
      });
    }
  }

  if (sideNpc && sideNpc.label !== leadNpc?.label) {
    const shortHint = sideNpc.greeting
      ? stripVerseNumbersAndRefs(sideNpc.greeting)
      : `Stay curious and keep walking—every scene in ${bookName} builds toward the next.`;
    lines.push({
      id: `${bookId}_${chapter}_s${stationDay}_h2`,
      speaker: sideNpc.label,
      role: 'human',
      genderHint: sideNpc.build === 'female' ? 'female' : 'male',
      text: shortHint,
    });
  }

  if (stationDay >= 6) {
    lines.push({
      id: `${bookId}_${chapter}_s${stationDay}_end`,
      speaker: 'Narrator',
      role: 'narrator',
      text: `Your walk through ${bookName} Chapter ${chapter} reaches its final vista. Step into the challenge whenever you are ready to recall the journey.`,
    });
  }

  return lines;
}

/**
 * Converts any 3D station mission into clean Narrator + Human Dialogue lines.
 * Guarantees NO raw verse numbers or scripture dumps appear inside 3D mode.
 */
export function buildMissionDialogue(
  bookId: string,
  bookName: string,
  chapter: number,
  mission: CreationMission
): StoryLine[] {
  // Handcrafted flagship chapters
  if (bookId === 'genesis' && chapter === 1 && GENESIS_1_DIALOGUES[mission.day]) {
    return GENESIS_1_DIALOGUES[mission.day];
  }
  if (bookId === 'genesis' && chapter === 24 && GENESIS_24_DIALOGUES[mission.day]) {
    return GENESIS_24_DIALOGUES[mission.day];
  }
  if (bookId === 'genesis' && chapter === 31 && GENESIS_31_DIALOGUES[mission.day]) {
    return GENESIS_31_DIALOGUES[mission.day];
  }
  if (bookId === 'genesis' && chapter === 42 && GENESIS_42_DIALOGUES[mission.day]) {
    return GENESIS_42_DIALOGUES[mission.day];
  }

  const cleanedRaw = stripVerseNumbersAndRefs(mission.retelling);
  const hasQuotedSpeech = /[“"][^”"]{6,}[”"]/.test(cleanedRaw);
  const bookCfg = getBookCharacterConfig(bookId);
  const fallbackSpeaker = bookCfg.npcs[mission.day % Math.max(1, bookCfg.npcs.length)]?.label ?? 'Companion';

  // For generic 66-book stations without multi-speaker narrative quotes, produce rich NPC/Traveler dialogue
  if (!hasQuotedSpeech || bookId !== 'genesis') {
    const bodyWithoutQuotedAnchor = cleanedRaw.replace(/[“"][^”"]*[”"]/g, (m) => m.replace(/[“”"]/g, ''));
    return buildGenericBookDialogue(
      bookId,
      bookName,
      chapter,
      mission.day,
      mission.title,
      bodyWithoutQuotedAnchor
    );
  }

  // Automatic screenplay parser for Genesis 2–50 verbatim milestones:
  // Separates narrative narration from human spoken dialogue and removes verse numbers.
  const lines: StoryLine[] = [];
  const quoteRegex = /“([^”]+)”|"([^"]+)"/g;
  let lastIndex = 0;
  let lineIdx = 0;
  let lastHumanSpeaker = fallbackSpeaker;

  let match: RegExpExecArray | null;
  while ((match = quoteRegex.exec(cleanedRaw)) !== null) {
    const beforeRaw = cleanedRaw.slice(lastIndex, match.index).trim();
    const quotedText = (match[1] ?? match[2] ?? '').replace(/[‘’]/g, "'").trim();
    lastIndex = match.index + match[0].length;

    if (beforeRaw.length > 3) {
      const cleanedBefore = beforeRaw.replace(/[,:;—-]+$/, '').trim();
      if (cleanedBefore.length > 3) {
        lines.push({
          id: `${bookId}_${chapter}_s${mission.day}_l${lineIdx++}`,
          speaker: 'Narrator',
          role: 'narrator',
          text: /[.!?]$/.test(cleanedBefore) ? cleanedBefore : `${cleanedBefore}.`,
        });
      }
    }

    if (quotedText.length > 1) {
      const detected = detectSpeakerFromNarrative(beforeRaw, lastHumanSpeaker);
      if (detected === null) {
        // Keep divine speech framed warmly in narrator storytelling
        lines.push({
          id: `${bookId}_${chapter}_s${mission.day}_l${lineIdx++}`,
          speaker: 'Narrator',
          role: 'narrator',
          text: `In the stillness of that moment, a promise echoed clearly: ${quotedText}`,
        });
      } else {
        lastHumanSpeaker = detected;
        lines.push({
          id: `${bookId}_${chapter}_s${mission.day}_l${lineIdx++}`,
          speaker: detected,
          role: 'human',
          genderHint: inferGenderHint(detected),
          text: quotedText,
        });
      }
    }
  }

  const tail = cleanedRaw.slice(lastIndex).trim();
  if (tail.length > 3) {
    lines.push({
      id: `${bookId}_${chapter}_s${mission.day}_l${lineIdx++}`,
      speaker: 'Narrator',
      role: 'narrator',
      text: tail,
    });
  }

  // Ensure every station opens with narrator atmosphere and feels conversational (never overly long walls of text)
  if (lines.length === 0) {
    return buildGenericBookDialogue(bookId, bookName, chapter, mission.day, mission.title, cleanedRaw);
  }

  if (lines[0].role !== 'narrator') {
    lines.unshift({
      id: `${bookId}_${chapter}_s${mission.day}_intro`,
      speaker: 'Narrator',
      role: 'narrator',
      text: `You step closer to ${mission.title} and listen to the voices unfolding right before you.`,
    });
  }

  // Cap at 8 punchy lines per station so 3D pacing stays lively
  if (lines.length > 8) {
    const kept = lines.slice(0, 7);
    const last = lines[lines.length - 1];
    kept.push(last);
    return kept;
  }

  // Add a brief Traveler reflection at the end if the scene only had narrator lines
  if (!lines.some((l) => l.role === 'human')) {
    lines.push({
      id: `${bookId}_${chapter}_s${mission.day}_trv`,
      speaker: 'Traveler',
      role: 'traveler',
      text: `I can almost picture it happening right here. Let’s keep exploring to see what unfolds next.`,
    });
  }

  return lines;
}

/**
 * Formats dialogue lines into clean natural spoken text for Kokoro-82M / browser TTS.
 */
export function buildDialogueSpokenText(lines: StoryLine[]): string {
  return lines
    .map((line) => {
      if (line.role === 'narrator') return line.text;
      return `${line.speaker} says: ${line.text}`;
    })
    .join(' ');
}

/**
 * Converts a single in-world NPC or landmark interaction into a lively mini human/narrator exchange.
 */
export function buildWorldExchange(
  speakerName: string,
  rawMessage: string,
  kind: 'human' | 'animal' | 'water' | 'sea' | 'landmark' | 'nature' | 'object'
): WorldExchange {
  const cleanMsg = stripVerseNumbersAndRefs(rawMessage);

  if (kind === 'human') {
    const lines: StoryLine[] = [
      {
        id: 'wx_h1',
        speaker: speakerName,
        role: 'human',
        genderHint: inferGenderHint(speakerName),
        text: cleanMsg,
      },
      {
        id: 'wx_h2',
        speaker: 'Traveler',
        role: 'traveler',
        text: `Thank you for walking with me, ${speakerName}. I’ll keep exploring the path ahead.`,
      },
    ];
    return {
      title: `Conversation with ${speakerName}`,
      lines,
      spokenText: `${speakerName} says: ${cleanMsg}`,
    };
  }

  const lines: StoryLine[] = [
    {
      id: 'wx_n1',
      speaker: 'Narrator',
      role: 'narrator',
      text: cleanMsg,
    },
    {
      id: 'wx_n2',
      speaker: 'Traveler',
      role: 'traveler',
      text: kind === 'animal'
        ? 'They look so peaceful here beneath the open sky.'
        : 'Every corner of this place carries a story worth remembering.',
    },
  ];

  return {
    title: speakerName,
    lines,
    spokenText: cleanMsg,
  };
}

/**
 * Cleans 3D header subtitles so raw scripture references like "(NKJV)" or verse ranges
 * stay out of 3D mode.
 */
export function formatStorySceneLabel(bookName: string, chapter: number, stationNoun: string, day: number, total: number): string {
  return `${bookName} ${chapter} · ${stationNoun} ${day} of ${total} · Story & Dialogue`;
}
