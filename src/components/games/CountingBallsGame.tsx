import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';

const ROUNDS = [3, 1, 5, 2, 4];

const BALL_COLORS = [
  { fill: '#D93829', stroke: '#A82317', x: 115, y: 86 },
  { fill: '#3B82C4', stroke: '#235B8C', x: 240, y: 132 },
  { fill: '#F5B82E', stroke: '#C58B12', x: 525, y: 132 },
  { fill: '#2F855A', stroke: '#1D593B', x: 645, y: 86 },
  { fill: '#E07A2F', stroke: '#B35B1A', x: 185, y: 54 },
];

export function CountingBallsGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [inBasket, setInBasket] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const targetCount = ROUNDS[roundIdx];
  const solved = inBasket.length === targetCount;

  const handleTapBall = (ballIdx: number) => {
    if (solved) return;
    if (inBasket.includes(ballIdx)) return;
    setInBasket((prev) => [...prev, ballIdx]);
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setInBasket([]);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setInBasket([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FFFBEB] border-2 border-[#F5B82E] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#2B2520]">
          Bravo ! Le panier de la cour est bien rempli !
        </h3>
        <p className="text-base sm:text-lg text-[#5A4D42]">
          Noé et Zoé peuvent jouer avec tous les ballons que tu as comptés jusqu’à 5.
        </p>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#D93829] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#B82D20] active:scale-95 transition-transform cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          Rejouer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-[#6B5A4E]">
            Panier {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Mets exactement <span className="text-[#D93829] tabular-nums">{targetCount}</span>{' '}
            {targetCount === 1 ? 'ballon' : 'ballons'} dans le panier !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            Touche les ballons qui rebondissent dans la cour pour les ranger un par un.
          </p>
        </div>
        <button
          type="button"
          onClick={restart}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#D8C7AE] text-[#2B2520] text-sm font-medium flex items-center gap-2 hover:bg-[#FAF6EE] shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Recommencer
        </button>
      </div>

      {/* Playground with 5 bouncing balls & central target basket */}
      <div className="w-full rounded-3xl bg-[#F3E1C0] border-2 border-[#DECBA8] p-4 overflow-hidden space-y-3">
        <div className="flex items-center justify-center gap-3">
          <div className="inline-flex items-center gap-3 bg-white border-2 border-[#DECBA8] rounded-2xl px-4 py-2">
            <span className="font-display font-extrabold text-2xl text-[#2F855A] tabular-nums">
              {inBasket.length} / {targetCount}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: targetCount }, (_, i) => (
                <span
                  key={i}
                  className={`w-3.5 h-3.5 rounded-full border-2 ${
                    i < inBasket.length
                      ? 'bg-[#D93829] border-[#A82317]'
                      : 'bg-[#FFFDF9] border-[#CBD5E1]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <svg viewBox="0 0 760 225" className="w-full h-auto block">
          <ellipse cx="380" cy="195" rx="345" ry="22" fill="#E4C896" />

          {/* Central Playground Basket */}
          <g transform="translate(380, 152)">
            <ellipse cx="0" cy="40" rx="78" ry="12" fill="#B5986B" opacity="0.35" />

            {/* Balls already inside the basket */}
            {inBasket.map((ballIdx, orderIdx) => {
              const palette = BALL_COLORS[ballIdx];
              const offsetX = (orderIdx - (inBasket.length - 1) / 2) * 24;
              return (
                <g key={`inside-${ballIdx}`} transform={`translate(${offsetX}, -16)`}>
                  <motion.g initial={{ scale: 0, y: -38 }} animate={{ scale: 1, y: 0 }}>
                    <circle cx="0" cy="0" r="20" fill={palette.fill} stroke={palette.stroke} strokeWidth="2.5" />
                    <text
                      x="0"
                      y="6"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="16"
                      fontWeight="800"
                      fontFamily="Bricolage Grotesque, sans-serif"
                    >
                      {orderIdx + 1}
                    </text>
                  </motion.g>
                </g>
              );
            })}

            {/* Basket Front Rim */}
            <path
              d="M -68 -8 L 68 -8 L 54 36 C 52 40 46 42 40 42 L -40 42 C -46 42 -52 40 -54 36 Z"
              fill="#D97724"
              stroke="#9C4221"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <line x1="-58" y1="8" x2="58" y2="8" stroke="#F6AD55" strokeWidth="3" />
            <line x1="-52" y1="24" x2="52" y2="24" stroke="#F6AD55" strokeWidth="3" />
            <rect x="-42" y="1" width="84" height="32" rx="10" fill="#FFFDF9" stroke="#9C4221" strokeWidth="2.5" />
            <text
              x="0"
              y="24"
              textAnchor="middle"
              fill="#2B2520"
              fontSize="20"
              fontWeight="800"
              fontFamily="Bricolage Grotesque, sans-serif"
            >
              {inBasket.length} / {targetCount}
            </text>
          </g>

          {/* Remaining balls outside the basket */}
          {BALL_COLORS.map((palette, i) => {
            if (inBasket.includes(i)) return null;
            return (
              <g key={`ball-${roundIdx}-${i}`} transform={`translate(${palette.x}, ${palette.y})`}>
                <motion.g
                  onClick={() => handleTapBall(i)}
                  className={solved ? 'cursor-default' : 'cursor-pointer'}
                  animate={
                    solved
                      ? { y: 0 }
                      : { y: [0, -10, 0] }
                  }
                  transition={{ repeat: Infinity, duration: 1.8 + i * 0.2, ease: 'easeInOut' }}
                  whileTap={!solved ? { scale: 0.9 } : undefined}
                >
                  <circle cx="0" cy="0" r="34" fill={palette.fill} stroke={palette.stroke} strokeWidth="3" />
                  <path d="M -25 -13 Q 0 5 25 -13" fill="none" stroke="#FFFDF9" strokeWidth="4" opacity="0.85" />
                  <path d="M -25 13 Q 0 -5 25 13" fill="none" stroke="#FFFDF9" strokeWidth="4" opacity="0.85" />
                </motion.g>
              </g>
            );
          })}
        </svg>
      </div>

      {solved && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-2xl p-4"
        >
          <div className="flex items-center gap-3 text-[#236644] font-bold text-lg">
            <Check className="w-6 h-6 shrink-0" />
            <span>
              Bravo ! Tu as rangé {targetCount} {targetCount === 1 ? 'ballon' : 'ballons'} dans le panier !
            </span>
          </div>
          <button
            type="button"
            onClick={next}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] active:scale-95 transition-transform cursor-pointer"
          >
            {roundIdx + 1 < ROUNDS.length ? 'Suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
