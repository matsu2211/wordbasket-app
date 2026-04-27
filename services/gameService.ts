import { HIRAGANA_CHARS, SPECIAL_CARD_DEFINITIONS } from '../constants';
import { CardType } from '../types';
import type { Card } from '../types';

export const createDeck = (): Card[] => {
  const hiraganaCards: Card[] = HIRAGANA_CHARS.slice(0, 44).map((char, index) => ({
    id: `h-${index}-${char}`,
    letter: char,
    type: CardType.HIRAGANA,
    content: char,
    description: `「${char}」で終わる言葉を考える。`,
  }));

  const specialCards: Card[] = SPECIAL_CARD_DEFINITIONS.map((def, index) => ({
    ...def,
    id: `s-${index}-${def.type}`,
  }));

  return [...hiraganaCards, ...specialCards];
};

export const shuffleDeck = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};