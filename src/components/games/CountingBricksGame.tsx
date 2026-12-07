import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Minus, Plus, RotateCcw } from 'lucide-react';
import { WoodenBrick } from '../illustrations/CastleRepairAssets';

interface BrickAdjustRound {
  initial: number;
  target: number;
}

const ROUNDS: BrickAdjustRound[] = [
  { initial: 1, target: 4 },
  { initial: 5, target: 2 },
  { initial: 2, target: 5 },
  { initial: 4, target: 1 },
  { initial: 5, target: 3 },
];

const BRICK_COLORS: ('red' | 'yellow' | 'blue' | 'green' | 'orange')[] = [
  'red',
  'yellow',
  'blue',
  'green',
  'orange',
];

export function CountingBricksGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [brickCount, setBrickCount] = useState(ROUNDS[0].initial);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];
  const solved = brickCount === current.target;
  const needsMore = brickCount < current.target;

  const addBrick = () => {
    if (solved || brickCount >= 5) return;
    setBrickCount((c) => c + 1);
  };

  const removeBrick = () => {
    if (solved || brickCount <= 0) return;
    setBrickCount((c) => c - 1);
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      const nextIdx = roundIdx + 1;
      setRoundIdx(nextIdx);
      setBrickCount(ROUNDS[nextIdx].initial);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setBrickCount(ROUNDS[0].initial);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FEF2F2] border-2 border-[#FECACA] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#7F1D1D]">
          Bravo ! Tu sais ajouter et enlever des briques jusqu’à 5 !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#B91C1C] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#991B1B] active:scale-95 transition-transform cursor-pointer"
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
            Mur {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Ajoute ou enlève des briques pour en avoir exactement{' '}
            <span className="text-[#B91C1C] tabular-nums">{current.target}</span> !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            {solved
              ? 'C’est parfait ! Le mur a le bon nombre de briques.'
              : needsMore
                ? 'Il n’y en a pas assez : ajoute des briques avec le bouton +.'
                : 'Il y en a trop : enlève des briques avec le bouton -.'}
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

      {/* Bricks Wall + Target Counter */}
      <div className="w-full rounded-3xl bg-[#FFFBEB] border-2 border-[#FDE68A] p-4 overflow-hidden space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div className="inline-flex items-center gap-3 bg-white border-2 border-[#FDE68A] rounded-2xl px-5 py-2">
            <span className="text-sm font-semibold text-[#6B5A4E]">Sur le tapis :</span>
            <span className="font-display font-extrabold text-2xl text-[#B91C1C] tabular-nums">
              {brickCount}
            </span>
            <span className="text-sm font-semibold text-[#6B5A4E]">· Objectif :</span>
            <span className="font-display font-extrabold text-2xl text-[#2F855A] tabular-nums">
              {current.target}
            </span>
          </div>
        </div>

        <svg viewBox="0 0 760 155" className="w-full h-auto block">
          <rect x="35" y="106" width="690" height="34" rx="16" fill="#FEEBC8" stroke="#D97706" strokeWidth="2.5" />

          {/* Target silhouette boxes */}
          {Array.from({ length: Math.max(current.target, brickCount) }, (_, i) => {
            const maxSlots = Math.max(current.target, brickCount);
            const spacing = 132;
            const startX = 380 - ((maxSlots - 1) * spacing) / 2;
            const cx = startX + i * spacing;
            const hasBrick = i < brickCount;
            const isTargetSlot = i < current.target;

            return (
              <g key={`slot-${roundIdx}-${i}`} transform={`translate(${cx}, 90)`}>
                {isTargetSlot && (
                  <rect
                    x="-38"
                    y="-26"
                    width="76"
                    height="48"
                    rx="10"
                    fill="#FFFDF9"
                    fillOpacity="0.6"
                    stroke="#2F855A"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                )}

                {hasBrick && (
                  <motion.g
                    initial={{ scale: 0.6, y: -18 }}
                    animate={{ scale: 1, y: 0 }}
                  >
                    <WoodenBrick color={BRICK_COLORS[i % BRICK_COLORS.length]} scale={1.45} />
                    <circle
                      cx="0"
                      cy="-44"
                      r="14"
                      fill="#FFFDF9"
                      stroke={isTargetSlot ? '#2F855A' : '#B91C1C'}
                      strokeWidth="2.5"
                    />
                    <text
                      x="0"
                      y="-38"
                      textAnchor="middle"
                      fill="#2B2520"
                      fontSize="16"
                      fontWeight="800"
                      fontFamily="Bricolage Grotesque, sans-serif"
                    >
                      {i + 1}
                    </text>
                  </motion.g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Big Plus / Minus Buttons */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={removeBrick}
            disabled={solved || brickCount === 0}
            className="min-h-[60px] px-6 py-3 rounded-2xl bg-white border-2 border-[#D8C7AE] text-[#2B2520] font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#FAF6EE] disabled:opacity-40 active:scale-95 transition-transform cursor-pointer"
          >
            <Minus className="w-6 h-6 text-[#B91C1C]" />
            Enlever 1 brique
          </button>

          <button
            type="button"
            onClick={addBrick}
            disabled={solved || brickCount >= 5}
            className="min-h-[60px] px-6 py-3 rounded-2xl bg-[#B91C1C] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#991B1B] disabled:opacity-40 active:scale-95 transition-transform cursor-pointer"
          >
            <Plus className="w-6 h-6" />
            Ajouter 1 brique
          </button>
        </div>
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
              Bravo ! Gaston et Chloé ont bien {current.target}{' '}
              {current.target === 1 ? 'brique' : 'briques'} pour leur château !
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
