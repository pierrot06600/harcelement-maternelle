import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import { NoeCharacter, ZoeCharacter } from '../illustrations/PlaygroundAssets';

interface TickleQuestion {
  id: number;
  prompt: string;
  who: 'zoe' | 'noe';
  mood: 'laughing' | 'tired' | 'angry_stop' | 'sorry' | 'happy';
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const QUESTIONS: TickleQuestion[] = [
  {
    id: 1,
    prompt: 'Au début du jeu, Zoé éclate de rire. Comment est Zoé ?',
    who: 'zoe',
    mood: 'laughing',
    options: [
      { id: 'happy', label: 'Joyeuse', correct: true },
      { id: 'angry', label: 'Fâchée', correct: false },
      { id: 'tired', label: 'Fatiguée', correct: false },
    ],
    success: 'Oui ! Zoé rigole parce que c’est drôle au début.',
  },
  {
    id: 2,
    prompt: 'Zoé a mal au ventre et n’arrive plus à respirer. Comment est-elle ?',
    who: 'zoe',
    mood: 'tired',
    options: [
      { id: 'happy', label: 'Très contente', correct: false },
      { id: 'tired', label: 'Fatiguée', correct: true },
    ],
    success: 'C’est vrai ! Trop de chatouilles, ça fatigue.',
  },
  {
    id: 3,
    prompt: 'Zoé fronce les sourcils et tend sa main rouge. Comment se sent Zoé ?',
    who: 'zoe',
    mood: 'angry_stop',
    options: [
      { id: 'angry', label: 'Fâchée', correct: true },
      { id: 'laugh', label: 'Rigolote', correct: false },
    ],
    success: 'Oui ! Zoé est fâchée parce que Noé n’a pas écouté.',
  },
  {
    id: 4,
    prompt: 'Noé dit pardon et ils jouent au ballon rouge. Comment sont Noé et Zoé ?',
    who: 'noe',
    mood: 'happy',
    options: [
      { id: 'sad', label: 'Tristes', correct: false },
      { id: 'happy', label: 'Contents !', correct: true },
    ],
    success: 'Bravo ! Ils sont contents d’avoir su s’écouter.',
  },
];

export function TickleEmotionsGame() {
  const [index, setIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const current = QUESTIONS[index];

  const handleAnswer = (optId: string, isCorrect: boolean) => {
    if (solved) return;
    if (isCorrect) {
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
          Bravo ! Tu comprends bien les visages et les émotions !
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
              {current.who === 'zoe' ? (
                <ZoeCharacter
                  mood={
                    current.mood === 'laughing'
                      ? 'laughing'
                      : current.mood === 'tired'
                      ? 'tired'
                      : 'angry_stop'
                  }
                  facing="right"
                />
              ) : (
                <NoeCharacter mood={current.mood === 'happy' ? 'happy' : 'sorry'} />
              )}
            </g>
          </svg>
        </div>

        <div className="md:col-span-8 space-y-4">
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520] text-balance">
            {current.prompt}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
                      : 'bg-white border-[#E6D5B8] hover:border-[#C5A070] text-[#2B2520]'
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
