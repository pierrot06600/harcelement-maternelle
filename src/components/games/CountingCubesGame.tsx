import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Minus, Plus, RotateCcw } from 'lucide-react';

const ROUNDS = [3, 5, 2, 4, 1];

const CUBE_COLORS = [
  { fill: '#D93829', stroke: '#A82317' },
  { fill: '#2B6CB0', stroke: '#1E4E8C' },
  { fill: '#F5B82E', stroke: '#C58B12' },
  { fill: '#2F855A', stroke: '#1D593B' },
  { fill: '#7C3AED', stroke: '#5B21B6' },
];

export function CountingCubesGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [height, setHeight] = useState(0);
  const [finished, setFinished] = useState(false);

  const targetHeight = ROUNDS[roundIdx];
  const solved = height === targetHeight;

  const addCube = () => {
    if (solved || height >= targetHeight) return;
    setHeight((h) => h + 1);
  };

  const removeCube = () => {
    if (solved || height <= 0) return;
    setHeight((h) => h - 1);
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setHeight(0);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setHeight(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FFFBEB] border-2 border-[#F5B82E] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#2B2520]">
          Super ! Toutes les tours en mousse de Lou tiennent bien droit !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#7C3AED] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#6D28D9] active:scale-95 transition-transform cursor-pointer"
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
            Tour {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Empile exactement <span className="text-[#7C3AED] tabular-nums">{targetHeight}</span>{' '}
            {targetHeight === 1 ? 'cube' : 'cubes'} en mousse pour bâtir la tour !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            Touche le bouton violet ou un cube à côté pour le poser tout en haut.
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

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-[#EFE0C6] border-2 border-[#DECBA8] rounded-3xl p-5">
        <div className="md:col-span-7 flex justify-center">
          <svg viewBox="0 0 380 280" className="w-full max-w-sm h-64">
            <ellipse cx="190" cy="252" rx="140" ry="14" fill="#D5BA8D" />

            {/* Ghost dashed tower outline showing target height */}
            {Array.from({ length: targetHeight }, (_, level) => {
              const yPos = 204 - level * 44;
              const isFilled = level < height;
              const palette = CUBE_COLORS[level % CUBE_COLORS.length];

              return (
                <g key={`${roundIdx}-${level}`} transform={`translate(190, ${yPos})`}>
                  {isFilled ? (
                    <motion.g initial={{ y: -26, scale: 0.8 }} animate={{ y: 0, scale: 1 }}>
                      <rect
                        x="-36"
                        y="0"
                        width="72"
                        height="42"
                        rx="8"
                        fill={palette.fill}
                        stroke={palette.stroke}
                        strokeWidth="2.8"
                      />
                      <rect x="-26" y="6" width="52" height="8" rx="3" fill="#FFFFFF" opacity="0.3" />
                      <text
                        x="0"
                        y="29"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="20"
                        fontWeight="800"
                        fontFamily="Bricolage Grotesque, sans-serif"
                      >
                        {level + 1}
                      </text>
                    </motion.g>
                  ) : (
                    <g>
                      <rect
                        x="-36"
                        y="0"
                        width="72"
                        height="42"
                        rx="8"
                        fill="#FFFDF9"
                        fillOpacity="0.45"
                        stroke="#7C3AED"
                        strokeWidth="2.5"
                        strokeDasharray="6 4"
                      />
                      <text
                        x="0"
                        y="27"
                        textAnchor="middle"
                        fill="#7C3AED"
                        fontSize="16"
                        fontWeight="800"
                        fontFamily="Bricolage Grotesque, sans-serif"
                      >
                        {level + 1}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="md:col-span-5 flex flex-col items-center gap-4">
          <div className="bg-white border-2 border-[#DECBA8] rounded-2xl px-6 py-3 text-center">
            <div className="text-xs font-semibold text-[#6B5A4E]">Hauteur de la tour</div>
            <div className="font-display font-extrabold text-3xl text-[#7C3AED] tabular-nums">
              {height} / {targetHeight}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={removeCube}
              disabled={solved || height === 0}
              className="min-h-[56px] min-w-[56px] px-4 rounded-2xl bg-white border-2 border-[#D8C7AE] text-[#2B2520] font-display font-bold flex items-center justify-center disabled:opacity-40 hover:bg-[#FAF6EE] active:scale-95 transition-transform cursor-pointer"
              aria-label="Enlever un cube"
            >
              <Minus className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={addCube}
              disabled={solved}
              className="min-h-[60px] px-6 py-3 rounded-2xl bg-[#7C3AED] text-white font-display font-bold text-lg flex items-center gap-2 hover:bg-[#6D28D9] disabled:opacity-50 active:scale-95 transition-transform cursor-pointer"
            >
              <Plus className="w-6 h-6" />
              Poser un cube
            </button>
          </div>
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
              Bravo ! La tour mesure bien {targetHeight} {targetHeight === 1 ? 'cube' : 'cubes'} !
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
