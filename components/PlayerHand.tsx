
import React from 'react';
import type { Player, Card } from '../types';
import CardComponent from './Card';

interface PlayerHandProps {
  player: Player;
  onCardClick: (card: Card) => void;
  disabled?: boolean;
  playerCount: number;
}

const PlayerHand: React.FC<PlayerHandProps> = ({ player, onCardClick, disabled = false, playerCount }) => {
  const isCrowded = playerCount >= 6;

  return (
    <div className="flex flex-col items-center gap-2 p-3 bg-black/20 rounded-xl max-w-xs">
      <div className="px-3 py-1 bg-blue-800/70 rounded-md text-white font-bold text-sm shadow-inner text-center">
        {player.name} (のこり {player.hand.length}<ruby>枚<rt>まい</rt></ruby>)
      </div>
      <div className="flex flex-wrap justify-center gap-1">
        {player.hand.map(card => (
          <CardComponent 
            key={card.id} 
            card={card} 
            onClick={() => onCardClick(card)} 
            disabled={disabled}
            small={isCrowded}
          />
        ))}
      </div>
    </div>
  );
};

export default PlayerHand;