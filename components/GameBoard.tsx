
import React, { useState, useEffect } from 'react';
import type { Player, Card } from '../types';
import PlayerHand from './PlayerHand';
import CardComponent from './Card';

interface GameBoardProps {
  players: Player[];
  basketCard: Card;
  onCardClick: (player: Player, card: Card) => void;
  winner: Player | null;
  onRestart: () => void;
  onShowRules: () => void;
}

const GameBoard: React.FC<GameBoardProps> = ({ players, basketCard, onCardClick, winner, onRestart, onShowRules }) => {
  const [time, setTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerMode, setTimerMode] = useState<'countup' | 'countdown'>('countup');
  const [countdownMinutes, setCountdownMinutes] = useState(5);
  const [isTimeUp, setIsTimeUp] = useState(false);

  useEffect(() => {
    let timerInterval: number | undefined;

    if (isTimerRunning && !winner && !isTimeUp) {
      timerInterval = window.setInterval(() => {
        if (timerMode === 'countup') {
          setTime(prevTime => prevTime + 1);
        } else { // countdown
          setTime(prevTime => {
            if (prevTime > 1) {
              return prevTime - 1;
            } else {
              setIsTimeUp(true);
              setIsTimerRunning(false);
              return 0;
            }
          });
        }
      }, 1000);
    }

    return () => {
      if (timerInterval) {
        clearInterval(timerInterval);
      }
    };
  }, [isTimerRunning, winner, timerMode, isTimeUp]);
  
  const handleStartTimer = () => {
    setIsTimeUp(false);
    if (timerMode === 'countdown') {
        setTime(countdownMinutes * 60);
    } else {
        setTime(0);
    }
    setIsTimerRunning(true);
  };

  const handleStopTimer = () => {
    setIsTimerRunning(false);
    setTime(0);
    setIsTimeUp(false);
  };

  const handleRestartClick = () => {
    handleStopTimer();
    onRestart();
  };
  
  const handleCardClick = (player: Player, card: Card) => {
    if (winner || isTimeUp) return; // Prevent clicks after win or time up
    onCardClick(player, card);
  };
  
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  const leftPlayersCount = Math.ceil(players.length / 2);
  const leftPlayers = players.slice(0, leftPlayersCount);
  const rightPlayers = players.slice(leftPlayersCount);

  const renderTimerSetup = () => (
    <div className="flex flex-col items-end gap-2">
      <div className="flex bg-white/70 backdrop-blur-sm rounded-lg shadow-md p-1">
        <button onClick={() => setTimerMode('countup')} className={`px-3 py-1 text-sm font-semibold rounded ${timerMode === 'countup' ? 'bg-amber-500 text-white shadow-sm' : 'text-amber-800 hover:bg-white/50'}`}>カウントアップ</button>
        <button onClick={() => setTimerMode('countdown')} className={`px-3 py-1 text-sm font-semibold rounded ${timerMode === 'countdown' ? 'bg-amber-500 text-white shadow-sm' : 'text-amber-800 hover:bg-white/50'}`}>カウントダウン</button>
      </div>
      {timerMode === 'countdown' && (
        <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-lg shadow-md py-1 px-2">
          <button type="button" onClick={() => setCountdownMinutes(m => Math.max(1, m - 1))} className="w-6 h-6 text-lg font-bold text-white bg-amber-500 rounded-full shadow-sm hover:bg-amber-600 transition-colors">-</button>
          <span className="font-mono text-lg text-slate-800 w-12 text-center">{String(countdownMinutes).padStart(2, '0')}:00</span>
          <button type="button" onClick={() => setCountdownMinutes(m => m + 1)} className="w-6 h-6 text-lg font-bold text-white bg-amber-500 rounded-full shadow-sm hover:bg-amber-600 transition-colors">+</button>
        </div>
      )}
      <button 
        onClick={handleStartTimer} 
        className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-sm rounded-lg shadow-md hover:bg-white transition-colors text-amber-800 font-semibold"
        aria-label="タイマーを開始"
      >
        <span>▶️</span>
        タイマー<ruby>開始<rt>かいし</rt></ruby>
      </button>
    </div>
  );

  const renderRunningTimer = () => (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 px-4 py-2 bg-black/30 rounded-lg text-white font-mono text-xl tracking-wider">
        <span>🕒</span>
        <span>{formatTime(time)}</span>
      </div>
      <button 
        onClick={() => setIsTimerRunning(!isTimerRunning)} 
        className="p-2 bg-white/70 rounded-full shadow-md hover:bg-white transition-colors flex items-center justify-center min-w-[40px] min-h-[40px]" 
        aria-label={isTimerRunning ? "一時停止" : "再開"}
      >
        {isTimerRunning ? (
          <span>⏸️</span>
        ) : (
          <span>▶️</span>
        )}
      </button>
      <button 
        onClick={handleStopTimer} 
        className="p-2 bg-white/70 rounded-full shadow-md hover:bg-white transition-colors flex items-center justify-center min-w-[40px] min-h-[40px]" 
        aria-label="ストップ"
      >
        <span>⏹️</span>
      </button>
    </div>
  );

  return (
    <div className="w-full max-w-7xl">
      <div className="flex justify-between items-start mb-2 px-2">
        {/* Left Side Buttons */}
        <div className="z-10 flex flex-col md:flex-row gap-2">
          {!winner && !isTimeUp && (
            <>
              <button
                onClick={handleRestartClick}
                className="flex items-center gap-2 px-3 py-2 bg-white/70 backdrop-blur-sm rounded-lg shadow-md hover:bg-white transition-colors text-slate-700 font-semibold text-sm"
                aria-label="最初の画面に戻る"
              >
                <span>↩️</span>
                <span className="hidden md:inline"><ruby>最初<rt>さいしょ</rt></ruby>の<ruby>画面<rt>がめん</rt></ruby>に<ruby>戻<rt>もど</rt></ruby>る</span>
              </button>
              <button
                onClick={onShowRules}
                className="flex items-center gap-2 px-3 py-2 bg-white/70 backdrop-blur-sm rounded-lg shadow-md hover:bg-white transition-colors text-amber-700 font-semibold text-sm"
                aria-label="遊びかたを見る"
              >
                <span>💡</span>
                <span className="hidden md:inline"><ruby>遊<rt>あそ</rt></ruby>びかた</span>
              </button>
            </>
          )}
        </div>

        {/* Timer Display */}
        <div className="z-10">
          {(!isTimerRunning && time === 0 && !isTimeUp) ? renderTimerSetup() : renderRunningTimer()}
        </div>
      </div>
      
      <div className="relative w-full h-[80vh] max-h-[1000px] bg-orange-100 rounded-3xl shadow-2xl border-8 border-amber-700 p-4">
        <div className="absolute inset-0 bg-orange-200/50 rounded-2xl"></div>
        
        {/* Left Player Column */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 h-full py-4 flex flex-col justify-around">
          {leftPlayers.map((player) => (
            <PlayerHand 
              key={player.id}
              player={player} 
              onCardClick={(card) => handleCardClick(player, card)} 
              disabled={!!winner || isTimeUp}
              playerCount={players.length}
            />
          ))}
        </div>

        {/* Basket */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
          <p className="text-white font-bold text-sm bg-black/30 px-2 py-1 rounded">バスケット</p>
          {basketCard && <CardComponent card={basketCard} isBasket={true} />}
        </div>
        
        {/* Right Player Column */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 h-full py-4 flex flex-col justify-around">
          {rightPlayers.map((player) => (
            <PlayerHand 
              key={player.id}
              player={player} 
              onCardClick={(card) => handleCardClick(player, card)} 
              disabled={!!winner || isTimeUp}
              playerCount={players.length}
            />
          ))}
        </div>
        
        {/* Winner Overlay */}
        {winner && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-6 z-50 rounded-2xl">
            <span className="text-8xl">🏆</span>
            <h2 className="text-5xl font-black text-white drop-shadow-lg">{winner.name} の<ruby>勝<rt>か</rt></ruby>ち！</h2>
            {time > 0 && (
              <div className="flex items-center gap-3 px-6 py-3 bg-white/20 rounded-lg text-white font-mono text-3xl tracking-wider mt-2">
                <span>🕒</span>
                <span>{formatTime(time)}</span>
              </div>
            )}
            <button
              onClick={handleRestartClick}
              className="px-8 py-4 mt-4 text-xl font-bold text-white bg-blue-500 rounded-lg shadow-lg hover:bg-blue-600 transition-transform transform hover:scale-105"
            >
              もう<ruby>一度<rt>いちど</rt></ruby><ruby>遊<rt>あそ</rt></ruby>ぶ
            </button>
          </div>
        )}

        {/* Time's Up Overlay */}
        {isTimeUp && !winner && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-6 z-50 rounded-2xl">
            <span className="text-8xl">⏰</span>
            <h2 className="text-5xl font-black text-white drop-shadow-lg"><ruby>時間切<rt>じかんぎ</rt></ruby>れ！</h2>
            <div className="bg-white/10 p-4 rounded-lg w-64">
              <h3 className="text-xl text-white font-bold mb-2 text-center">のこり<ruby>枚数<rt>まいすう</rt></ruby></h3>
              <ul className="text-white space-y-1">
                {players
                  .slice() // Create a copy to avoid mutating the original array
                  .sort((a, b) => a.hand.length - b.hand.length)
                  .map(p => (
                    <li key={p.id} className="flex justify-between w-full text-lg">
                      <span>{p.name}:</span>
                      <span className="font-semibold">{p.hand.length} <ruby>枚<rt>まい</rt></ruby></span>
                    </li>
                ))}
              </ul>
            </div>
            <button
              onClick={handleRestartClick}
              className="px-8 py-4 mt-4 text-xl font-bold text-white bg-blue-500 rounded-lg shadow-lg hover:bg-blue-600 transition-transform transform hover:scale-105"
            >
              もう<ruby>一度<rt>いちど</rt></ruby><ruby>遊<rt>あそ</rt></ruby>ぶ
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameBoard;
