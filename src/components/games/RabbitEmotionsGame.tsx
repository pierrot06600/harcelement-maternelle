import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import { GardenTeacher, PetitLapin } from '../illustrations/RabbitSecretAssets';

interface RabbitEmotionQuestion {
  id: number;
  prompt: string;
  who: 'rabbit' | 'teacher';
  rabbitMood: 'scared' | 'worried' | 'brave' | 'safe';
  earsUp: boolean;
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const QUESTIONS: RabbitEmotionQuestion[] = [
  {
    id: 1,
    prompt: 'Le grand chien a mélangé tout le puzzle. Petit Lapin a le ventre tout serré et sa voix tremble. Que ressent-il ?',
    who: 'rabbit',
    rabbitMood: 'scared',
    earsUp: false,
    options: [
      { id: 'fear', label: 'De la peur', correct: true },
      { id: 'joy', label: 'Envie de rire', correct: false },
    ],
    success: 'Oui ! Petit Lapin a peur quand le grand chien est méchant.',
  },
  {
    id: 2,
    prompt: 'Petit Lapin relève ses grandes oreilles et trottine vers la maîtresse pour demander de l’aide. Comment est-il ?',
    who: 'rabbit',
    rabbitMood: 'brave',
    earsUp: true,
    options: [
      { id: 'courageous', label: 'Courageux', correct: true },
      { id: 'angry', label: 'Méchant', correct: false },
    ],
    success: 'Bravo ! Demander de l’aide à un adulte, c’est très courageux !',
  },
  {
    id: 3,
    prompt: 'La maîtresse s’accroupit à la hauteur de Petit Lapin et lui sourit doucement. Comment est la maîtresse ?',
    who: 'teacher',
    rabbitMood: 'brave',
    earsUp: true,
    options: [
      { id: 'mean', label: 'Pressée', correct: false },
      { id: 'kind', label: 'Douce et rassurante', correct: true },
    ],
    success: 'Exactement ! La maîtresse écoute avec douceur.',
  },
  {
    id: 4,
    prompt: 'Le puzzle est refait ensemble. Petit Lapin respire mieux. Comment se sent-il maintenant ?',
    who: 'rabbit',
    rabbitMood: 'safe',
    earsUp: true,
    options: [
      { id: 'safe', label: 'Calme et en sécurité', correct: true },
      { id: 'worried', label: 'Tout seul dans un coin', correct: false },
    ],
    success: 'Oui ! Il se sent en sécurité grâce à ce grand soutien.',
  },
];

export function RabbitEmotionsGame() {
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
      <div className="bg-[#FDF2F8] border-2 border-[#FBCFE8] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#BE185D] text-white flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#831843]">
          Bravo ! Tu comprends bien les émotions de Petit Lapin !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#BE185D] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#9D174D] active:scale-95 transition-transform cursor-pointer"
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
        <div className="md:col-span-4 flex justify-center bg-[#EAF7F0] rounded-2xl p-4 border border-[#C6E9CE]">
          {current.who === 'teacher' ? (
            <svg viewBox="0 0 135 225" className="w-36 h-44">
              <g transform="translate(8, 12)">
                <GardenTeacher pose="kneeling" facing="right" />
              </g>
            </svg>
          ) : (
            <svg viewBox="0 0 130 165" className="w-36 h-40">
              <g transform="translate(10, 8)">
                <PetitLapin mood={current.rabbitMood} facing="right" earsUp={current.earsUp} />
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
                  onClick={() => handleAnswer(opt.id, opt.correct)}
                  animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                  whileTap={!solved ? { scale: 0.96 } : undefined}
                  className={`min-h-[76px] rounded-2xl p-4 border-2 font-display font-bold text-lg transition-colors cursor-pointer ${
                    isChosen
                      ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                      : 'bg-white border-[#E6D5B8] hover:border-[#BE185D] text-[#2B2520]'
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
