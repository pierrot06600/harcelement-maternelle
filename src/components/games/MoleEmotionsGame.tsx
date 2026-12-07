import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import {
  AnaisCharacter,
  LucasCharacter,
  PaulCharacter,
} from '../illustrations/TalkingStickAssets';

interface MoleEmotionQuestion {
  id: number;
  prompt: string;
  who: 'lucas' | 'anais' | 'paul';
  mood: 'sad_lost' | 'talking' | 'listening' | 'happy';
  holdingStick?: boolean;
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const QUESTIONS: MoleEmotionQuestion[] = [
  {
    id: 1,
    prompt: 'Tout le monde crie en même temps. Lucas baisse la tête car personne ne l’entend. Comment se sent Lucas ?',
    who: 'lucas',
    mood: 'sad_lost',
    options: [
      { id: 'sad', label: 'Un peu triste et pas écouté', correct: true },
      { id: 'proud', label: 'Très rigolo', correct: false },
    ],
    success: 'Oui ! Quand les autres crient plus fort, on se sent triste de ne pas être entendu.',
  },
  {
    id: 2,
    prompt: 'Lucas tient bien fort le bâton de parole et tout le monde l’écoute. Comment se sent-il ?',
    who: 'lucas',
    mood: 'talking',
    holdingStick: true,
    options: [
      { id: 'heard', label: 'Content et bien écouté', correct: true },
      { id: 'scared', label: 'Fâché', correct: false },
    ],
    success: 'Bravo ! Avec le bâton de parole, sa petite voix est entendue par tout le monde.',
  },
  {
    id: 3,
    prompt: 'Pendant qu’Anaïs parle avec le bâton, que font Paul et Lucas ?',
    who: 'paul',
    mood: 'listening',
    options: [
      { id: 'cut', label: 'Ils lui coupent la parole', correct: false },
      { id: 'listen', label: 'Ils écoutent tranquillement', correct: true },
    ],
    success: 'Exactement ! Quand un ami a le bâton, on écoute sans couper la parole.',
  },
  {
    id: 4,
    prompt: 'Chacun reçoit le bâton à son tour : Paul, Lucas, Anaïs et les autres. Comment sont-ils ?',
    who: 'anais',
    mood: 'happy',
    holdingStick: true,
    options: [
      { id: 'happy', label: 'Fiers et heureux ensemble !', correct: true },
      { id: 'forgotten', label: 'Oubliés', correct: false },
    ],
    success: 'Oui ! Personne n’est oublié et chacun a sa place dans le cercle.',
  },
];

export function MoleEmotionsGame() {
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
      <div className="bg-[#F5F3FF] border-2 border-[#DDD6FE] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#5B21B6] text-white flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#4C1D95]">
          Bravo ! Tu comprends bien l’écoute dans le cercle !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#5B21B6] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#4C1D95] active:scale-95 transition-transform cursor-pointer"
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
        <div className="md:col-span-4 flex justify-center bg-[#EDE9FE] rounded-2xl p-4 border border-[#DDD6FE]">
          <svg viewBox="0 0 135 170" className="w-36 h-40">
            <g transform="translate(8, 8)">
              {current.who === 'lucas' && (
                <LucasCharacter
                  mood={current.mood}
                  facing="right"
                  holdingStick={current.holdingStick}
                  holdingStar={!current.holdingStick}
                />
              )}
              {current.who === 'paul' && (
                <PaulCharacter mood={current.mood} facing="right" holdingStar />
              )}
              {current.who === 'anais' && (
                <AnaisCharacter
                  mood={current.mood}
                  facing="right"
                  holdingStick={current.holdingStick}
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
                      : 'bg-white border-[#E6D5B8] hover:border-[#5B21B6] text-[#2B2520]'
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
