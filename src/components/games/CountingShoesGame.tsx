import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';

interface ShelfRound {
  target: number;
  shelves: number[];
}

const ROUNDS: ShelfRound[] = [
  { target: 3, shelves: [1, 3, 5] },
  { target: 2, shelves: [4, 2, 1] },
  { target: 5, shelves: [5, 3, 2] },
  { target: 1, shelves: [3, 4, 1] },
  { target: 4, shelves: [2, 5, 4] },
];

const SHOE_COLORS = [
  { fill: '#2B6CB0', stroke: '#1E4E8C' },
  { fill: '#F5B82E', stroke: '#C58B12' },
  { fill: '#D93829', stroke: '#A82317' },
  { fill: '#2F855A', stroke: '#1D593B' },
  { fill: '#805AD5', stroke: '#553C9A' },
];

export function CountingShoesGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];

  const handlePickShelf = (shelfIdx: number, count: number) => {
    if (solved) return;
    if (count === current.target) {
      setSolved(true);
    } else {
      setShakeIdx(shelfIdx);
      setTimeout(() => setShakeIdx(null), 450);
    }
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setSolved(false);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setSolved(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FFFBEB] border-2 border-[#F5B82E] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#2B2520]">
          Bravo ! Tu as trouvé toutes les bonnes étagères de chaussures !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#2B6CB0] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#235891] active:scale-95 transition-transform cursor-pointer"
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
            Étagère {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Quelle étagère contient exactement{' '}
            <span className="text-[#2B6CB0] tabular-nums">{current.target}</span>{' '}
            {current.target === 1 ? 'chaussure' : 'chaussures'} ?
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            Observe bien chaque casier de la classe et touche celui qui a le bon nombre !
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

      {/* Big target ticket with dot helpers for pre-readers */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-4 bg-[#EBF4FC] border-2 border-[#90CDF4] rounded-2xl px-6 py-3">
          <span className="font-display font-extrabold text-3xl text-[#1E4E8C] tabular-nums">
            {current.target}
          </span>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: current.target }, (_, d) => (
              <span key={d} className="w-3.5 h-3.5 rounded-full bg-[#2B6CB0]" />
            ))}
          </div>
        </div>
      </div>

      {/* 3 Wooden Cubby Shelves to Compare */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {current.shelves.map((count, shelfIdx) => {
          const isShaking = shakeIdx === shelfIdx;
          const isRight = solved && count === current.target;

          return (
            <motion.button
              key={`${roundIdx}-${shelfIdx}`}
              type="button"
              onClick={() => handlePickShelf(shelfIdx, count)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.96 } : undefined}
              className={`rounded-3xl p-4 border-2 flex flex-col items-center justify-between gap-3 transition-colors cursor-pointer ${
                isRight
                  ? 'bg-[#F0FFF4] border-[#2F855A]'
                  : 'bg-[#F4EAF8]/60 border-[#CBB4D6] hover:border-[#2B6CB0]'
              }`}
            >
              <svg viewBox="0 0 240 160" className="w-full h-36">
                {/* Wooden cubby shelf frame */}
                <rect x="8" y="8" width="224" height="144" rx="14" fill="#F3E4CB" stroke="#B68544" strokeWidth="4" />
                <line x1="16" y1="78" x2="224" y2="78" stroke="#C99B63" strokeWidth="5" />
                <line x1="16" y1="140" x2="224" y2="140" stroke="#C99B63" strokeWidth="5" />

                {Array.from({ length: count }, (_, shoeIdx) => {
                  const palette = SHOE_COLORS[(shoeIdx + shelfIdx) % SHOE_COLORS.length];
                  const isTopRow = shoeIdx < 3;
                  const colIdx = isTopRow ? shoeIdx : shoeIdx - 3;
                  const rowItems = isTopRow ? Math.min(count, 3) : count - 3;
                  const startX = 120 - ((rowItems - 1) * 62) / 2;
                  const sx = startX + colIdx * 62;
                  const sy = isTopRow ? 48 : 110;

                  return (
                    <g key={shoeIdx} transform={`translate(${sx}, ${sy})`}>
                      <path
                        d="M -22 -6 L -3 -6 L 3 6 L 22 9 C 26 11 26 20 20 20 L -22 20 Z"
                        fill={palette.fill}
                        stroke={palette.stroke}
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                      <rect x="-22" y="17" width="44" height="5" rx="2.5" fill="#FFFDF9" />
                    </g>
                  );
                })}
              </svg>

              <span
                className={`font-display font-bold text-base px-4 py-1.5 rounded-xl ${
                  isRight ? 'bg-[#2F855A] text-white' : 'bg-white text-[#2B2520] border border-[#DECBA8]'
                }`}
              >
                {isRight ? `Oui, ${count} !` : 'Choisir cette étagère'}
              </span>
            </motion.button>
          );
        })}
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
              Bravo ! Cette étagère contient bien {current.target}{' '}
              {current.target === 1 ? 'chaussure' : 'chaussures'} !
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
