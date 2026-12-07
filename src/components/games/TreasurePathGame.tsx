import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Crown, RotateCcw, Sparkles } from 'lucide-react';
import {
  GoldenTreasureChest,
  GreenFrog,
  PaperCrown,
  PipouHedgehog,
} from '../illustrations/HedgehogAssets';

interface TreasureStep {
  id: number;
  prompt: string;
  scene: 'hole' | 'chest' | 'mud' | 'end';
  options: { id: string; label: string; correct: boolean }[];
  feedback: string;
}

const STEPS: TreasureStep[] = [
  {
    id: 1,
    prompt: 'Pipou a un peu de peur près du grand trou sombre. Que peut-il faire avec la grenouille ?',
    scene: 'hole',
    options: [
      { id: 'breathe', label: 'Respirer doucement et avancer ensemble', correct: true },
      { id: 'hide', label: 'Rester caché tout seul', correct: false },
    ],
    feedback: 'Oui ! Respirer doucement et avancer avec un ami aide quand on a un peu peur.',
  },
  {
    id: 2,
    prompt: 'Pipou et la grenouille sont devant le grand coffre doré fermé. Que font-ils ?',
    scene: 'chest',
    options: [
      { id: 'kick', label: 'Taper dessus très fort', correct: false },
      { id: 'open', label: 'Soulever le couvercle ensemble : Crac !', correct: true },
    ],
    feedback: 'Bravo ! Ensemble, ils soulèvent le couvercle du coffre !',
  },
  {
    id: 3,
    prompt: 'Oh zut ! La couronne de Pipou est tombée dans la boue. Comment la nettoyer ?',
    scene: 'mud',
    options: [
      { id: 'rinse', label: 'La rincer dans la flaque claire', correct: true },
      { id: 'throw', label: 'La jeter par terre', correct: false },
    ],
    feedback: 'Super ! Dans la flaque claire, la couronne brille à nouveau !',
  },
  {
    id: 4,
    prompt: 'Pipou a ressenti de la peur, de la joie, de la fierté et de la tristesse. Est-ce normal ?',
    scene: 'end',
    options: [
      { id: 'yes', label: 'Oui, chaque émotion a sa place dans la journée', correct: true },
      { id: 'no', label: 'Non, on doit toujours rire', correct: false },
    ],
    feedback: 'Exactement ! Toutes nos émotions ont leur place dans la journée.',
  },
];

export function TreasurePathGame() {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const current = STEPS[idx];

  const handlePick = (optId: string, correct: boolean) => {
    if (solved) return;
    if (correct) {
      setSolved(true);
    } else {
      setShakeId(optId);
      setTimeout(() => setShakeId(null), 450);
    }
  };

  const next = () => {
    if (idx + 1 < STEPS.length) {
      setIdx((i) => i + 1);
      setSolved(false);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setIdx(0);
    setSolved(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FFFBEB] border-2 border-[#FDE08D] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#B45309] text-white flex items-center justify-center mx-auto">
          <Crown className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#78350F]">
          Bravo ! Tu as réussi toute la chasse au trésor avec Pipou !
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
      <div className="flex items-center justify-between text-sm font-medium text-[#6B5A4E]">
        <span>Étape {idx + 1} sur {STEPS.length}</span>
        <button
          type="button"
          onClick={restart}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#D8C7AE] text-[#2B2520] flex items-center gap-2 hover:bg-[#FAF6EE] cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Recommencer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#F5EFE3] rounded-3xl p-5 border-2 border-[#E6D5B8]">
        <div className="md:col-span-4 flex justify-center bg-[#EEF8F0] rounded-2xl p-4 border border-[#C6E9CE]">
          {current.scene === 'hole' && (
            <svg viewBox="0 0 220 155" className="w-48 h-40">
              <g transform="translate(4, 15)">
                <PipouHedgehog mood={solved ? 'happy' : 'scared'} facing="right" />
              </g>
              <g transform="translate(110, 18)">
                <GreenFrog mood="smiling" facing="left" />
              </g>
            </svg>
          )}
          {current.scene === 'chest' && (
            <svg viewBox="0 0 200 155" className="w-48 h-40">
              <g transform="translate(100, 88)">
                <GoldenTreasureChest isOpen={solved} />
              </g>
            </svg>
          )}
          {current.scene === 'mud' && (
            <svg viewBox="0 0 200 155" className="w-48 h-40">
              <ellipse
                cx="100"
                cy="115"
                rx="64"
                ry="18"
                fill={solved ? '#90CDF4' : '#7C4D2B'}
                stroke={solved ? '#3B82C4' : '#54331D'}
                strokeWidth="3"
              />
              <g transform="translate(100, 86)">
                <PaperCrown muddy={!solved} scale={1.15} />
              </g>
            </svg>
          )}
          {current.scene === 'end' && (
            <svg viewBox="0 0 220 155" className="w-48 h-40">
              <g transform="translate(4, 15)">
                <PipouHedgehog mood="happy" facing="right" wearingCrown />
              </g>
              <g transform="translate(110, 18)">
                <GreenFrog mood="smiling" facing="left" />
              </g>
            </svg>
          )}
        </div>

        <div className="md:col-span-8 space-y-4">
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520] text-balance">
            {current.prompt}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.options.map((opt) => {
              const isShaking = shakeId === opt.id;
              const isChosen = solved && opt.correct;
              return (
                <motion.button
                  key={opt.id}
                  type="button"
                  onClick={() => handlePick(opt.id, opt.correct)}
                  animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                  whileTap={!solved ? { scale: 0.96 } : undefined}
                  className={`min-h-[80px] rounded-2xl p-4 border-2 font-display font-bold text-base sm:text-lg text-left flex items-center gap-3 transition-colors cursor-pointer ${
                    isChosen
                      ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                      : 'bg-white border-[#E6D5B8] hover:border-[#B45309] text-[#2B2520]'
                  }`}
                >
                  <Sparkles className="w-5 h-5 shrink-0 text-[#B45309]" />
                  <span>{opt.label}</span>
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
                <span>{current.feedback}</span>
              </div>
              <button
                type="button"
                onClick={next}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#2F855A] text-white font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#276E4A] active:scale-95 transition-transform cursor-pointer"
              >
                {idx + 1 < STEPS.length ? 'Suivant' : 'Terminer'}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
