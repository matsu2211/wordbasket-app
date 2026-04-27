
import { CardType } from './types';
import type { Card } from './types';

export const HIRAGANA_CHARS: string[] = [
  'あ', 'い', 'う', 'え', 'お',
  'か', 'き', 'く', 'け', 'こ',
  'さ', 'し', 'す', 'せ', 'そ',
  'た', 'ち', 'つ', 'て', 'と',
  'な', 'に', 'ぬ', 'ね', 'の',
  'は', 'ひ', 'ふ', 'へ', 'ほ',
  'ま', 'み', 'む', 'め', 'も',
  'や', 'ゆ', 'よ',
  'ら', 'り', 'る', 'れ', 'ろ',
  'わ', 'ん'
]; // 46 chars, we will slice to 44 in service

export const SPECIAL_CARD_DEFINITIONS: Omit<Card, 'id'>[] = [
  ...Array(4).fill({ type: CardType.ANYTHING, content: 'なんでも', description: '好きな文字で終わる言葉を言える。言葉の最後の文字が次の文字になる。' }),
  ...Array(3).fill({ type: CardType.FOOD, content: 'たべもの', description: '食べ物の名前を言う。言葉の最後の文字が次の文字になる。' }),
  ...Array(3).fill({ type: CardType.LIVING_THING, content: 'いきもの', description: '生き物の名前を言う。言葉の最後の文字が次の文字になる。' }),
  ...Array(3).fill({ type: CardType.HOUSE, content: 'いえのなか', description: '家の中にある物の名前を言う。言葉の最後の文字が次の文字になる。' }),
  ...Array(3).fill({ type: CardType.OUTSIDE, content: 'そと', description: '外にある物の名前を言う。言葉の最後の文字が次の文字になる。' }),
  ...Array(2).fill({ type: CardType.OVER_3, content: '３文字以上', description: '3文字より長い言葉を言う。言葉の最後の文字が次の文字になる。' }),
  ...Array(2).fill({ type: CardType.OVER_4, content: '４文字以上', description: '4文字より長い言葉を言う。言葉の最後の文字が次の文字になる。' }),
];
