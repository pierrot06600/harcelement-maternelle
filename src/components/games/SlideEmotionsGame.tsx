import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import { NoaCharacter, TheoCharacter } from '../illustrations/SlideBridgeAssets';

interface SlideEmotionQuestion {
  id: number;
  prompt: string;
  who: 'theo' | 'noa' | 'both';
  theoMood: 'sighing' | 'hopeful' | 'helping' | 'happy';
  noaMood: 'kind' | 'helping' | 'happy';
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const QUESTIONS: SlideEmotionQuestion[] = [
  {
    id: 1,
    prompt: 'Toutes les balles ont roulé dans l’herbe. Théo s’assoit et soupire. Comment se sent Théo ?',
    who: 'theo',
    theoMood: 'sighing',
    noaMood: 'kind',
    options: [
      { id: 'discouraged', label: 'Fatigué et un peu découragé', correct: true },
      { id: 'laughing', label: 'Mort de rire', correct: false },
    ],
    success: 'Oui ! Tout porter tout seul était trop difficile pour lui.',
  },
  {
    id: 2,
    prompt: 'Noa pose son propre jouet sur le côté et demande : « Tu veux que je t’aide ? » Comment est Noa ?',
    who: 'noa',
    theoMood: 'hopeful',
    noaMood: 'kind',
    options: [
      { id: 'ignores', label: 'Pressé et indifférent', correct: false },
      { id: 'helpful', label: 'Attentif et serviable', correct: true },
    ],
    success: 'Bravo ! Noa voit que Théo a besoin d’aide et vient l’aider.',
  },
  {
    id: 3,
    prompt: 'Ensemble, ils soulèvent la caisse : elle devient légère comme une plume ! Comment se sentent-ils ?',
    who: 'both',
    theoMood: 'helping',
    noaMood: 'helping',
    options: [
      { id: 'proud', label: 'Fiers et soulagés', correct: true },
      { id: 'sad', label: 'Tristes et tout seuls', correct: false },
    ],
    success: 'Exactement ! À deux, c’est tellement plus léger et plus facile.',
  },
  {
    id: 4,
    prompt: 'Arrivés au toboggan, Noa et Théo lancent les balles ensemble. Comment sont-ils ?',
    who: 'both',
    theoMood: 'happy',
    noaMood: 'happy',
    options: [
      { id: 'angry', label: 'Fâchés', correct: false },
      { id: 'happy', label: 'Contents tous les deux !', correct: true },
    ],
    success: 'Oui ! Aider un camarade fait du bien à tous les deux.',
  },
];

export function SlideEmotionsGame() {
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
        <div className="w-16 h-16 rounded-2xl bg-[#0F766E] text-white flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#236644]">
          Bravo ! Tu comprends bien l’entraide entre Noa et Théo !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#0F766E] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#115E59] active:scale-95 transition-transform cursor-pointer"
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
        <div className="md:col-span-4 flex justify-center bg-[#EAF6FD] rounded-2xl p-4 border border-[#BFDBFE]">
          {current.who === 'both' ? (
            <svg viewBox="0 0 220 195" className="w-48 h-40">
              <g transform="translate(8, 5)">
                <TheoCharacter mood={current.theoMood} facing="right" />
              </g>
              <g transform="translate(105, 5)">
                <NoaCharacter mood={current.noaMood} facing="left" />
              </g>
            </svg>
          ) : (
            <svg viewBox="0 0 130 195" className="w-32 h-44">
              <g transform="translate(10, 5)">
                {current.who === 'theo' ? (
                  <TheoCharacter mood={current.theoMood} facing="right" sitting />
                ) : (
                  <NoaCharacter mood={current.noaMood} facing="right" />
                )}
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
                      : 'bg-white border-[#E6D5B8] hover:border-[#0F766E] text-[#2B2520]'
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
