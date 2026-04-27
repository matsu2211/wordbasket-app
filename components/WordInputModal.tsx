import React, { useState, useEffect, useRef, ReactNode } from 'react';
import { Card, CardType } from '../types';
import CardComponent from './Card';

interface WordInputModalProps {
  startLetter: string;
  playedCard: Card;
  onSubmit: (word: string) => void;
  onClose: () => void;
  error: ReactNode;
}

const getCardDescription = (card: Card): React.ReactNode => {
    switch (card.type) {
      case CardType.ANYTHING:
        return <><ruby>好<rt>す</rt></ruby>きな<ruby>文字<rt>もじ</rt></ruby>で<ruby>終<rt>お</rt></ruby>わる<ruby>言葉<rt>ことば</rt></ruby>を<ruby>言<rt>い</rt></ruby>える。<ruby>言葉<rt>ことば</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>が<ruby>次<rt>つぎ</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>になる。</>;
      case CardType.FOOD:
        return <><ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>を<ruby>言<rt>い</rt></ruby>う。<ruby>言葉<rt>ことば</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>が<ruby>次<rt>つぎ</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>になる。</>;
      case CardType.LIVING_THING:
        return <><ruby>生<rt>い</rt></ruby>き<ruby>物<rt>もの</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>を<ruby>言<rt>い</rt></ruby>う。<ruby>言葉<rt>ことば</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>が<ruby>次<rt>つぎ</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>になる。</>;
      case CardType.HOUSE:
        return <><ruby>家<rt>いえ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>にある<ruby>物<rt>もの</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>を<ruby>言<rt>い</rt></ruby>う。<ruby>言葉<rt>ことば</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>が<ruby>次<rt>つぎ</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>になる。</>;
      case CardType.OUTSIDE:
        return <><ruby>外<rt>そと</rt></ruby>にある<ruby>物<rt>もの</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>を<ruby>言<rt>い</rt></ruby>う。<ruby>言葉<rt>ことば</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>が<ruby>次<rt>つぎ</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>になる。</>;
      case CardType.OVER_3:
        return <>3<ruby>文字<rt>もじ</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>を<ruby>言<rt>い</rt></ruby>う。<ruby>言葉<rt>ことば</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>が<ruby>次<rt>つぎ</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>になる。</>;
      case CardType.OVER_4:
        return <>4<ruby>文字<rt>もじ</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>を<ruby>言<rt>い</rt></ruby>う。<ruby>言葉<rt>ことば</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>が<ruby>次<rt>つぎ</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>になる。</>;
      case CardType.TEMPORARY:
          const lastChar = card.content;
          return <><ruby>前<rt>まえ</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>の<ruby>文字<rt>もじ</rt></ruby>: 「{lastChar}」</>;
      default:
        return <>「{card.letter}」で<ruby>終<rt>お</rt></ruby>わる<ruby>言葉<rt>ことば</rt></ruby>を<ruby>考<rt>かんが</rt></ruby>える。</>;
    }
  };

const WordInputModal: React.FC<WordInputModalProps> = ({ startLetter, playedCard, onSubmit, onClose, error }) => {
  const [word, setWord] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(word);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-md bg-amber-50 rounded-2xl shadow-2xl p-6 border-4 border-amber-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-amber-800"><ruby>単語<rt>たんご</rt></ruby>を<ruby>入力<rt>にゅうりょく</rt></ruby></h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600 text-2xl leading-none">
            ×
          </button>
        </div>

        <div className="flex justify-center items-center gap-4 my-6">
          <div className="flex flex-col items-center gap-1">
            <p className="text-sm font-semibold text-slate-500">はじめの<ruby>文字<rt>もじ</rt></ruby></p>
            <div className="w-14 h-20 md:w-16 md:h-24 rounded-lg border-2 shadow-md flex items-center justify-center bg-slate-200 text-slate-700 text-3xl md:text-4xl">
                {startLetter}
            </div>
          </div>
          <div className="text-3xl text-slate-400 font-light">&rarr;</div>
          <div className="flex flex-col items-center gap-1">
            <p className="text-sm font-semibold text-slate-500"><ruby>出<rt>だ</rt></ruby>すカード</p>
            <CardComponent card={playedCard} isBasket={true} />
          </div>
        </div>

        <div className="p-3 bg-yellow-100 border-l-4 border-yellow-400 text-yellow-800 mb-4 rounded-r-lg flex gap-3">
          <span className="text-xl">💡</span>
          <p className="text-sm font-medium">{getCardDescription(playedCard)}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            value={word}
            onChange={(e) => setWord(e.target.value)}
            placeholder={`ここに単語をひらがなで入力`}
            className="w-full p-4 text-xl border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none"
          />
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          <div className="flex gap-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="w-full px-6 py-3 text-lg font-bold text-slate-700 bg-slate-200 rounded-lg shadow-md hover:bg-slate-300 transition-colors"
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="w-full px-6 py-3 text-lg font-bold text-white bg-green-500 rounded-lg shadow-lg hover:bg-green-600 transition-transform transform hover:scale-105"
            >
              <ruby>決定<rt>けってい</rt></ruby>！
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WordInputModal;