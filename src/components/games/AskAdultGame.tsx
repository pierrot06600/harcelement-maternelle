import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import { GardenTeacher, PetitLapin } from '../illustrations/RabbitSecretAssets';

interface HelpQuestion {
  id: number;
  prompt: string;
  options: { id: string; label: string; correct: boolean }[];
  feedback: string;
}

const QUESTIONS: HelpQuestion[] = [
  {
    id: 1,
    prompt: 'Quand un jeu devient méchant ou qu’on a peur, que peut-on faire ?',
    options: [
      { id: 'adult', label: 'Aller voir un adulte pour demander de l’aide', correct: true },
      { id: 'hide', label: 'Rester caché tout seul sans rien dire', correct: false },
    ],
    feedback: 'Oui ! Aller voir un adulte, c’est trouver un grand soutien pour être en sécurité.',
  },
  {
    id: 2,
    prompt: 'Si on demande de l’aide à la maîtresse, est-ce que c’est être un bébé ?',
    options: [
      { id: 'baby', label: 'Oui, c’est être un bébé', correct: false },
      { id: 'brave', label: 'Non, c’est très courageux !', correct: true },
    ],
    feedback: 'Bravo ! Demander de l’aide quand on en a besoin, c’est très courageux.',
  },
  {
    id: 3,
    prompt: 'Le grand chien a mélangé les pièces du puzzle. Que fait la maîtresse ?',
    options: [
      { id: 'helps', label: 'Elle explique que ce n’était pas gentil et aide Petit Lapin', correct: true },
      { id: 'ignores', label: 'Elle laisse le puzzle cassé par terre', correct: false },
    ],
    feedback: 'Exactement ! La maîtresse protège Petit Lapin et l’aide à refaire son puzzle.',
  },
  {
    id: 4,
    prompt: 'Comment se sent Petit Lapin après avoir demandé de l’aide à la maîtresse ?',
    options: [
      { id: 'safe', label: 'Il respire mieux et il est en sécurité', correct: true },
      { id: 'scared', label: 'Il a encore plus peur', correct: false },
    ],
    feedback: 'Oui ! Parler à un adulte enlève la boule au ventre et ramène le calme.',
  },
];

export function AskAdultGame() {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const current = QUESTIONS[idx];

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
    if (idx + 1 < QUESTIONS.length) {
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
      <div className="bg-[#FDF2F8] border-2 border-[#FBCFE8] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#BE185D] text-white flex items-center justify-center mx-auto">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#831843]">
          Bravo ! Tu connais le secret courageux de Petit Lapin !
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
        <span>Situation {idx + 1} sur {QUESTIONS.length}</span>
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
          <svg viewBox="0 0 220 215" className="w-48 h-44">
            <g transform="translate(8, 52)">
              <PetitLapin mood={solved ? 'safe' : 'brave'} facing="right" earsUp />
            </g>
            <g transform="translate(96, 12) scale(0.88)">
              <GardenTeacher pose={solved ? 'kneeling' : 'standing'} facing="left" />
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
                  onClick={() => handlePick(opt.id, opt.correct)}
                  animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                  whileTap={!solved ? { scale: 0.96 } : undefined}
                  className={`min-h-[80px] rounded-2xl p-4 border-2 font-display font-bold text-base sm:text-lg text-left flex items-center gap-3 transition-colors cursor-pointer ${
                    isChosen
                      ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                      : 'bg-white border-[#E6D5B8] hover:border-[#BE185D] text-[#2B2520]'
                  }`}
                >
                  <Sparkles className="w-5 h-5 shrink-0 text-[#BE185D]" />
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
                {idx + 1 < QUESTIONS.length ? 'Suivant' : 'Terminer'}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
