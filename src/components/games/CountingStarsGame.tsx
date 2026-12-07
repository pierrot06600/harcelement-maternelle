import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';
import { GoldenStar } from '../illustrations/TalkingStickAssets';

interface StarMatchRound {
  leftNumbers: number[];
  rightStarGroups: number[];
}

const ROUNDS: StarMatchRound[] = [
  { leftNumbers: [1, 3, 5], rightStarGroups: [3, 5, 1] },
  { leftNumbers: [2, 4, 1], rightStarGroups: [4, 1, 2] },
  { leftNumbers: [5, 2, 3], rightStarGroups: [2, 3, 5] },
];

export function CountingStarsGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedNum, setSelectedNum] = useState<number | null>(null);
  const [matchedNums, setMatchedNums] = useState<number[]>([]);
  const [shakeGroup, setShakeGroup] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];
  const solved = matchedNums.length === current.leftNumbers.length;

  const handleSelectNum = (num: number) => {
    if (solved || matchedNums.includes(num)) return;
    setSelectedNum(num);
  };

  const handleSelectStarGroup = (starCount: number) => {
    if (solved || matchedNums.includes(starCount)) return;
    if (selectedNum === null) {
      setShakeGroup(starCount);
      setTimeout(() => setShakeGroup(null), 450);
      return;
    }
    if (selectedNum === starCount) {
      setMatchedNums((prev) => [...prev, starCount]);
      setSelectedNum(null);
    } else {
      setShakeGroup(starCount);
      setTimeout(() => setShakeGroup(null), 450);
    }
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setSelectedNum(null);
      setMatchedNums([]);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setSelectedNum(null);
    setMatchedNums([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#F5F3FF] border-2 border-[#DDD6FE] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#4C1D95]">
          Bravo ! Tu sais relier chaque chiffre à ses étoiles dorées !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#5B21B6] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#4C1D95] active:scale-95 transition-transform cursor-pointer"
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
            Paires {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Relie chaque chiffre à son groupe d’étoiles dorées !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            1. Touche un chiffre à gauche · 2. Touche le bon coussin d’étoiles à droite.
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

      {/* 2-Column Matching Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-[#EDE9FE]/55 border-2 border-[#C4B5FD] rounded-3xl p-5">
        {/* Left column: Numbers */}
        <div className="space-y-3">
          {current.leftNumbers.map((num) => {
            const isMatched = matchedNums.includes(num);
            const isSelected = selectedNum === num;
            return (
              <motion.button
                key={`num-${roundIdx}-${num}`}
                type="button"
                onClick={() => handleSelectNum(num)}
                whileTap={!isMatched ? { scale: 0.96 } : undefined}
                className={`w-full min-h-[86px] rounded-2xl px-6 py-3 border-2 flex items-center justify-between gap-4 transition-all cursor-pointer ${
                  isMatched
                    ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                    : isSelected
                      ? 'bg-[#5B21B6] border-[#4C1D95] text-white shadow-sm'
                      : 'bg-white border-[#DDD6FE] hover:border-[#5B21B6] text-[#2B2520]'
                }`}
              >
                <span className="font-display font-extrabold text-4xl tabular-nums">{num}</span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {Array.from({ length: num }, (_, d) => (
                    <span
                      key={d}
                      className={`w-3.5 h-3.5 rounded-full ${
                        isMatched
                          ? 'bg-[#2F855A]'
                          : isSelected
                            ? 'bg-[#FACC15]'
                            : 'bg-[#5B21B6]'
                      }`}
                    />
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Right column: Star Groups */}
        <div className="space-y-3">
          {current.rightStarGroups.map((starCount) => {
            const isMatched = matchedNums.includes(starCount);
            const isShaking = shakeGroup === starCount;

            return (
              <motion.button
                key={`stars-${roundIdx}-${starCount}`}
                type="button"
                onClick={() => handleSelectStarGroup(starCount)}
                animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                whileTap={!isMatched ? { scale: 0.96 } : undefined}
                className={`w-full min-h-[86px] rounded-2xl px-4 py-2 border-2 flex items-center justify-center transition-all cursor-pointer ${
                  isMatched
                    ? 'bg-[#F0FFF4] border-[#2F855A]'
                    : 'bg-white border-[#DDD6FE] hover:border-[#5B21B6]'
                }`}
              >
                <svg viewBox="0 0 280 64" className="w-full max-w-[260px] h-14">
                  {Array.from({ length: starCount }, (_, i) => {
                    const spacing = 48;
                    const startX = 140 - ((starCount - 1) * spacing) / 2;
                    return (
                      <g key={i} transform={`translate(${startX + i * spacing}, 32)`}>
                        <GoldenStar scale={1.1} />
                      </g>
                    );
                  })}
                </svg>
              </motion.button>
            );
          })}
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
            <span>Bravo ! Toutes les paires d’étoiles dorées sont reliées !</span>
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
