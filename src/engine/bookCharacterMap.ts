import { CharacterConfig } from './BibleCharacterBuilder';

export function getBookCharacterConfig(bookNumber: number, isPCMode: boolean): CharacterConfig {
  // Books 1–5: Pentateuch (Genesis - Deuteronomy)
  if (bookNumber <= 5) {
    return { archetype: 'patriarch', tunicColor: '#efe6d5', cloakColor: '#7a5230', isPCMode };
  }
  // Books 6–17: Historical Books (Joshua - Esther)
  if (bookNumber <= 17) {
    if (bookNumber === 8 || bookNumber === 17) {
      return { archetype: 'woman', tunicColor: '#f5ebe0', cloakColor: '#9e2a2b', isPCMode };
    }
    return { archetype: 'king', isPCMode };
  }
  // Books 18–22: Poetry & Wisdom (Job - Song of Solomon)
  if (bookNumber <= 22) {
    return { archetype: 'king', tunicColor: '#2b2d42', cloakColor: '#d4af37', isPCMode };
  }
  // Books 23–39: Major & Minor Prophets (Isaiah - Malachi)
  if (bookNumber <= 39) {
    return { archetype: 'prophet', tunicColor: '#e0d5c1', cloakColor: '#5c4033', isPCMode };
  }
  // Books 40–65: Gospels, Acts & Epistles (Matthew - Jude)
  if (bookNumber <= 65) {
    return { archetype: 'disciple', tunicColor: '#f4f1ea', cloakColor: '#3d5a80', isPCMode };
  }
  // Book 66: Revelation
  return { archetype: 'angel', hasStaff: false, isPCMode };
}

