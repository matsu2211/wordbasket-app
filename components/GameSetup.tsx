import React, { useState } from 'react';

interface GameSetupProps {
  onStart: (playerCount: number) => void;
  onShowRules: () => void;
}

const GameSetup: React.FC<GameSetupProps> = ({ onStart, onShowRules }) => {
  const [playerCount, setPlayerCount] = useState<number>(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(playerCount);
  };

  return (
    <div className="w-full max-w-sm bg-white/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-amber-200">
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-6">
        <label htmlFor="player-count" className="text-xl font-semibold text-amber-800">
          プレイ<ruby>人数<rt>にんずう</rt></ruby> (2〜8<ruby>人<rt>にん</rt></ruby>)
        </label>
        <div className="flex items-center gap-4">
            <button type="button" onClick={() => setPlayerCount(p => Math.max(2, p-1))} className="w-10 h-10 text-2xl font-bold text-white bg-amber-500 rounded-full shadow-md hover:bg-amber-600 transition-colors">-</button>
            <span className="text-4xl font-bold text-slate-800 w-16 text-center">{playerCount}</span>
            <button type="button" onClick={() => setPlayerCount(p => Math.min(8, p+1))} className="w-10 h-10 text-2xl font-bold text-white bg-amber-500 rounded-full shadow-md hover:bg-amber-600 transition-colors">+</button>
        </div>
        <button
          type="submit"
          className="w-full px-6 py-3 mt-4 text-lg font-bold text-white bg-green-500 rounded-lg shadow-lg hover:bg-green-600 transition-transform transform hover:scale-105"
        >
          ゲーム<ruby>開始<rt>かいし</rt></ruby>！
        </button>
      </form>
      <button
        onClick={onShowRules}
        className="w-full mt-4 text-center text-amber-700 hover:text-amber-900 hover:underline"
      >
        <ruby>遊<rt>あそ</rt></ruby>びかたを<ruby>見<rt>み</rt></ruby>る
      </button>
    </div>
  );
};

export default GameSetup;