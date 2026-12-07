import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Check } from 'lucide-react';
import { WoodenRedTrain } from '../illustrations/StoryAssets';

interface WagonOption {
  id: string;
  label: string;
  color: string;
  stroke: string;
  motif: 'star' | 'circle' | 'triangle' | 'square';
}

const WAGON_POOL: WagonOption[] = [
  { id: 'jaune', label: 'Jaune', color: '#F5B82E', stroke: '#C58B12', motif: 'star' },
  { id: 'bleu', label: 'Bleu', color: '#3B82C4', stroke: '#235B8C', motif: 'circle' },
  { id: 'vert', label: 'Vert', color: '#2F855A', stroke: '#1D593B', motif: 'triangle' },
  { id: 'rouge', label: 'Rouge', color: '#D93829', stroke: '#A82317', motif: 'square' },
];

const SEQUENCE_TARGETS: WagonOption[] = [
  WAGON_POOL[0], // Jaune
  WAGON_POOL[1], // Bleu
  WAGON_POOL[2], // Vert
  WAGON_POOL[3], // Rouge
];

function MotifShape({ motif, cx, cy }: { motif: WagonOption['motif']; cx: number; cy: number }) {
  if (motif === 'star') {
    return (
      <polygon
        points={`${cx},${cy - 8} ${cx + 2.5},${cy - 2.5} ${cx + 8},${cy - 2.5} ${cx + 3.5},${cy + 1.5} ${cx + 5},${cy + 7} ${cx},${cy + 3.5} ${cx - 5},${cy + 7} ${cx - 3.5},${cy + 1.5} ${cx - 8},${cy - 2.5} ${cx - 2.5},${cy - 2.5}`}
        fill="#FFFDF9"
      />
    );
  }
  if (motif === 'circle') {
    return <circle cx={cx} cy={cy} r="7" fill="#FFFDF9" />;
  }
  if (motif === 'triangle') {
    return <polygon points={`${cx},${cy - 7} ${cx + 7},${cy + 6} ${cx - 7},${cy + 6}`} fill="#FFFDF9" />;
  }
  return <rect x={cx - 6} y={cy - 6} width="12" height="12" rx="2" fill="#FFFDF9" />;
}

export function ColorTrainGame() {
  const [attached, setAttached] = useState<WagonOption[]>([]);
  const [gentleShake, setGentleShake] = useState<string | null>(null);
  const [hintText, setHintText] = useState<string>('Touche le bon wagon pour l’accrocher !');

  const currentStep = attached.length;
  const isComplete = currentStep >= SEQUENCE_TARGETS.length;
  const target = SEQUENCE_TARGETS[currentStep];

  const handlePick = (option: WagonOption) => {
    if (isComplete) return;
    if (option.id === target.id) {
      setAttached((prev) => [...prev, option]);
      setHintText('Clic ! Bravo !');
    } else {
      setGentleShake(option.id);
      setHintText(`Cherchons le wagon ${target.label.toLowerCase()} !`);
      setTimeout(() => setGentleShake(null), 450);
    }
  };

  const resetGame = () => {
    setAttached([]);
    setGentleShake(null);
    setHintText('Touche le bon wagon pour l’accrocher !');
  };

  return (
    <div className="space-y-6">
      {/* Target prompt card */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F5EFE3] rounded-2xl p-4 sm:p-5 border-2 border-[#E6D5B8]">
        {!isComplete ? (
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-2"
              style={{ backgroundColor: target.color, borderColor: target.stroke }}
            >
              <svg viewBox="0 0 32 32" className="w-8 h-8">
                <MotifShape motif={target.motif} cx={16} cy={16} />
              </svg>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-display font-bold text-[#2B2520]">
                Accroche le wagon <span className="underline decoration-2">{target.label}</span>
              </p>
              <p className="text-sm text-[#6B5A4E]">{hintText}</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#2F855A] text-white flex items-center justify-center shrink-0">
              <Check className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xl font-display font-bold text-[#236644]">
                Bravo ! Le grand train des couleurs est prêt !
              </p>
              <p className="text-sm text-[#5A4D42]">Tchou-tchou ! Tous les wagons sont accrochés.</p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={resetGame}
          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white border-2 border-[#D8C7AE] text-[#2B2520] font-semibold text-sm flex items-center gap-2 hover:bg-[#FAF6EE] active:scale-95 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Recommencer
        </button>
      </div>

      {/* Live Train Track Display */}
      <div className="w-full rounded-3xl bg-[#E4F0FA] border-2 border-[#BBD6EE] p-4 overflow-hidden">
        <svg viewBox="0 0 760 180" className="w-full h-auto block">
          {/* Wooden track */}
          <line x1="20" y1="150" x2="740" y2="150" stroke="#C99B63" strokeWidth="10" strokeLinecap="round" />
          <line x1="20" y1="150" x2="740" y2="150" stroke="#E7C697" strokeWidth="4" strokeDasharray="10 10" />

          {/* Train group that moves across gently when complete */}
          <motion.g
            animate={isComplete ? { x: [0, 35, 0] } : { x: 0 }}
            transition={isComplete ? { repeat: Infinity, duration: 2.5, ease: 'easeInOut' } : undefined}
          >
            {/* Attached wagons from right to left behind locomotive */}
            {attached.map((wagon, idx) => {
              const xPos = 445 - (idx + 1) * 96;
              return (
                <g key={wagon.id} transform={`translate(${xPos}, 76)`}>
                  <motion.g
                    initial={{ scale: 0.5, opacity: 0, y: -25 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 16 }}
                  >
                    <rect x="84" y="46" width="14" height="8" rx="3" fill="#4A5568" />
                    <rect x="8" y="46" width="76" height="12" rx="4" fill="#E3B778" stroke="#B68544" strokeWidth="2" />
                    <rect
                      x="12"
                      y="12"
                      width="68"
                      height="36"
                      rx="8"
                      fill={wagon.color}
                      stroke={wagon.stroke}
                      strokeWidth="2.5"
                    />
                    <MotifShape motif={wagon.motif} cx={46} cy={30} />
                    <circle cx="26" cy="58" r="10" fill="#3B2F2F" stroke="#E3B778" strokeWidth="2.5" />
                    <circle cx="64" cy="58" r="10" fill="#3B2F2F" stroke="#E3B778" strokeWidth="2.5" />
                  </motion.g>
                </g>
              );
            })}

            {/* Red Locomotive at the front */}
            <g transform="translate(460, 52)">
              <WoodenRedTrain wheelSpin={isComplete} />
            </g>
          </motion.g>
        </svg>
      </div>

      {/* Big Tactile Wagon Picker Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {WAGON_POOL.map((option) => {
          const alreadyUsed = attached.some((w) => w.id === option.id);
          const isShaking = gentleShake === option.id;

          return (
            <motion.button
              key={option.id}
              type="button"
              disabled={alreadyUsed || isComplete}
              onClick={() => handlePick(option)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              transition={{ duration: 0.35 }}
              whileTap={!alreadyUsed ? { scale: 0.94 } : undefined}
              className={`min-h-[110px] rounded-2xl p-4 border-2 flex flex-col items-center justify-center gap-2 transition-opacity cursor-pointer ${
                alreadyUsed
                  ? 'opacity-35 bg-[#F1EBE1] border-[#DDD2C0] cursor-default'
                  : 'bg-white border-[#E6D5B8] hover:border-[#C5A070] shadow-sm'
              }`}
            >
              <div
                className="w-16 h-12 rounded-xl flex items-center justify-center border-2"
                style={{ backgroundColor: option.color, borderColor: option.stroke }}
              >
                <svg viewBox="0 0 32 32" className="w-7 h-7">
                  <MotifShape motif={option.motif} cx={16} cy={16} />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-[#2B2520]">{option.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
