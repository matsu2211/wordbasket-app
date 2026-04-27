import React, { useState } from 'react';
import type { Player } from '../types';

interface GameLobbyProps {
  initialPlayers: Player[];
  onStartGame: (players: Player[]) => void;
  onBack: () => void;
}

const GameLobby: React.FC<GameLobbyProps> = ({ initialPlayers, onStartGame, onBack }) => {
  const [players, setPlayers] = useState<Player[]>(initialPlayers);

  const handleNameChange = (playerId: number, newName: string) => {
    setPlayers(currentPlayers =>
      currentPlayers.map(p =>
        p.id === playerId ? { ...p, name: newName } : p
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const playersWithFinalNames = players.map(p => ({
      ...p,
      name: p.name.trim() === '' ? `プレイヤー ${p.id}` : p.name.trim()
    }));
    onStartGame(playersWithFinalNames);
  };

  return (
    <div className="w-full max-w-md bg-white/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-amber-200">
      <h2 className="text-2xl font-bold text-amber-800 text-center mb-6">
        プレイヤー<ruby>名<rt>めい</rt></ruby>を<ruby>入力<rt>にゅうりょく</rt></ruby>
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {players.map(player => (
          <div key={player.id} className="flex flex-col">
            <label htmlFor={`player-${player.id}-name`} className="mb-1 font-semibold text-amber-700">
              プレイヤー {player.id}
            </label>
            <input
              id={`player-${player.id}-name`}
              type="text"
              value={player.name}
              onChange={(e) => handleNameChange(player.id, e.target.value)}
              maxLength={10}
              className="w-full p-3 border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none text-lg"
              placeholder="なまえ"
            />
          </div>
        ))}
        <div className="flex flex-col gap-2 mt-4">
          <button
            type="submit"
            className="w-full px-6 py-3 text-lg font-bold text-white bg-green-500 rounded-lg shadow-lg hover:bg-green-600 transition-transform transform hover:scale-105"
          >
            ゲーム<ruby>開始<rt>かいし</rt></ruby>！
          </button>
          <button
            type="button"
            onClick={onBack}
            className="w-full px-6 py-2 text-md font-bold text-slate-600 bg-slate-200 rounded-lg shadow-md hover:bg-slate-300 transition-colors"
          >
            <ruby>戻<rt>もど</rt></ruby>る
          </button>
        </div>
      </form>
    </div>
  );
};

export default GameLobby;
