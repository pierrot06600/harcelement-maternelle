import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';
import { GreenTriceratops } from '../illustrations/MilaHandsAssets';

interface DinoHideRound {
  dinoSlots: number[]; // indices out of 0..4 where triceratops are hiding
}

const ROUNDS: DinoHideRound[] = [
  { dinoSlots: [1, 3] },
  { dinoSlots: [0, 2, 4] },
  { dinoSlots: [2] },
  { dinoSlots: [0, 1, 3, 4] },
  { dinoSlots: [0, 1, 2, 3, 4] },
];

const LEAF_POSITIONS = [100, 240, 380, 520, 660];

export function CountingDinosGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [liftedLeaves, setLiftedLeaves] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [shakeNum, setShakeNum] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];
  const targetCount = current.dinoSlots.length;
  const foundDinosCount = current.dinoSlots.filter((idx) => liftedLeaves.includes(idx)).length;
  const allFound = foundDinosCount === targetCount;

  const handleTapLeaf = (idx: number) => {
    setLiftedLeaves((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const handlePickNumber = (num: number) => {
    if (solved) return;
    if (num === targetCount) {
      setSolved(true);
      setLiftedLeaves([0, 1, 2, 3, 4]);
    } else {
      setShakeNum(num);
      setTimeout(() => setShakeNum(null), 450);
    }
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setLiftedLeaves([]);
      setSolved(false);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setLiftedLeaves([]);
    setSolved(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#236644]">
          Bravo ! Tu as trouvé et compté tous les tricératops cachés jusqu’à 5 !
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
            Cachette {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Soulève les feuilles pour trouver les tricératops cachés !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            Touche les grandes feuilles vertes, compte les dinosaures découverts, puis choisis le chiffre.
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

      {/* Surprise Jungle Leaf Scene */}
      <div className="w-full rounded-3xl bg-[#A5D6A7]/45 border-2 border-[#81C784] p-4 overflow-hidden">
        <svg viewBox="0 0 760 200" className="w-full h-auto block">
          <ellipse cx="380" cy="162" rx="340" ry="22" fill="#81C784" opacity="0.55" />

          {LEAF_POSITIONS.map((cx, i) => {
            const isLifted = liftedLeaves.includes(i);
            const hasDino = current.dinoSlots.includes(i);
            const dinoOrder = current.dinoSlots
              .filter((idx) => liftedLeaves.includes(idx))
              .indexOf(i);

            return (
              <g key={`${roundIdx}-${i}`} transform={`translate(${cx}, 125)`}>
                {/* Revealed surprise underneath the leaf */}
                {isLifted && (
                  <motion.g initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                    {hasDino ? (
                      <g>
                        <g transform="translate(0, -68)">
                          <circle cx="0" cy="0" r="17" fill="#FFFDF9" stroke="#2F855A" strokeWidth="3" />
                          <text
                            x="0"
                            y="6"
                            textAnchor="middle"
                            fill="#236644"
                            fontSize="19"
                            fontWeight="800"
                            fontFamily="Bricolage Grotesque, sans-serif"
                          >
                            {dinoOrder + 1}
                          </text>
                        </g>
                        <GreenTriceratops scale={0.78} />
                      </g>
                    ) : (
                      <g transform="translate(0, 8)">
                        <circle cx="0" cy="0" r="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
                        <circle cx="-12" cy="-6" r="7" fill="#F9A8D4" />
                        <circle cx="12" cy="-6" r="7" fill="#F9A8D4" />
                        <circle cx="0" cy="-14" r="7" fill="#F9A8D4" />
                        <circle cx="0" cy="-2" r="5" fill="#FACC15" />
                      </g>
                    )}
                  </motion.g>
                )}

                {/* Big Tropical Leaf Cover */}
                {!isLifted && (
                  <motion.g
                    onClick={() => handleTapLeaf(i)}
                    className="cursor-pointer"
                    animate={{ rotate: [-2, 2, -2] }}
                    transition={{ repeat: Infinity, duration: 2.2, delay: i * 0.15 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <path
                      d="M 0 -52 C 36 -38, 48 -4, 34 28 C 18 40, -18 40, -34 28 C -48 -4, -36 -38, 0 -52 Z"
                      fill="#2F855A"
                      stroke="#1E5C3D"
                      strokeWidth="3"
                    />
                    <line x1="0" y1="-44" x2="0" y2="30" stroke="#A7F3D0" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 0 -16 L 18 -24 M 0 4 L -20 -6 M 0 14 L 18 6" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="0" cy="-4" r="14" fill="#FFFDF9" opacity="0.92" />
                    <text
                      x="0"
                      y="2"
                      textAnchor="middle"
                      fill="#236644"
                      fontSize="18"
                      fontWeight="800"
                      fontFamily="Bricolage Grotesque, sans-serif"
                    >
                      ?
                    </text>
                  </motion.g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Answer buttons */}
      <div className="space-y-2">
        <div className="text-center text-sm font-semibold text-[#236644]">
          {allFound
            ? 'Tu as trouvé tous les tricératops ! Quel chiffre correspond ?'
            : `Feuilles soulevées : ${liftedLeaves.length} / 5`}
        </div>
        <div className="grid grid-cols-5 gap-3 sm:gap-4">
          {[1, 2, 3, 4, 5].map((num) => {
            const isShaking = shakeNum === num;
            const isCorrectSolved = solved && num === targetCount;

            return (
              <motion.button
                key={num}
                type="button"
                onClick={() => handlePickNumber(num)}
                animate={isShaking ? { x: [-5, 5, -4, 4, 0] } : { x: 0 }}
                whileTap={!solved ? { scale: 0.94 } : undefined}
                className={`min-h-[96px] rounded-2xl p-3 border-2 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer ${
                  isCorrectSolved
                    ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                    : 'bg-white border-[#E6D5B8] hover:border-[#2F855A] text-[#2B2520]'
                }`}
              >
                <span className="font-display font-extrabold text-3xl sm:text-4xl tabular-nums">{num}</span>
                <div className="flex flex-wrap items-center justify-center gap-1 max-w-[44px]">
                  {Array.from({ length: num }, (_, d) => (
                    <span
                      key={d}
                      className="w-2.5 h-2.5 rounded-full bg-[#2F855A]"
                    />
                  ))}
                </div>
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
            <span>
              Bravo ! Il y avait {targetCount} {targetCount === 1 ? 'tricératops caché' : 'tricératops cachés'} !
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
