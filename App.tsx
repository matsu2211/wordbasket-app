import React, { useState, useCallback, ReactNode } from 'react';
import { GamePhase, Player, Card, CardType } from './types';
import type { ActivePlay } from './types';
import GameSetup from './components/GameSetup';
import GameLobby from './components/GameLobby';
import GameBoard from './components/GameBoard';
import WordInputModal from './components/WordInputModal';
import Rules from './components/Rules';
import { createDeck, shuffleDeck } from './services/gameService';

const App: React.FC = () => {
  const [gamePhase, setGamePhase] = useState<GamePhase>('setup');
  const [players, setPlayers] = useState<Player[]>([]);
  const [deck, setDeck] = useState<Card[]>([]);
  const [basket, setBasket] = useState<Card[]>([]);
  const [winner, setWinner] = useState<Player | null>(null);
  const [activePlay, setActivePlay] = useState<ActivePlay | null>(null);
  const [error, setError] = useState<ReactNode>('');
  const [showFurigana, setShowFurigana] = useState<boolean>(true);
  const [showRules, setShowRules] = useState<boolean>(false);

  const handleEnterLobby = useCallback((playerCount: number) => {
    if (playerCount < 2 || playerCount > 8) return;

    const initialPlayers: Player[] = Array.from({ length: playerCount }, (_, i) => ({
      id: i + 1,
      name: `プレイヤー ${i + 1}`,
      hand: [],
    }));

    setPlayers(initialPlayers);
    setGamePhase('lobby');
  }, []);

  const handleStartGame = useCallback((finalPlayers: Player[]) => {
    const fullDeck = createDeck();
    
    // Find a hiragana card for the basket first. This is guaranteed to exist.
    const firstCardIndex = fullDeck.findIndex(c => c.type === CardType.HIRAGANA);
    const firstCard = fullDeck.splice(firstCardIndex, 1)[0];

    const deckForDealing = shuffleDeck(fullDeck);
    const playersWithHands = finalPlayers.map(p => ({ ...p, hand: [] }));


    // Deal 5 cards to each player
    for (let i = 0; i < 5; i++) {
      for (const player of playersWithHands) {
        const card = deckForDealing.pop();
        if (card) player.hand.push(card);
      }
    }

    setPlayers(playersWithHands);
    setDeck(deckForDealing);
    setBasket([firstCard]);
    setWinner(null);
    setActivePlay(null);
    setError('');
    setGamePhase('playing');
  }, []);

  const handleBackToSetup = useCallback(() => {
    setGamePhase('setup');
    setPlayers([]);
  }, []);


  const handleRestart = () => {
    setGamePhase('setup');
    setPlayers([]);
    setDeck([]);
    setBasket([]);
    setWinner(null);
    setActivePlay(null);
    setError('');
  }

  const handleCardPlayInitiated = (player: Player, card: Card) => {
    setActivePlay({ player, card });
  };

  const handleWordSubmit = (word: string) => {
    if (!activePlay) return;

    const { player, card } = activePlay;
    const startCard = basket[basket.length - 1];
    
    // Validation
    const trimmedWord = word.trim();
    if (trimmedWord.length === 0) {
      setError(<>
        <ruby>単語<rt>たんご</rt></ruby>を<ruby>入力<rt>にゅうりょく</rt></ruby>してください。
      </>);
      return;
    }
    if (startCard.letter && !trimmedWord.startsWith(startCard.letter)) {
      setError(<>「{startCard.letter}」で<ruby>始<rt>はじ</rt></ruby>まる<ruby>単語<rt>たんご</rt></ruby>ではありません。</>);
      return;
    }
    
    let nextBasketCard: Card;

    if (card.type === CardType.HIRAGANA) {
      if (!card.letter || !trimmedWord.endsWith(card.letter)) {
        setError(<>「{card.letter}」で<ruby>終<rt>お</rt></ruby>わる<ruby>単語<rt>たんご</rt></ruby>ではありません。</>);
        return;
      }
      nextBasketCard = card;
    } else {
      const lastChar = trimmedWord.slice(-1);
      if (lastChar === 'ん') {
          setError(<>「ん」で<ruby>終<rt>お</rt></ruby>わる<ruby>言葉<rt>ことば</rt></ruby>は<ruby>使<rt>つか</rt></ruby>えません。(このゲームの<ruby>特別<rt>とくべつ</rt></ruby>ルール)</>);
          return;
      }

      if (card.type === CardType.OVER_3 && trimmedWord.length < 3) {
          setError(<>
            <ruby>単語<rt>たんご</rt></ruby>は3<ruby>文字<rt>もじ</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>でなければなりません。
          </>);
          return;
      }
       if (card.type === CardType.OVER_4 && trimmedWord.length < 4) {
          setError(<>
            <ruby>単語<rt>たんご</rt></ruby>は4<ruby>文字<rt>もじ</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>でなければなりません。
          </>);
          return;
      }

      nextBasketCard = {
        id: `temp-${Date.now()}`,
        letter: lastChar,
        type: CardType.TEMPORARY,
        content: lastChar,
        description: `前の言葉の最後の文字: 「${lastChar}」`,
      };
    }
    
    // Update player hand
    setPlayers(prevPlayers => prevPlayers.map(p => {
        if (p.id === player.id) {
            return {
                ...p,
                hand: p.hand.filter(c => c.id !== card.id)
            };
        }
        return p;
    }));

    setBasket(prevBasket => [...prevBasket, nextBasketCard]);

    // Check for winner
    const currentPlayer = players.find(p => p.id === player.id);
    if (currentPlayer && currentPlayer.hand.length === 1) { // 1 because state update is pending
        setWinner(currentPlayer);
        setGamePhase('gameOver');
    }
    
    setActivePlay(null);
    setError('');
  };

  const renderContent = () => {
    switch (gamePhase) {
      case 'setup':
        return <GameSetup onStart={handleEnterLobby} onShowRules={() => setShowRules(true)} />;
      case 'lobby':
        return <GameLobby initialPlayers={players} onStartGame={handleStartGame} onBack={handleBackToSetup} />;
      case 'playing':
      case 'gameOver':
        return (
          <GameBoard
            players={players}
            basketCard={basket[basket.length - 1]}
            onCardClick={handleCardPlayInitiated}
            winner={winner}
            onRestart={handleRestart}
            onShowRules={() => setShowRules(true)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 transition-all ${showFurigana ? '' : 'no-furigana'}`}>
      <div className="fixed top-4 right-4 z-50">
        <button 
          onClick={() => setShowFurigana(!showFurigana)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold shadow-md transition-all ${
            showFurigana 
              ? 'bg-amber-600 text-white hover:bg-amber-700' 
              : 'bg-white text-amber-600 hover:bg-amber-50 border border-amber-200'
          }`}
        >
          <span><ruby>振<rt>ふ</rt></ruby>り<ruby>仮名<rt>がな</rt></ruby></span>
          <span className="w-8 text-center">{showFurigana ? 'ON' : 'OFF'}</span>
        </button>
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-amber-700 mb-8 mt-16 md:mt-0">ワードバスケット</h1>
      {renderContent()}
      {activePlay && (
        <WordInputModal
          startLetter={basket[basket.length - 1]?.letter || ''}
          playedCard={activePlay.card}
          onSubmit={handleWordSubmit}
          onClose={() => {
            setActivePlay(null);
            setError('');
          }}
          error={error}
        />
      )}
      {showRules && <Rules onClose={() => setShowRules(false)} />}
    </div>
  );
};

export default App;