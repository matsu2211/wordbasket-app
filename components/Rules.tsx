import React from 'react';

interface RulesProps {
  onClose: () => void;
}

const RuleItem: React.FC<{ icon: React.ReactNode; title: React.ReactNode; children: React.ReactNode; color: string; }> = ({ icon, title, children, color }) => (
    <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl shadow-sm ${color} text-2xl`}>
            {icon}
        </div>
        <div className="flex-1 pt-1">
            <h3 className="font-bold text-lg text-amber-900 mb-1 leading-tight">{title}</h3>
            <div className="text-slate-700 text-sm md:text-base leading-relaxed">{children}</div>
        </div>
    </div>
);


const Rules: React.FC<RulesProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 md:p-8 border border-white/20 relative my-8 text-slate-800">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600 text-2xl"
          aria-label="閉じる"
        >
          ×
        </button>

        <h2 className="text-3xl font-black text-amber-900 mb-8 text-center flex items-center justify-center gap-2">
          <span className="w-8 h-1 bg-amber-400 rounded-full"></span>
          <ruby>遊<rt>あそ</rt></ruby>びかた
          <span className="w-8 h-1 bg-amber-400 rounded-full"></span>
        </h2>
        
        <div className="space-y-8">

          <RuleItem 
            icon={<span>🎴</span>} 
            color="bg-blue-100 text-blue-600"
            title={<>1. カードを<ruby>配<rt>くば</rt></ruby>る</>}
          >
            <ruby>各<rt>かく</rt></ruby>プレイヤーに、<ruby>手札<rt>てふだ</rt></ruby>を5<ruby>枚<rt>まい</rt></ruby>ずつ<ruby>配<rt>くば</rt></ruby>ります。
          </RuleItem>

          <RuleItem 
            icon={<span>🚩</span>} 
            color="bg-emerald-100 text-emerald-600"
            title={<>2. ゲームスタート</>}
          >
            <ruby>山札<rt>やまふだ</rt></ruby>からカードを1<ruby>枚<rt>まい</rt></ruby>めくり、バスケット（<ruby>中央<rt>ちゅうおう</rt></ruby>の<ruby>場<rt>ば</rt></ruby>）に<ruby>置<rt>お</rt></ruby>いて<ruby>開始<rt>かいし</rt></ruby>！
          </RuleItem>

          <RuleItem 
            icon={<span>💡</span>} 
            color="bg-amber-100 text-amber-600"
            title={<>3. <ruby>単語<rt>たんご</rt></ruby>を<ruby>考<rt>かんが</rt></ruby>える</>}
          >
            <div>
              バスケットのカードで<span className="font-bold text-red-600 underline decoration-2 underline-offset-2"><ruby>始<rt>はじ</rt></ruby>まり</span>、<ruby>手札<rt>てふだ</rt></ruby>のカードで<span className="font-bold text-blue-600 underline decoration-2 underline-offset-2"><ruby>終<rt>お</rt></ruby>わる</span><ruby>単語<rt>たんご</rt></ruby>を<ruby>探<rt>さが</rt></ruby>します。
              <div className="mt-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-around gap-1 text-sm">
                <div className="flex flex-col items-center text-center">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Basket</span>
                  <div className="w-10 h-14 bg-white shadow-sm border border-slate-200 rounded-xl flex items-center justify-center font-bold text-slate-700 text-xl">あ</div>
                </div>
                <div className="text-xl text-slate-300 font-light">&rarr;</div>
                <div className="flex flex-col items-center text-center">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Word</span>
                  <div className="px-3 py-1 bg-amber-400 rounded-full font-bold text-amber-950 shadow-sm">あり</div>
                </div>
                <div className="text-xl text-slate-300 font-light">&rarr;</div>
                <div className="flex flex-col items-center text-center">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Hand</span>
                  <div className="w-10 h-14 bg-white shadow-sm border-2 border-amber-400 rounded-xl flex items-center justify-center font-bold text-amber-900 text-xl ring-2 ring-amber-100">り</div>
                </div>
              </div>
            </div>
          </RuleItem>

          <RuleItem 
            icon={<span>⚡</span>} 
            color="bg-purple-100 text-purple-600"
            title={<>4. <ruby>早<rt>はや</rt></ruby>いもの<ruby>勝<rt>か</rt></ruby>ち！</>}
          >
            <ruby>思<rt>おも</rt></ruby>いついたら<ruby>誰<rt>だれ</rt></ruby>でも、<ruby>単語<rt>たんご</rt></ruby>を<ruby>言<rt>い</rt></ruby>いながら<ruby>手札<rt>てふだ</rt></ruby>をバスケットに<ruby>出<rt>だ</rt></ruby>せます。
          </RuleItem>

          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
            <h4 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
              <span className="text-amber-500">★</span> <ruby>特別<rt>とくべつ</rt></ruby>なカード
            </h4>
            <ul className="text-sm space-y-2 text-slate-700">
              <li>• <strong>ワイルドカード</strong>: どんな<ruby>文字<rt>もじ</rt></ruby>で<ruby>終<rt>お</rt></ruby>わってもOK。</li>
              <li>• <strong>テーマカード</strong>: 「たべもの」「いきもの」などの<ruby>言葉<rt>ことば</rt></ruby>を<ruby>言<rt>い</rt></ruby>います。</li>
              <li>• <strong>もじうめカード</strong>: 「3<ruby>文字<rt>もじ</rt></ruby>」や「4<ruby>文字<rt>もじ</rt></ruby>」<ruby>以上<rt>いじょう</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>を<ruby>言<rt>い</rt></ruby>います。</li>
            </ul>
          </div>

          <RuleItem 
            icon={<span>🏆</span>} 
            color="bg-yellow-100 text-yellow-600"
            title={<>5. <ruby>勝敗<rt>しょうはい</rt></ruby>について</>}
          >
            <ruby>一番<rt>いちばん</rt></ruby>はじめに<ruby>手札<rt>てふだ</rt></ruby>がなくなった<ruby>人<rt>ひと</rt></ruby>の<ruby>勝<rt>か</rt></ruby>ちです！
          </RuleItem>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-10 px-6 py-4 text-xl font-black text-white bg-amber-600 rounded-2xl shadow-xl shadow-amber-200 hover:bg-amber-700 transition-all transform hover:-translate-y-1 active:translate-y-0"
        >
          わかった！
        </button>
      </div>
    </div>
  );
};

export default Rules;
