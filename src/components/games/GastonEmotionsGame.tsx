import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import {
  ChloeCharacter,
  GastonCharacter,
} from '../illustrations/CastleRepairAssets';

interface GastonEmotionQuestion {
  id: number;
  prompt: string;
  who: 'gaston' | 'chloe';
  gastonMood?: 'angry' | 'sulking' | 'calm' | 'happy';
  chloeMood?: 'sad' | 'happy';
  holdingBrick?: 'yellow' | null;
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const QUESTIONS: GastonEmotionQuestion[] = [
  {
    id: 1,
    prompt: 'Gaston croise les bras et boude dans un coin après la dispute. Que ressent-il ?',
    who: 'gaston',
    gastonMood: 'sulking',
    options: [
      { id: 'angry', label: 'Il est fâché et boude', correct: true },
      { id: 'laugh', label: 'Il a très envie de rire', correct: false },
    ],
    success: 'Oui ! Quand on est très fâché, on a parfois envie de bouder dans son coin.',
  },
  {
    id: 2,
    prompt: 'Chloé s’assoit sur un coussin avec les yeux baissés. Comment se sent-elle ?',
    who: 'chloe',
    chloeMood: 'sad',
    options: [
      { id: 'happy', label: 'Toute joyeuse', correct: false },
      { id: 'sad', label: 'Toute triste de la dispute', correct: true },
    ],
    success: 'Exactement ! Quand le jeu est cassé et qu’on crie, le cœur est tout triste.',
  },
  {
    id: 3,
    prompt: 'Gaston ferme les yeux et respire tout doucement. Que retrouve-t-il ?',
    who: 'gaston',
    gastonMood: 'calm',
    options: [
      { id: 'calm', label: 'Son calme pour parler gentiment', correct: true },
      { id: 'noise', label: 'L’envie de crier encore plus fort', correct: false },
    ],
    success: 'Bravo ! Respirer doucement aide à retrouver son calme après une dispute.',
  },
  {
    id: 4,
    prompt: 'Chloé sourit doucement et prend la brique jaune tendue par Gaston. Comment sont les deux amis ?',
    who: 'chloe',
    chloeMood: 'happy',
    holdingBrick: 'yellow',
    options: [
      { id: 'reconciled', label: 'Réconciliés et contents ensemble', correct: true },
      { id: 'alone', label: 'Toujours fâchés tout seuls', correct: false },
    ],
    success: 'Oui ! Demander pardon et réparer ensemble redonne le sourire !',
  },
];

export function GastonEmotionsGame() {
  const [index, setIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const current = QUESTIONS[index];

  const handleAnswer = (optId: string, correct: boolean) => {
    if (solved) return;
    if (correct) {
      setSolved(true);
    } else {
      setShakeId(optId);
      setTimeout(() => setShakeId(null), 450);
    }
  };

  const next = () => {
    if (index + 1 < QUESTIONS.length) {
      setIndex((i) => i + 1);
      setSolved(false);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setIndex(0);
    setSolved(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FEF2F2] border-2 border-[#FECACA] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#B91C1C] text-white flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#7F1D1D]">
          Bravo ! Tu comprends bien les émotions de Gaston et Chloé !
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
      <div className="flex items-center justify-between text-sm font-medium text-[#6B5A4E]">
        <span>Question {index + 1} sur {QUESTIONS.length}</span>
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
        <div className="md:col-span-4 flex justify-center bg-[#FFFBEB] rounded-2xl p-4 border border-[#FDE68A]">
          <svg viewBox="0 0 135 205" className="w-36 h-44">
            <g transform="translate(8, 8)">
              {current.who === 'gaston' ? (
                <GastonCharacter mood={current.gastonMood ?? 'happy'} facing="right" />
              ) : (
                <ChloeCharacter
                  mood={current.chloeMood ?? 'happy'}
                  facing="right"
                  holdingBrick={current.holdingBrick ?? null}
                />
              )}
            </g>
          </svg>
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
                  onClick={() => handleAnswer(opt.id, opt.correct)}
                  animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                  whileTap={!solved ? { scale: 0.96 } : undefined}
                  className={`min-h-[76px] rounded-2xl p-4 border-2 font-display font-bold text-lg transition-colors cursor-pointer ${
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
                {index + 1 < QUESTIONS.length ? 'Suivant' : 'Terminer'}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
