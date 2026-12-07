import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';
import { ForestRock, GaspardFox } from '../illustrations/ForestAssets';

interface StonePathRound {
  rocks: { num: number; x: number; y: number }[];
}

const ROUNDS: StonePathRound[] = [
  {
    rocks: [
      { num: 2, x: 380, y: 120 },
      { num: 1, x: 215, y: 150 },
      { num: 3, x: 545, y: 145 },
    ],
  },
  {
    rocks: [
      { num: 3, x: 465, y: 155 },
      { num: 1, x: 185, y: 150 },
      { num: 4, x: 615, y: 125 },
      { num: 2, x: 325, y: 118 },
    ],
  },
  {
    rocks: [
      { num: 2, x: 270, y: 116 },
      { num: 5, x: 645, y: 145 },
      { num: 1, x: 155, y: 152 },
      { num: 4, x: 520, y: 116 },
      { num: 3, x: 395, y: 158 },
    ],
  },
  {
    rocks: [
      { num: 4, x: 525, y: 152 },
      { num: 2, x: 275, y: 155 },
      { num: 1, x: 155, y: 120 },
      { num: 5, x: 645, y: 122 },
      { num: 3, x: 400, y: 116 },
    ],
  },
];

export function CountingStonesGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [nextExpected, setNextExpected] = useState(1);
  const [shakeNum, setShakeNum] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];
  const maxNum = current.rocks.length;
  const solved = nextExpected > maxNum;

  const activeRock =
    nextExpected === 1
      ? null
      : current.rocks.find((r) => r.num === nextExpected - 1) ?? null;

  const foxX = activeRock ? activeRock.x - 45 : 34;
  const foxY = activeRock ? activeRock.y - 102 : 42;

  const handleTapRock = (num: number) => {
    if (solved) return;
    if (num === nextExpected) {
      setNextExpected((n) => n + 1);
    } else {
      setShakeNum(num);
      setTimeout(() => setShakeNum(null), 450);
    }
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setNextExpected(1);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setNextExpected(1);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#236644]">
          Bravo ! Gaspard a sauté sur tous les rochers dans l’ordre de 1 à 5 !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#2F855A] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#276E4A] active:scale-95 transition-transform cursor-pointer"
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
            Chemin {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            {solved
              ? 'Gaspard a traversé tout le chemin !'
              : `Aide Gaspard à sauter dans l’ordre ! Touche le rocher ${nextExpected} !`}
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            Touche les rochers de 1 jusqu’à {maxNum} dans le bon ordre pour faire bondir Gaspard.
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

      {/* Hopping Sequence Path */}
      <div className="w-full rounded-3xl bg-[#A8E1B4]/55 border-2 border-[#74C686] p-4 overflow-hidden space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: maxNum }, (_, idx) => {
            const stepNum = idx + 1;
            const isDone = stepNum < nextExpected;
            const isNow = stepNum === nextExpected;
            return (
              <div
                key={stepNum}
                className={`w-10 h-10 rounded-xl border-2 font-display font-extrabold text-lg flex items-center justify-center tabular-nums transition-colors ${
                  isDone
                    ? 'bg-[#2F855A] border-[#1E5C3D] text-white'
                    : isNow
                      ? 'bg-[#FFFDF9] border-[#D97724] text-[#D97724]'
                      : 'bg-white/70 border-[#CBD5E1] text-[#64748B]'
                }`}
              >
                {stepNum}
              </div>
            );
          })}
        </div>

        <svg viewBox="0 0 760 220" className="w-full h-auto block">
          {/* Gentle forest stream path */}
          <path
            d="M 10 155 Q 200 120 380 155 T 750 140 L 750 220 L 10 220 Z"
            fill="#BAE6FD"
            opacity="0.7"
          />

          {current.rocks.map((rock) => {
            const isVisited = rock.num < nextExpected;
            const isShaking = shakeNum === rock.num;

            return (
              <g key={`${roundIdx}-${rock.num}`} transform={`translate(${rock.x}, ${rock.y})`}>
                <motion.g
                  onClick={() => handleTapRock(rock.num)}
                  className={solved ? 'cursor-default' : 'cursor-pointer'}
                  animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                  whileTap={!solved ? { scale: 0.92 } : undefined}
                >
                  <ForestRock scale={1.08} variant={rock.num % 2 === 0 ? 'round' : 'tall'} />

                  <circle
                    cx="0"
                    cy="-4"
                    r="21"
                    fill={isVisited ? '#2F855A' : '#FFFDF9'}
                    stroke={isVisited ? '#1E5C3D' : '#D97724'}
                    strokeWidth="3"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill={isVisited ? '#FFFFFF' : '#2B2520'}
                    fontSize="22"
                    fontWeight="800"
                    fontFamily="Bricolage Grotesque, sans-serif"
                  >
                    {rock.num}
                  </text>
                </motion.g>
              </g>
            );
          })}

          {/* Gaspard hopping from rock to rock */}
          <motion.g
            initial={{ x: 34, y: 42 }}
            animate={{ x: foxX, y: foxY }}
            transition={{ type: 'spring', stiffness: 190, damping: 16 }}
            pointerEvents="none"
          >
            <g transform="scale(0.8)">
              <GaspardFox mood="happy" facing="right" sitting />
            </g>
          </motion.g>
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
            <span>Bravo ! Gaspard a suivi l’ordre jusqu’à {maxNum} !</span>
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
