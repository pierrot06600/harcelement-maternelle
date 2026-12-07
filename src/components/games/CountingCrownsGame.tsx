import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';
import { GoldenTreasureChest, PaperCrown } from '../illustrations/HedgehogAssets';

interface ChestRound {
  initialInside: number;
  targetTotal: number;
}

const ROUNDS: ChestRound[] = [
  { initialInside: 1, targetTotal: 3 },
  { initialInside: 2, targetTotal: 4 },
  { initialInside: 1, targetTotal: 5 },
  { initialInside: 3, targetTotal: 5 },
  { initialInside: 2, targetTotal: 5 },
];

const OUTSIDE_COORDS = [
  { x: 110, y: 120 },
  { x: 215, y: 175 },
  { x: 545, y: 175 },
  { x: 650, y: 120 },
];

export function CountingCrownsGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [addedOutsideIds, setAddedOutsideIds] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];
  const currentTotal = current.initialInside + addedOutsideIds.length;
  const solved = currentTotal === current.targetTotal;

  const handleAddCrown = (crownIdx: number) => {
    if (solved || addedOutsideIds.includes(crownIdx)) return;
    setAddedOutsideIds((prev) => [...prev, crownIdx]);
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setAddedOutsideIds([]);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setAddedOutsideIds([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FFFBEB] border-2 border-[#FDE08D] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#78350F]">
          Bravo ! Le grand coffre doré a toutes ses couronnes !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#B45309] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#92400E] active:scale-95 transition-transform cursor-pointer"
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
            Trésor {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Il y a déjà <span className="text-[#B45309] tabular-nums">{current.initialInside}</span>{' '}
            {current.initialInside === 1 ? 'couronne' : 'couronnes'} dans le coffre. Complète jusqu’à{' '}
            <span className="text-[#2F855A] tabular-nums">{current.targetTotal}</span> !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            Touche les couronnes autour du coffre pour les ranger dedans jusqu’à obtenir {current.targetTotal}.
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

      {/* Chest & Crowns Stage */}
      <div className="w-full rounded-3xl bg-[#FEF9C3]/65 border-2 border-[#FDE08D] p-4 overflow-hidden space-y-3">
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-3 bg-white border-2 border-[#FDE08D] rounded-2xl px-5 py-2">
            <span className="font-display font-extrabold text-2xl text-[#B45309] tabular-nums">
              {currentTotal} / {current.targetTotal}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: current.targetTotal }, (_, d) => (
                <span
                  key={d}
                  className={`w-3.5 h-3.5 rounded-full border-2 ${
                    d < currentTotal
                      ? 'bg-[#FACC15] border-[#B45309]'
                      : 'bg-[#FFFDF9] border-[#CBD5E1]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <svg viewBox="0 0 760 235" className="w-full h-auto block">
          <ellipse cx="380" cy="195" rx="340" ry="22" fill="#FDE047" opacity="0.4" />

          {/* Open Treasure Chest at Center */}
          <g transform="translate(380, 140)">
            <GoldenTreasureChest isOpen />
          </g>

          {/* Crowns visibly displayed above/inside the open chest */}
          {Array.from({ length: currentTotal }, (_, i) => {
            const offset = (i - (currentTotal - 1) / 2) * 34;
            return (
              <g key={`inside-${roundIdx}-${i}`} transform={`translate(${380 + offset}, 72)`}>
                <motion.g initial={{ scale: 0, y: -16 }} animate={{ scale: 1, y: 0 }}>
                  <PaperCrown scale={0.72} />
                  <circle cx="0" cy="-26" r="13" fill="#FFFDF9" stroke="#B45309" strokeWidth="2.5" />
                  <text
                    x="0"
                    y="-21"
                    textAnchor="middle"
                    fill="#78350F"
                    fontSize="15"
                    fontWeight="800"
                    fontFamily="Bricolage Grotesque, sans-serif"
                  >
                    {i + 1}
                  </text>
                </motion.g>
              </g>
            );
          })}

          {/* Extra crowns outside waiting to be added */}
          {OUTSIDE_COORDS.map((pos, idx) => {
            if (addedOutsideIds.includes(idx)) return null;
            return (
              <g key={`outside-${roundIdx}-${idx}`} transform={`translate(${pos.x}, ${pos.y})`}>
                <motion.g
                  onClick={() => handleAddCrown(idx)}
                  className={solved ? 'cursor-default' : 'cursor-pointer'}
                  animate={solved ? { y: 0 } : { y: [0, -7, 0] }}
                  transition={{ repeat: Infinity, duration: 2 + idx * 0.2, ease: 'easeInOut' }}
                  whileTap={!solved ? { scale: 0.9 } : undefined}
                >
                  <PaperCrown scale={1.1} />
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
              Bravo ! Il y a maintenant {current.targetTotal} couronnes dorées dans le coffre !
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
