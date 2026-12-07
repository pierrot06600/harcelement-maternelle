import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import { PipouHedgehog, PipouMood } from '../illustrations/HedgehogAssets';

interface HedgehogEmotionQuestion {
  id: number;
  prompt: string;
  mood: PipouMood;
  wearingCrown?: boolean;
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const QUESTIONS: HedgehogEmotionQuestion[] = [
  {
    id: 1,
    prompt: 'Le chemin passe près d’un grand trou sombre. Pipou a les piquants hérissés. Quelle émotion ressent-il ?',
    mood: 'scared',
    options: [
      { id: 'fear', label: 'Un peu de peur', correct: true },
      { id: 'joy', label: 'Une grande joie', correct: false },
    ],
    success: 'Oui ! C’est normal d’avoir un peu de peur devant un trou sombre.',
  },
  {
    id: 2,
    prompt: 'Ploc ! Une grenouille saute tout à coup devant Pipou. Quelle émotion ressent Pipou ?',
    mood: 'surprised',
    options: [
      { id: 'calm', label: 'Du calme', correct: false },
      { id: 'surprise', label: 'Une grosse surprise', correct: true },
    ],
    success: 'Bravo ! Il a fait un bond en arrière par surprise.',
  },
  {
    id: 3,
    prompt: 'Pipou saute sur place et rit aux éclats devant les couronnes qui brillent ! Quelle est son émotion ?',
    mood: 'joyful',
    options: [
      { id: 'joy', label: 'Une grande joie', correct: true },
      { id: 'anger', label: 'De la colère', correct: false },
    ],
    success: 'Oui ! Quel bonheur de découvrir le coffre à trésors !',
  },
  {
    id: 4,
    prompt: 'Pipou met la couronne sur sa tête et se tient bien droit : il a osé avancer ! Que ressent-il ?',
    mood: 'proud',
    wearingCrown: true,
    options: [
      { id: 'pride', label: 'Une douce fierté', correct: true },
      { id: 'sadness', label: 'De la tristesse', correct: false },
    ],
    success: 'Exactement ! Il est fier d’avoir osé avancer malgré sa peur.',
  },
  {
    id: 5,
    prompt: 'La grenouille lui fait un gros câlin. Pipou a le cœur léger et tout chaud. Que ressent-il ?',
    mood: 'calm',
    wearingCrown: true,
    options: [
      { id: 'fear', label: 'De la peur', correct: false },
      { id: 'calm', label: 'Du calme et de la tendresse', correct: true },
    ],
    success: 'Bravo ! Un gros câlin apporte du calme et de la tendresse.',
  },
];

export function HedgehogEmotionsGame() {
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
      <div className="bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#B45309] text-white flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#236644]">
          Bravo ! Tu reconnais toutes les émotions de Pipou !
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
        <div className="md:col-span-4 flex justify-center bg-[#EEF8F0] rounded-2xl p-4 border border-[#C6E9CE]">
          <svg viewBox="0 0 140 150" className="w-40 h-40">
            <g transform="translate(8, 10)">
              <PipouHedgehog
                mood={current.mood}
                facing="right"
                wearingCrown={current.wearingCrown}
              />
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
                      : 'bg-white border-[#E6D5B8] hover:border-[#B45309] text-[#2B2520]'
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
