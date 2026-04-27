import React from 'react';
import { CardType } from '../types';
import type { Card } from '../types';

interface CardProps {
  card: Card;
  onClick?: () => void;
  isBasket?: boolean;
  disabled?: boolean;
  small?: boolean;
}

const CardComponent: React.FC<CardProps> = ({ card, onClick, isBasket = false, disabled = false, small = false }) => {
  const getCardStyles = () => {
    switch (card.type) {
      case CardType.HIRAGANA:
      case CardType.TEMPORARY:
        return 'bg-white text-slate-800 border-slate-300';
      case CardType.ANYTHING:
        return 'bg-gradient-to-br from-pink-400 to-purple-500 text-white border-purple-600';
      case CardType.FOOD:
        return 'bg-yellow-300 text-yellow-800 border-yellow-500';
      case CardType.LIVING_THING:
        return 'bg-green-300 text-green-800 border-green-500';
      case CardType.HOUSE:
        return 'bg-orange-300 text-orange-800 border-orange-500';
      case CardType.OUTSIDE:
        return 'bg-sky-300 text-sky-800 border-sky-500';
      case CardType.OVER_3:
      case CardType.OVER_4:
        return 'bg-red-400 text-white border-red-600';
      default:
        return 'bg-gray-200 text-gray-800 border-gray-400';
    }
  };

  const baseClasses = 'border-2 shadow-md flex items-center justify-center transition-all duration-200';
  
  let sizeClass = '';
  let fontClass = '';

  if (isBasket) {
    sizeClass = 'w-14 h-20 md:w-16 md:h-24 text-3xl md:text-4xl rounded-lg';
    fontClass = card.type === CardType.HIRAGANA || card.type === CardType.TEMPORARY ? '' : 'text-xs md:text-sm font-bold p-1 text-center leading-tight';
  } else { // Hand card
    if (small) { // Crowded game with 6+ players
      sizeClass = 'w-8 h-12 md:w-10 md:h-14 rounded text-sm md:text-base';
      fontClass = card.type === CardType.HIRAGANA || card.type === CardType.TEMPORARY ? '' : 'text-[8px] md:text-[10px] font-bold p-0.5 text-center leading-tight';
    } else { // Normal game
      sizeClass = 'w-10 h-14 md:w-12 md:h-16 rounded-md text-base md:text-lg';
      fontClass = card.type === CardType.HIRAGANA || card.type === CardType.TEMPORARY ? '' : 'text-[10px] md:text-xs font-bold p-1 text-center leading-tight';
    }
  }

  const interactionClasses = onClick && !isBasket 
    ? (disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:scale-110 hover:z-10') 
    : '';

  return (
    <div className={`${baseClasses} ${sizeClass} ${getCardStyles()} ${interactionClasses}`} onClick={!disabled ? onClick : undefined}>
      <span className={fontClass}>{card.content}</span>
    </div>
  );
};

export default CardComponent;