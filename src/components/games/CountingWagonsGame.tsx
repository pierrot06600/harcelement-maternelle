import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';
import { WoodenRedTrain } from '../illustrations/StoryAssets';

const ROUNDS = [2, 4, 1, 5, 3];

const WAGON_COLORS = [
  { fill: '#F5B82E', stroke: '#C58B12', label: 'Jaune' },
  { fill: '#3B82C4', stroke: '#235B8C', label: 'Bleu' },
  { fill: '#2F855A', stroke: '#1D593B', label: 'Vert' },
  { fill: '#E05A47', stroke: '#A82317', label: 'Corail' },
  { fill: '#8B5CF6', stroke: '#6D28D9', label: 'Violet' },
];

export function CountingWagonsGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [attachedWagons, setAttachedWagons] = useState<number[]>([]);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const targetCount = ROUNDS[roundIdx];
  const solved = attachedWagons.length === targetCount;

  const toggleWagon = (wagonId: number) => {
    if (solved) return;
    if (attachedWagons.includes(wagonId)) {
      setAttachedWagons((prev) => prev.filter((id) => id !== wagonId));
      return;
    }
    if (attachedWagons.length >= targetCount) {
      setShakeIdx(wagonId);
      setTimeout(() => setShakeIdx(null), 450);
      return;
    }
    setAttachedWagons((prev) => [...prev, wagonId]);
  };

  const nextRound = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setAttachedWagons([]);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setAttachedWagons([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FFFBEB] border-2 border-[#F5B82E] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#2B2520]">
          Tchou-tchou ! Tous les trains sont prêts !
        </h3>
        <p className="text-base sm:text-lg text-[#5A4D42]">
          Tu sais attacher exactement le bon nombre de wagons jusqu’à 5.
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
            Mission {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Accroche exactement <span className="text-[#D93829] tabular-nums">{targetCount}</span>{' '}
            {targetCount === 1 ? 'wagon' : 'wagons'} au train rouge !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            Touche les wagons au dépôt en bas pour les attacher à la locomotive.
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

      {/* Station Sign + Active Track */}
      <div className="w-full rounded-3xl bg-[#E4F0FA] border-2 border-[#BBD6EE] p-4 overflow-hidden space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 px-2">
          <div className="inline-flex items-center gap-3 bg-white border-2 border-[#93C5FD] rounded-2xl px-4 py-2">
            <span className="font-display font-extrabold text-2xl text-[#D93829] tabular-nums">
              {attachedWagons.length} / {targetCount}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: targetCount }, (_, d) => (
                <span
                  key={d}
                  className={`w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                    d < attachedWagons.length
                      ? 'bg-[#2F855A] border-[#1D593B]'
                      : 'bg-[#F8FAFC] border-[#94A3B8]'
                  }`}
                />
              ))}
            </div>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-[#1E4E8C]">
            {solved ? 'Le train est prêt à partir !' : 'Touche un wagon accroché pour le détacher'}
          </span>
        </div>

        <svg viewBox="0 0 820 175" className="w-full h-auto block">
          <line x1="20" y1="145" x2="800" y2="145" stroke="#C99B63" strokeWidth="10" strokeLinecap="round" />
          <line x1="20" y1="145" x2="800" y2="145" stroke="#E7C697" strokeWidth="4" strokeDasharray="10 10" />

          <motion.g
            animate={solved ? { x: [0, 38, 0] } : { x: 0 }}
            transition={solved ? { repeat: Infinity, duration: 2.2, ease: 'easeInOut' } : undefined}
          >
            {/* Empty target hitch slots so 3-4yo sees how many wagons fit */}
            {Array.from({ length: targetCount }, (_, slotIdx) => {
              const xPos = 605 - (slotIdx + 1) * 102;
              const wagonId = attachedWagons[slotIdx];
              const isFilled = wagonId !== undefined;
              const palette = isFilled ? WAGON_COLORS[wagonId] : null;

              return (
                <g key={`slot-${roundIdx}-${slotIdx}`} transform={`translate(${xPos}, 71)`}>
                  {isFilled && palette ? (
                    <motion.g
                      initial={{ scale: 0.7, y: -18 }}
                      animate={{ scale: 1, y: 0 }}
                      onClick={() => toggleWagon(wagonId)}
                      className="cursor-pointer"
                      whileTap={{ scale: 0.94 }}
                    >
                      <g transform="translate(46, -22)">
                        <circle cx="0" cy="0" r="16" fill="#FFFDF9" stroke={palette.stroke} strokeWidth="3" />
                        <text
                          x="0"
                          y="6"
                          textAnchor="middle"
                          fill="#2B2520"
                          fontSize="18"
                          fontWeight="800"
                          fontFamily="Bricolage Grotesque, sans-serif"
                        >
                          {slotIdx + 1}
                        </text>
                      </g>
                      <rect x="86" y="46" width="16" height="8" rx="3" fill="#4A5568" />
                      <rect x="8" y="46" width="80" height="12" rx="4" fill="#E3B778" stroke="#B68544" strokeWidth="2" />
                      <rect
                        x="12"
                        y="12"
                        width="72"
                        height="36"
                        rx="8"
                        fill={palette.fill}
                        stroke={palette.stroke}
                        strokeWidth="2.5"
                      />
                      <circle cx="28" cy="58" r="10" fill="#3B2F2F" stroke="#E3B778" strokeWidth="2.5" />
                      <circle cx="68" cy="58" r="10" fill="#3B2F2F" stroke="#E3B778" strokeWidth="2.5" />
                    </motion.g>
                  ) : (
                    <g opacity="0.65">
                      <rect
                        x="12"
                        y="14"
                        width="72"
                        height="44"
                        rx="10"
                        fill="#FFFFFF"
                        fillOpacity="0.45"
                        stroke="#64748B"
                        strokeWidth="2.5"
                        strokeDasharray="6 5"
                      />
                      <text
                        x="48"
                        y="42"
                        textAnchor="middle"
                        fill="#475569"
                        fontSize="18"
                        fontWeight="800"
                        fontFamily="Bricolage Grotesque, sans-serif"
                      >
                        {slotIdx + 1}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            <g transform="translate(615, 47)">
              <WoodenRedTrain wheelSpin={solved} />
            </g>
          </motion.g>
        </svg>
      </div>

      {/* Yard of 5 waiting wagons to hitch */}
      <div className="grid grid-cols-5 gap-2.5 sm:gap-4">
        {WAGON_COLORS.map((palette, id) => {
          const isAttached = attachedWagons.includes(id);
          const isShaking = shakeIdx === id;
          return (
            <motion.button
              key={id}
              type="button"
              onClick={() => toggleWagon(id)}
              animate={isShaking ? { x: [-5, 5, -4, 4, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.94 } : undefined}
              className={`min-h-[96px] rounded-2xl p-2 sm:p-3 border-2 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isAttached
                  ? 'bg-[#F0FFF4] border-[#2F855A] opacity-55'
                  : 'bg-white border-[#E6D5B8] hover:border-[#D93829]'
              }`}
            >
              <svg viewBox="0 0 96 70" className="w-16 sm:w-20 h-12 sm:h-14">
                <rect x="8" y="42" width="80" height="10" rx="4" fill="#E3B778" stroke="#B68544" strokeWidth="2" />
                <rect
                  x="12"
                  y="10"
                  width="72"
                  height="34"
                  rx="8"
                  fill={palette.fill}
                  stroke={palette.stroke}
                  strokeWidth="2.5"
                />
                <circle cx="28" cy="54" r="9" fill="#3B2F2F" stroke="#E3B778" strokeWidth="2.5" />
                <circle cx="68" cy="54" r="9" fill="#3B2F2F" stroke="#E3B778" strokeWidth="2.5" />
              </svg>
              <span className="text-xs font-display font-bold text-[#2B2520]">
                {isAttached ? 'Accroché' : palette.label}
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
              Tchou-tchou ! Le train tire bien {targetCount} {targetCount === 1 ? 'wagon' : 'wagons'} !
            </span>
          </div>
          <button
            type="button"
            onClick={nextRound}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] active:scale-95 transition-transform cursor-pointer"
          >
            {roundIdx + 1 < ROUNDS.length ? 'Train suivant' : 'Terminer'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
