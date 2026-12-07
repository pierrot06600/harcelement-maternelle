import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import { LouCharacter, NinaCharacter } from '../illustrations/LouAssets';

interface LouQuestion {
  id: number;
  prompt: string;
  who: 'lou' | 'nina';
  mood: 'sitting_sad' | 'hurt' | 'relieved' | 'happy';
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const QUESTIONS: LouQuestion[] = [
  {
    id: 1,
    prompt: 'Lou s’assoit par terre et pose sa tête sur ses genoux. Comment est Lou ?',
    who: 'lou',
    mood: 'sitting_sad',
    options: [
      { id: 'sad', label: 'Tout triste', correct: true },
      { id: 'happy', label: 'Très content', correct: false },
    ],
    success: 'Oui ! Les mots méchants l’ont rendu tout triste.',
  },
  {
    id: 2,
    prompt: 'Nina dit : « Moi, je la trouve super ta tour ! » Comment est Nina ?',
    who: 'nina',
    mood: 'happy',
    options: [
      { id: 'kind', label: 'Gentille', correct: true },
      { id: 'mean', label: 'Méchante', correct: false },
    ],
    success: 'Bravo ! Nina est très gentille et encourage son ami.',
  },
  {
    id: 3,
    prompt: 'Les mots doux sont comme une petite plume. Comment se sent Lou ?',
    who: 'lou',
    mood: 'relieved',
    options: [
      { id: 'angry', label: 'Fâché', correct: false },
      { id: 'better', label: 'Apaisé', correct: true },
    ],
    success: 'Exactement ! La petite plume douce lui redonne confiance.',
  },
  {
    id: 4,
    prompt: 'Lou pose le cube violet au sommet et la tour tient bien droit ! Comment est-il ?',
    who: 'lou',
    mood: 'happy',
    options: [
      { id: 'proud', label: 'Fier et content !', correct: true },
      { id: 'sad', label: 'Triste', correct: false },
    ],
    success: 'Oui ! Des mots gentils peuvent réparer le cœur.',
  },
];

export function LouEmotionsGame() {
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
        <div className="w-16 h-16 rounded-2xl bg-[#2F855A] text-white flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#236644]">
          Bravo ! Tu comprends bien le cœur de Lou et Nina !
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
        <div className="md:col-span-4 flex justify-center bg-[#FFFDF9] rounded-2xl p-4 border border-[#E6D5B8]">
          <svg viewBox="0 0 130 195" className="w-32 h-44">
            <g transform="translate(10, 5)">
              {current.who === 'lou' ? (
                <LouCharacter mood={current.mood} />
              ) : (
                <NinaCharacter facing="right" holdingPurpleCube />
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
                      : 'bg-white border-[#E6D5B8] hover:border-[#7C3AED] text-[#2B2520]'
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
