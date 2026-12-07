import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Castle, Check, RotateCcw } from 'lucide-react';
import {
  ChloeCharacter,
  GastonCharacter,
  WoodenCastle,
} from '../illustrations/CastleRepairAssets';

interface RepairRound {
  id: number;
  prompt: string;
  scene: 'fallen' | 'apart' | 'brick' | 'rebuilt';
  options: { id: string; label: string; isCaring: boolean }[];
  success: string;
}

const ROUNDS: RepairRound[] = [
  {
    id: 1,
    prompt: 'Crac ! Le grand château en bois vient de tomber. Que vaut-il mieux faire ?',
    scene: 'fallen',
    options: [
      { id: 'shout', label: 'Crier que c’est la faute de l’autre', isCaring: false },
      { id: 'calm', label: 'Respirer doucement puis réparer ensemble', isCaring: true },
    ],
    success: 'Oui ! Respirer doucement aide à réparer sans crier !',
  },
  {
    id: 2,
    prompt: 'Gaston et Chloé sont fâchés chacun dans leur coin. Que peut faire Gaston ?',
    scene: 'apart',
    options: [
      { id: 'apology', label: 'Tendre une brique jaune et dire pardon', isCaring: true },
      { id: 'sulk', label: 'Croiser les bras et bouder encore', isCaring: false },
    ],
    success: 'Bravo ! Tendre une brique et demander pardon répare aussi l’amitié !',
  },
  {
    id: 3,
    prompt: 'Gaston dit : « Pardon Chloé, je ne voulais pas crier. » Comment répond Chloé ?',
    scene: 'brick',
    options: [
      { id: 'push', label: 'Refuser et jeter la brique', isCaring: false },
      { id: 'smile', label: 'Sourire, écouter et dire pardon aussi', isCaring: true },
    ],
    success: 'Super ! Écouter l’autre et dire pardon aide à retrouver le sourire !',
  },
  {
    id: 4,
    prompt: 'Les deux amis ramassent les briques en bois. Comment devient le nouveau château ?',
    scene: 'rebuilt',
    options: [
      { id: 'stronger', label: 'Encore plus solide ensemble !', isCaring: true },
      { id: 'broken', label: 'Tout cassé pour toujours', isCaring: false },
    ],
    success: 'Génial ! Réparer ensemble rend le château et l’amitié encore plus solides !',
  },
];

export function RepairCastleGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];

  const handlePick = (optId: string, isCaring: boolean) => {
    if (solved) return;
    if (isCaring) {
      setSolved(true);
    } else {
      setShakeId(optId);
      setTimeout(() => setShakeId(null), 450);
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
      <div className="bg-[#FEF2F2] border-2 border-[#FECACA] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#B91C1C] text-white flex items-center justify-center mx-auto">
          <Castle className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#7F1D1D]">
          Bravo ! Tu sais demander pardon et réparer ensemble !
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-[#6B5A4E]">
            Étape {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520] text-balance">
            {current.prompt}
          </h3>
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

      <div className="w-full rounded-3xl bg-[#FFFBEB] border-2 border-[#FDE68A] p-4 overflow-hidden">
        <svg viewBox="0 0 600 220" className="w-full max-w-xl h-auto mx-auto block">
          <rect x="30" y="168" width="540" height="36" rx="16" fill="#FEEBC8" stroke="#D97706" strokeWidth="3" />
          <g transform="translate(80, 18)">
            <GastonCharacter
              mood={
                solved || current.scene === 'rebuilt'
                  ? 'happy'
                  : current.scene === 'brick'
                    ? 'kind'
                    : current.scene === 'apart'
                      ? 'sulking'
                      : 'angry'
              }
              facing="right"
              holdingBrick={current.scene === 'brick' ? 'yellow' : null}
            />
          </g>
          <g transform="translate(300, 62)">
            <WoodenCastle
              variant={
                solved || current.scene === 'rebuilt'
                  ? 'rebuilt_strong'
                  : 'fallen'
              }
            />
          </g>
          <g transform="translate(410, 18)">
            <ChloeCharacter
              mood={
                solved || current.scene === 'rebuilt'
                  ? 'happy'
                  : current.scene === 'apart'
                    ? 'sad'
                    : 'sad'
              }
              facing="left"
            />
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {current.options.map((opt) => {
          const isShaking = shakeId === opt.id;
          const isChosen = solved && opt.isCaring;
          return (
            <motion.button
              key={opt.id}
              type="button"
              onClick={() => handlePick(opt.id, opt.isCaring)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.97 } : undefined}
              className={`min-h-[82px] rounded-2xl p-5 border-2 font-display font-bold text-lg text-center transition-colors cursor-pointer ${
                isChosen
                  ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                  : 'bg-white border-[#E6D5B8] hover:border-[#B91C1C] text-[#2B2520]'
              }`}
            >
              {opt.label}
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
          <div className="flex items-center gap-3 text-[#236644] font-semibold">
            <Check className="w-6 h-6 shrink-0" />
            <span>{current.success}</span>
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
