import type { HumanBuild, HumanProp } from '../engine/ProceduralActors';

export interface BibleCharacterSpec {
  id: string;
  label: string;
  build: HumanBuild;
  robeHex: string;
  cloakHex: string;
  sashHex: string;
  skinHex: number;
  hairHex: number;
  prop: HumanProp;
  isTraveler?: boolean;
  greeting?: string;
  spawn?: { x: number; z: number; yaw?: number };
}

export interface BookCharacterConfig {
  bookId: string;
  era: string;
  player: BibleCharacterSpec;
  npcs: BibleCharacterSpec[];
}

function makeNpc(
  id: string,
  label: string,
  build: HumanBuild,
  robeHex: string,
  cloakHex: string,
  sashHex: string,
  prop: HumanProp,
  greeting: string,
  spawn: { x: number; z: number; yaw?: number },
  skinHex = 0xcf9b76,
  hairHex?: number
): BibleCharacterSpec {
  return {
    id,
    label,
    build,
    robeHex,
    cloakHex,
    sashHex,
    skinHex,
    hairHex: hairHex ?? (build === 'elder' ? 0xd2cbc0 : 0x2f2116),
    prop,
    greeting,
    spawn,
  };
}

function makePreset(
  bookId: string,
  era: string,
  playerLabel: string,
  playerBuild: HumanBuild,
  pRobe: string,
  pCloak: string,
  pSash: string,
  pProp: HumanProp,
  npcs: BibleCharacterSpec[]
): BookCharacterConfig {
  return {
    bookId,
    era,
    player: {
      id: `${bookId}_player`,
      label: playerLabel,
      build: playerBuild,
      robeHex: pRobe,
      cloakHex: pCloak,
      sashHex: pSash,
      skinHex: 0xd19f78,
      hairHex: 0x352518,
      prop: pProp,
      isTraveler: true,
    },
    npcs,
  };
}

// Handcrafted character casts for all 66 books of Scripture (OT 1–39, NT 40–66)
const BOOK_CHARACTER_MAP: Record<string, BookCharacterConfig> = {
  // --- LAW (Pentateuch) ---
  genesis: makePreset('genesis', 'Creation & Patriarchs', 'Pilgrim of Genesis', 'male', '#efe7d8', '#355c7d', '#d4a853', 'staff', [
    makeNpc('gen_adam', 'Adam', 'male', '#e8dcc6', '#5a6e4b', '#b8944f', 'staff', 'Walk gently across the garden God has shaped for us.', { x: -7.5, z: 4.5, yaw: 0.7 }),
    makeNpc('gen_eve', 'Eve', 'female', '#f2e8da', '#8e6c4e', '#d4a853', 'jar', 'Every tree and blossom bears the wonder of the Creator.', { x: 7.5, z: 4.5, yaw: -0.7 }, 0xd8a886, 0x3d2a1c),
  ]),
  exodus: makePreset('exodus', 'Deliverance & Sinai', 'Israelite Pilgrim', 'male', '#ebe2d1', '#7d4d32', '#d4a853', 'staff', [
    makeNpc('exo_moses', 'Moses', 'elder', '#f2eadc', '#5b4232', '#c89b4b', 'staff', 'Stand still and see the salvation of the Lord.', { x: -7.2, z: 5.2, yaw: 0.65 }),
    makeNpc('exo_miriam', 'Miriam', 'female', '#e6ecf2', '#3f6e86', '#d8b464', 'jar', 'Sing unto the Lord, for He has triumphed gloriously.', { x: 7.4, z: 4.8, yaw: -0.65 }, 0xd39f7c, 0x2c1f16),
  ]),
  leviticus: makePreset('leviticus', 'Tabernacle Holiness', 'Worshipper of Israel', 'male', '#f6f2e8', '#3b5678', '#d4a853', 'scroll', [
    makeNpc('lev_aaron', 'Aaron', 'elder', '#f7f3ea', '#315482', '#e0b857', 'staff', 'Be holy, for the Lord your God is holy.', { x: -6.8, z: 5.5, yaw: 0.6 }),
    makeNpc('lev_scribe', 'Levite Priest', 'male', '#f1ece0', '#7c3c3c', '#d4a853', 'scroll', 'Every offering points to mercy and fellowship with God.', { x: 7.2, z: 5.0, yaw: -0.7 }),
  ]),
  numbers: makePreset('numbers', 'Wilderness Journey', 'Camp Traveler', 'male', '#e7decb', '#8d653e', '#d4a853', 'staff', [
    makeNpc('num_joshua', 'Joshua', 'male', '#dfd5c3', '#5f4931', '#c49644', 'staff', 'The Lord Himself goes before the camp by day and night.', { x: -7.5, z: 4.8, yaw: 0.7 }),
    makeNpc('num_elder', 'Elder of Israel', 'elder', '#ede4d5', '#6e5842', '#d4a853', 'scroll', 'Follow the cloud of His presence along the wilderness road.', { x: 7.6, z: 5.2, yaw: -0.65 }),
  ]),
  deuteronomy: makePreset('deuteronomy', 'Covenant Renewal', 'Hearer of the Word', 'male', '#eee5d5', '#4c657e', '#d4a853', 'scroll', [
    makeNpc('deut_moses', 'Moses', 'elder', '#f2e8d8', '#684c35', '#d4a853', 'scroll', 'Love the Lord your God with all your heart, soul, and strength.', { x: -7.0, z: 5.2, yaw: 0.65 }),
    makeNpc('deut_caleb', 'Caleb', 'male', '#e5dac7', '#4f6246', '#c99b49', 'staff', 'Be strong and of good courage as you enter the land.', { x: 7.2, z: 4.6, yaw: -0.7 }),
  ]),

  // --- HISTORY ---
  joshua: makePreset('joshua', 'Promised Land', 'Jordan Crossing Pilgrim', 'male', '#dfd4c1', '#6f4232', '#d4a853', 'staff', [
    makeNpc('josh_leader', 'Joshua', 'male', '#e2d7c5', '#7e3d2f', '#d9ad52', 'staff', 'Wherever you go, the Lord your God is with you.', { x: -7.0, z: 5.0, yaw: 0.7 }),
    makeNpc('josh_rahab', 'Rahab', 'female', '#f0e5d7', '#9c3e3c', '#e0b860', 'jar', 'The Lord your God is God in heaven above and on earth beneath.', { x: 7.4, z: 4.8, yaw: -0.65 }),
  ]),
  judges: makePreset('judges', 'Deliverers of Israel', 'Watchman of the Hills', 'male', '#e1d7c4', '#586248', '#c89b49', 'staff', [
    makeNpc('jud_deborah', 'Deborah', 'female', '#efe6d8', '#3c6756', '#d8ae58', 'scroll', 'Rise up with courage—the Lord goes out before you.', { x: -7.0, z: 5.2, yaw: 0.65 }),
    makeNpc('jud_gideon', 'Gideon', 'male', '#ded3be', '#7b5539', '#c99a48', 'sheaf', 'The Lord is with you, mighty traveler of faith.', { x: 7.4, z: 4.7, yaw: -0.65 }),
  ]),
  ruth: makePreset('ruth', 'Harvest of Loyalty', 'Bethlehem Gleaner', 'female', '#f0e4d4', '#856b48', '#d4a853', 'sheaf', [
    makeNpc('ruth_naomi', 'Naomi', 'elder', '#ece2d3', '#6e5c52', '#c89f54', 'jar', 'The Lord bless the kindness shown in this harvest field.', { x: -7.0, z: 4.8, yaw: 0.7 }),
    makeNpc('ruth_boaz', 'Boaz', 'male', '#efe7d8', '#465f44', '#d4a853', 'sheaf', 'May you find full reward under the wings of the Lord.', { x: 7.2, z: 4.8, yaw: -0.7 }),
  ]),
  '1samuel': makePreset('1samuel', 'Shepherd & King', 'Traveler of Shiloh', 'male', '#ede3d1', '#3d5e7a', '#d4a853', 'staff', [
    makeNpc('1sam_samuel', 'Samuel', 'elder', '#f2ebdc', '#5c4b3c', '#d4a853', 'scroll', 'Speak, Lord, for Your servant hears.', { x: -7.2, z: 5.2, yaw: 0.65 }),
    makeNpc('1sam_hannah', 'Hannah', 'female', '#f4eadc', '#6e4e6e', '#d6b05c', 'jar', 'My heart rejoices in the Lord; there is no Rock like our God.', { x: 7.3, z: 4.8, yaw: -0.65 }),
  ]),
  '2samuel': makePreset('2samuel', 'Kingdom Covenant', 'Royal Messenger', 'male', '#f0e7d8', '#6a3548', '#e0b857', 'scroll', [
    makeNpc('2sam_david', 'David', 'male', '#f2eadc', '#7c2f3f', '#e0b857', 'staff', 'Your house and your kingdom shall endure forever before God.', { x: -7.2, z: 5.0, yaw: 0.65 }),
    makeNpc('2sam_nathan', 'Nathan', 'elder', '#ece3d5', '#4c5870', '#c89b49', 'scroll', 'Wisdom and faithfulness guard the throne of peace.', { x: 7.4, z: 5.0, yaw: -0.7 }),
  ]),
  '1kings': makePreset('1kings', 'Temple & Prophets', 'Jerusalem Pilgrim', 'male', '#f4ece0', '#38587a', '#e2b955', 'scroll', [
    makeNpc('1ki_solomon', 'Solomon', 'male', '#f7f1e6', '#2e4a7d', '#e8c15a', 'scroll', 'Ask for an understanding heart to discern good and evil.', { x: -7.0, z: 5.2, yaw: 0.6 }),
    makeNpc('1ki_elijah', 'Elijah', 'elder', '#d9ceb8', '#6a4b34', '#b88940', 'staff', 'After the wind and fire comes the still small voice of God.', { x: 7.4, z: 4.8, yaw: -0.7 }),
  ]),
  '2kings': makePreset('2kings', 'Prophets of Faith', 'Witness of Carmel', 'male', '#e8decb', '#4d6152', '#d4a853', 'staff', [
    makeNpc('2ki_elisha', 'Elisha', 'elder', '#eae1d0', '#4f5d42', '#cfa352', 'staff', 'Those who are with us are more than those against us.', { x: -7.2, z: 5.0, yaw: 0.65 }),
    makeNpc('2ki_woman', 'Shunammite Host', 'female', '#f2e8da', '#8e6248', '#d4a853', 'jar', 'Peace be with your journey; rest in the mercy of the Lord.', { x: 7.4, z: 4.8, yaw: -0.65 }),
  ]),
  '1chronicles': makePreset('1chronicles', 'Song of the Ark', 'Temple Musician', 'male', '#f1e9dc', '#3c5a7e', '#e0b857', 'scroll', [
    makeNpc('1ch_levite', 'Asaph the Singer', 'elder', '#f2ebde', '#345478', '#d8ae58', 'scroll', 'Give thanks to the Lord, for He is good and His mercy endures.', { x: -7.0, z: 5.0, yaw: 0.65 }),
    makeNpc('1ch_herald', 'Ark Bearer', 'male', '#ebe2d2', '#7a5233', '#d4a853', 'staff', 'Sing to the Lord, all the earth; proclaim His salvation!', { x: 7.2, z: 4.8, yaw: -0.7 }),
  ]),
  '2chronicles': makePreset('2chronicles', 'Prayer & Revival', 'Sanctuary Pilgrim', 'male', '#f3ebde', '#495b7a', '#dfb754', 'scroll', [
    makeNpc('2ch_priest', 'High Priest', 'elder', '#f6f1e6', '#2e4e78', '#e4bc5a', 'scroll', 'If My people humble themselves and pray, I will heal their land.', { x: -7.0, z: 5.2, yaw: 0.65 }),
    makeNpc('2ch_watchman', 'Gatekeeper', 'male', '#e7decb', '#5e4b3a', '#cfa252', 'staff', 'Stand firm in praise, for the battle belongs to the Lord.', { x: 7.4, z: 4.8, yaw: -0.7 }),
  ]),
  ezra: makePreset('ezra', 'Rebuilding the Altar', 'Returning Exile', 'male', '#eae1d1', '#4d6a5c', '#d4a853', 'scroll', [
    makeNpc('ezr_ezra', 'Ezra the Scribe', 'elder', '#f0e7d8', '#3c5968', '#d4a853', 'scroll', 'Prepare your heart to seek the Law of the Lord and to do it.', { x: -7.0, z: 5.0, yaw: 0.65 }),
    makeNpc('ezr_builder', 'Temple Mason', 'male', '#e3d9c6', '#7b583d', '#c79b4b', 'staff', 'The joy of the Lord is our strength as we restore His house.', { x: 7.4, z: 4.8, yaw: -0.7 }),
  ]),
  nehemiah: makePreset('nehemiah', 'Walls of Jerusalem', 'Wall Builder', 'male', '#e6dcc9', '#6e523a', '#d4a853', 'staff', [
    makeNpc('neh_nehemiah', 'Nehemiah', 'male', '#eee5d5', '#425d76', '#d8ae58', 'scroll', 'Let us rise up and build—the God of heaven will prosper us.', { x: -7.0, z: 5.0, yaw: 0.65 }),
    makeNpc('neh_worker', 'Daughter of Jerusalem', 'female', '#f2e8d9', '#5a6e54', '#d4a853', 'jar', 'With prayer and steadfast hands the gates stand strong again.', { x: 7.2, z: 4.8, yaw: -0.65 }),
  ]),
  esther: makePreset('esther', 'Courage for Such a Time', 'Royal Witness', 'female', '#f6efe4', '#6d3c68', '#e5c060', 'scroll', [
    makeNpc('est_esther', 'Queen Esther', 'female', '#f7f1e7', '#6c2d5c', '#e6c15f', 'scroll', 'Perhaps you have come to the kingdom for such a time as this.', { x: -7.0, z: 5.0, yaw: 0.65 }),
    makeNpc('est_mordecai', 'Mordecai', 'elder', '#ece3d5', '#344f72', '#d4a853', 'staff', 'Trust in the hidden hand of Providence in every season.', { x: 7.4, z: 5.0, yaw: -0.7 }),
  ]),

  // --- POETRY & WISDOM ---
  job: makePreset('job', 'Steadfast Faith', 'Seeker of Wisdom', 'male', '#e8dfd0', '#5a4d45', '#c89e4e', 'staff', [
    makeNpc('job_job', 'Job of Uz', 'elder', '#ebe2d2', '#645247', '#c49a4c', 'staff', 'I know that my Redeemer lives, and He shall stand at last.', { x: -7.2, z: 5.0, yaw: 0.65 }),
    makeNpc('job_elihu', 'Elihu', 'male', '#efe6d8', '#466073', '#d4a853', 'scroll', 'Behold, God is exalted by His power; who teaches like Him?', { x: 7.4, z: 4.8, yaw: -0.7 }),
  ]),
  psalms: makePreset('psalms', 'Songs of Praise', 'Psalmist Pilgrim', 'male', '#f3ebdd', '#3c6184', '#e0b857', 'scroll', [
    makeNpc('psa_david', 'David the Psalmist', 'male', '#f5ede0', '#446888', '#e2bc5c', 'staff', 'The Lord is my shepherd; I shall not want.', { x: -7.0, z: 5.0, yaw: 0.65 }),
    makeNpc('psa_singer', 'Temple Choirister', 'female', '#f4eadc', '#5b7358', '#d8b058', 'scroll', 'Make a joyful shout to the Lord, all you lands!', { x: 7.4, z: 4.8, yaw: -0.65 }),
  ]),
  proverbs: makePreset('proverbs', 'Path of Wisdom', 'Student of Wisdom', 'male', '#f2e9da', '#4b5a78', '#d9b056', 'scroll', [
    makeNpc('prv_sage', 'Royal Sage', 'elder', '#f6f0e4', '#334d76', '#e2ba58', 'scroll', 'Trust in the Lord with all your heart, and lean not on your own understanding.', { x: -7.0, z: 5.0, yaw: 0.65 }),
    makeNpc('prv_virtue', 'Wisdom Guide', 'female', '#f4ebd9', '#8c6943', '#d9b056', 'jar', 'Her ways are ways of pleasantness, and all her paths are peace.', { x: 7.4, z: 4.8, yaw: -0.65 }),
  ]),
  ecclesiastes: makePreset('ecclesiastes', 'Seasons Under Heaven', 'Thoughtful Pilgrim', 'male', '#eee5d6', '#615d55', '#cfa352', 'scroll', [
    makeNpc('ecc_preacher', 'The Preacher', 'elder', '#efe7d8', '#52504c', '#d4a853', 'staff', 'To everything there is a season, a time for every purpose under heaven.', { x: -7.2, z: 5.0, yaw: 0.65 }),
    makeNpc('ecc_companion', 'Watchful Scholar', 'male', '#e8dfd0', '#45605a', '#c9a050', 'scroll', 'Fear God and keep His commandments, for this is man’s all.', { x: 7.2, z: 4.8, yaw: -0.7 }),
  ]),
  songofsolomon: makePreset('songofsolomon', 'Garden of Devotion', 'Garden Pilgrim', 'female', '#f6ede2', '#8c4f5a', '#e0b860', 'sheaf', [
    makeNpc('sos_beloved', 'Shepherd King', 'male', '#f3eadb', '#6d3e4a', '#dfb65a', 'staff', 'For lo, the winter is past; the flowers appear on the earth.', { x: -7.0, z: 4.8, yaw: 0.7 }),
    makeNpc('sos_daughter', 'Shulamite Maiden', 'female', '#f7f0e6', '#56755a', '#e0b860', 'jar', 'Set me as a seal upon your heart; love is as strong as eternity.', { x: 7.2, z: 4.8, yaw: -0.7 }),
  ]),

  // --- MAJOR PROPHETS ---
  isaiah: makePreset('isaiah', 'Light to the Nations', 'Messenger of Peace', 'male', '#f4ece0', '#38577c', '#e0b858', 'scroll', [
    makeNpc('isa_isaiah', 'Isaiah', 'elder', '#f6f0e6', '#335276', '#e2bb58', 'scroll', 'Arise, shine; for your light has come, and the glory of the Lord is risen.', { x: -7.0, z: 5.0, yaw: 0.65 }),
    makeNpc('isa_watchman', 'Watchman on the Wall', 'male', '#ebe2d2', '#645448', '#d4a853', 'staff', 'How beautiful are the feet of him who brings good news!', { x: 7.4, z: 4.8, yaw: -0.7 }),
  ]),
  jeremiah: makePreset('jeremiah', 'Hope in the New Covenant', 'Faithful Witness', 'male', '#ede3d4', '#6d4b3c', '#d4a853', 'scroll', [
    makeNpc('jer_jeremiah', 'Jeremiah', 'elder', '#eee4d5', '#684738', '#cfa352', 'scroll', 'I know the thoughts that I think toward you—thoughts of peace and hope.', { x: -7.0, z: 5.0, yaw: 0.65 }),
    makeNpc('jer_baruch', 'Baruch the Scribe', 'male', '#eae1d2', '#4a5a68', '#d4a853', 'scroll', 'Every word the Lord speaks endures even through seasons of weeping.', { x: 7.4, z: 4.8, yaw: -0.7 }),
  ]),
  lamentations: makePreset('lamentations', 'Great Is Thy Faithfulness', 'Night Vigil Pilgrim', 'male', '#e8dfd0', '#4f4f64', '#c9a050', 'staff', [
    makeNpc('lam_mourner', 'City Elder', 'elder', '#e6ddd0', '#494758', '#c89f50', 'scroll', 'Through the Lord’s mercies we are not consumed; His compassions fail not.', { x: -7.0, z: 5.0, yaw: 0.65 }),
    makeNpc('lam_keeper', 'Daughter of Zion', 'female', '#efe6d8', '#685260', '#d4a853', 'jar', 'They are new every morning; great is Your faithfulness.', { x: 7.4, z: 4.8, yaw: -0.65 }),
  ]),
  ezekiel: makePreset('ezekiel', 'Valley of Living Waters', 'Seer by the River', 'male', '#ede4d5', '#3d6370', '#dfb754', 'scroll', [
    makeNpc('eze_ezekiel', 'Ezekiel', 'elder', '#f2eadc', '#355f6e', '#dfb754', 'staff', 'I will give you a new heart and put a new spirit within you.', { x: -7.2, z: 5.0, yaw: 0.65 }),
    makeNpc('eze_witness', 'River Keeper', 'male', '#e7decb', '#4d6a5c', '#d4a853', 'jar', 'Everything will live wherever the river of God flows.', { x: 7.4, z: 4.8, yaw: -0.7 }),
  ]),
  daniel: makePreset('daniel', 'Steadfast in Exile', 'Prayerful Traveler', 'male', '#f3ebdd', '#2e4e78', '#e2bb58', 'scroll', [
    makeNpc('dan_daniel', 'Daniel', 'elder', '#f6efe4', '#2e4b73', '#e2bb58', 'scroll', 'He delivers and rescues, and works signs in heaven and on earth.', { x: -7.0, z: 5.0, yaw: 0.65 }),
    makeNpc('dan_friend', 'Faithful Companion', 'male', '#ebe2d2', '#704a38', '#d4a853', 'staff', 'Our God whom we serve is able to deliver us.', { x: 7.4, z: 4.8, yaw: -0.7 }),
  ]),

  // --- GOSPELS ---
  matthew: makePreset('matthew', 'Kingdom of Heaven', 'Galilean Disciple', 'male', '#f4ece0', '#345a82', '#e0b858', 'scroll', [
    makeNpc('mat_scribe', 'Matthew', 'male', '#f1e8d8', '#426080', '#d8b058', 'scroll', 'Seek first the kingdom of God and His righteousness.', { x: -7.2, z: 5.0, yaw: 0.65 }),
    makeNpc('mat_mary', 'Mary', 'female', '#f6f0e6', '#3c6896', '#e0b858', 'jar', 'Blessed are the peacemakers, for they shall be called sons of God.', { x: 7.4, z: 4.8, yaw: -0.65 }),
  ]),
  mark: makePreset('mark', 'Servant King', 'Road Traveler', 'male', '#ede3d4', '#3d695e', '#d9b056', 'staff', [
    makeNpc('mrk_peter', 'Peter', 'male', '#e9dfce', '#4e6378', '#cfa352', 'staff', 'With God all things are possible—follow Him with joy!', { x: -7.2, z: 5.0, yaw: 0.65 }),
    makeNpc('mrk_mark', 'John Mark', 'male', '#f2e9da', '#6e4e38', '#d4a853', 'scroll', 'The Son of Man came not to be served, but to serve.', { x: 7.4, z: 4.8, yaw: -0.7 }),
  ]),
  luke: makePreset('luke', 'Good News of Great Joy', 'Emmaus Pilgrim', 'male', '#f3ebdd', '#486a5e', '#dfb754', 'scroll', [
    makeNpc('luk_luke', 'Luke the Physician', 'male', '#f4ece0', '#3f6258', '#d8b058', 'scroll', 'Do not be afraid, for I bring you good tidings of great joy.', { x: -7.2, z: 5.0, yaw: 0.65 }),
    makeNpc('luk_martha', 'Martha of Bethany', 'female', '#f2e8da', '#7c5548', '#d4a853', 'jar', 'Every word of compassion brings peace to the weary heart.', { x: 7.4, z: 4.8, yaw: -0.65 }),
  ]),
  john: makePreset('john', 'Light & Living Water', 'Beloved Witness', 'male', '#f6f0e6', '#325a82', '#e4bc5a', 'scroll', [
    makeNpc('jhn_john', 'John', 'elder', '#f6f1e6', '#355c85', '#e4bc5a', 'scroll', 'In the beginning was the Word, and the Word was the light of men.', { x: -7.2, z: 5.0, yaw: 0.65 }),
    makeNpc('jhn_mary', 'Mary of Bethany', 'female', '#f5ede0', '#4f6d8c', '#e0b858', 'jar', 'Whoever believes in Him shall have rivers of living water.', { x: 7.4, z: 4.8, yaw: -0.65 }),
  ]),

  // --- ACTS ---
  acts: makePreset('acts', 'Witnesses to the Earth', 'Journeying Apostle', 'male', '#f2e9da', '#3c627a', '#dfb754', 'staff', [
    makeNpc('act_paul', 'Paul', 'elder', '#efe6d8', '#684735', '#d8b058', 'scroll', 'The word of God grew and multiplied in every city.', { x: -7.2, z: 5.0, yaw: 0.65 }),
    makeNpc('act_lydia', 'Lydia', 'female', '#f4eadc', '#6e386a', '#e0b858', 'jar', 'Come with peace and share the glad tidings by the river.', { x: 7.4, z: 4.8, yaw: -0.65 }),
  ]),

  // --- PROPHECY ---
  revelation: makePreset('revelation', 'New Heaven & New Earth', 'Seer of Patmos', 'male', '#faf6ef', '#3a5482', '#f0cb66', 'scroll', [
    makeNpc('rev_john', 'John of Patmos', 'elder', '#faf6ee', '#2e4e80', '#f0cb66', 'scroll', 'Behold, I make all things new—the tabernacle of God is with men.', { x: -7.2, z: 5.2, yaw: 0.65 }),
    makeNpc('rev_angel', 'Radiant Messenger', 'female', '#fdfaf3', '#d4a853', '#f5dc88', 'staff', 'Grace to you and peace from Him who is and who was and who is to come.', { x: 7.4, z: 5.0, yaw: -0.65 }),
  ]),
};

// Minor Prophets & Epistles fallbacks keyed specifically to each book for complete 66-book coverage
const MINOR_PROPHET_IDS = [
  'hosea', 'joel', 'amos', 'obadiah', 'jonah', 'micah',
  'nahum', 'habakkuk', 'zephaniah', 'haggai', 'zechariah', 'malachi',
] as const;

const EPISTLE_IDS = [
  'romans', '1corinthians', '2corinthians', 'galatians', 'ephesians',
  'philippians', 'colossians', '1thessalonians', '2thessalonians',
  '1timothy', '2timothy', 'titus', 'philemon',
  'hebrews', 'james', '1peter', '2peter', '1john', '2john', '3john', 'jude',
] as const;

const PROPHET_QUOTES: Record<string, string> = {
  hosea: 'Return to the Lord, for His steadfast love heals our hearts.',
  joel: 'I will pour out My Spirit, and your sons and daughters shall prophesy.',
  amos: 'Let justice run down like water, and righteousness like a mighty stream.',
  obadiah: 'The kingdom shall be the Lord’s—walk in humility and peace.',
  jonah: 'Salvation is of the Lord; His mercy reaches every distant shore.',
  micah: 'Do justly, love mercy, and walk humbly with your God.',
  nahum: 'The Lord is good, a stronghold in the day of trouble.',
  habakkuk: 'The just shall live by his faith and rejoice in the God of salvation.',
  zephaniah: 'The Lord your God in your midst will rejoice over you with singing.',
  haggai: 'Be strong, all you people, and work—for I am with you, says the Lord.',
  zechariah: 'Not by might nor by power, but by My Spirit, says the Lord.',
  malachi: 'The Sun of Righteousness shall arise with healing in His wings.',
};

const EPISTLE_QUOTES: Record<string, string> = {
  romans: 'Nothing can separate us from the love of God which is in Christ.',
  '1corinthians': 'And now abide faith, hope, love—the greatest of these is love.',
  '2corinthians': 'My grace is sufficient for you, for My strength is made perfect in weakness.',
  galatians: 'The fruit of the Spirit is love, joy, peace, longsuffering, kindness, goodness.',
  ephesians: 'Be strong in the Lord and walk in the light of His grace.',
  philippians: 'Rejoice in the Lord always—His peace will guard your hearts and minds.',
  colossians: 'Let the peace of God rule in your hearts, and be thankful.',
  '1thessalonians': 'Rejoice always, pray without ceasing, in everything give thanks.',
  '2thessalonians': 'The Lord is faithful, who will establish you and guard you.',
  '1timothy': 'Be an example in word, in conduct, in love, in spirit, in faith.',
  '2timothy': 'God has not given us a spirit of fear, but of power, love, and a sound mind.',
  titus: 'Adorn the truth with gentleness, mercy, and good works.',
  philemon: 'Receive one another with forgiveness as beloved brothers and sisters.',
  hebrews: 'Faith is the substance of things hoped for, the evidence of things not seen.',
  james: 'Be doers of the word, and not hearers only; ask God for wisdom.',
  '1peter': 'Cast all your care upon Him, for He cares for you.',
  '2peter': 'Grow in the grace and knowledge of our Lord and Savior.',
  '1john': 'God is love, and he who abides in love abides in God.',
  '2john': 'Walk in truth and love from the beginning.',
  '3john': 'Follow what is good and walk in joyful truth.',
  jude: 'Build yourselves up on your most holy faith, keeping yourselves in the love of God.',
};

function titleCase(slug: string): string {
  return slug
    .replace(/^([1-3])([a-z])/, (_, n: string, c: string) => `${n} ${c.toUpperCase()}`)
    .replace(/^[a-z]/, (c) => c.toUpperCase());
}

for (const id of MINOR_PROPHET_IDS) {
  const pretty = titleCase(id);
  BOOK_CHARACTER_MAP[id] = makePreset(
    id,
    'Minor Prophets',
    `Pilgrim of ${pretty}`,
    'male',
    '#ede3d2',
    id === 'jonah' ? '#2e6378' : '#6c523e',
    '#d4a853',
    'staff',
    [
      makeNpc(
        `${id}_prophet`,
        pretty,
        'elder',
        '#efe6d7',
        id === 'jonah' ? '#2e5d72' : '#584839',
        '#d4a853',
        'scroll',
        PROPHET_QUOTES[id],
        { x: -7.2, z: 5.0, yaw: 0.65 }
      ),
      makeNpc(
        `${id}_witness`,
        'Faithful Witness',
        'female',
        '#f4eadc',
        '#4c6654',
        '#d4a853',
        'jar',
        'Listen closely to the promise of mercy preserved in this chapter.',
        { x: 7.4, z: 4.8, yaw: -0.65 }
      ),
    ]
  );
}

for (const id of EPISTLE_IDS) {
  const pretty = titleCase(id);
  BOOK_CHARACTER_MAP[id] = makePreset(
    id,
    'New Testament Letters',
    `Believer in ${pretty}`,
    id === '2john' ? 'female' : 'male',
    '#f4ece0',
    '#38587a',
    '#dfb754',
    'scroll',
    [
      makeNpc(
        `${id}_messenger`,
        'Letter Bearer',
        'male',
        '#efe6d8',
        '#46647a',
        '#d8b058',
        'scroll',
        EPISTLE_QUOTES[id],
        { x: -7.2, z: 5.0, yaw: 0.65 }
      ),
      makeNpc(
        `${id}_elder`,
        'Fellow Believer',
        'female',
        '#f5ede0',
        '#6a4c62',
        '#d4a853',
        'jar',
        'Grace and peace to you on every step of your journey.',
        { x: 7.4, z: 4.8, yaw: -0.65 }
      ),
    ]
  );
}

const FALLBACK_CONFIG: BookCharacterConfig = BOOK_CHARACTER_MAP.genesis;

/**
 * Returns the themed player avatar and book-specific companion NPC specs
 * for any of the 66 books of the Bible (normalized by book slug).
 */
export function getBookCharacterConfig(bookId: string): BookCharacterConfig {
  const key = (bookId || 'genesis').toLowerCase().replace(/[^a-z0-9]/g, '');
  return BOOK_CHARACTER_MAP[key] ?? FALLBACK_CONFIG;
}

export const MAPPED_BOOK_COUNT = Object.keys(BOOK_CHARACTER_MAP).length;
