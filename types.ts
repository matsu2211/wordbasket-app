
export enum CardType {
  HIRAGANA = 'HIRAGANA',
  ANYTHING = 'ANYTHING',
  FOOD = 'FOOD',
  LIVING_THING = 'LIVING_THING',
  HOUSE = 'HOUSE',
  OUTSIDE = 'OUTSIDE',
  OVER_3 = 'OVER_3',
  OVER_4 = 'OVER_4',
  TEMPORARY = 'TEMPORARY'
}

export interface Card {
  id: string;
  letter?: string;
  type: CardType;
  content: string;
  description: string;
}

export interface Player {
  id: number;
  name: string;
  hand: Card[];
}

export type GamePhase = 'setup' | 'lobby' | 'playing' | 'gameOver';

export interface ActivePlay {
  player: Player;
  card: Card;
}