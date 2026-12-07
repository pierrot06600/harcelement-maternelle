import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Check, Heart } from 'lucide-react';
import { LeoCharacter, MiaCharacter } from '../illustrations/StoryAssets';

interface EmotionQuestion {
  id: number;
  prompt: string;
  character: 'mia' | 'leo';
  mood: 'crying' | 'angry' | 'happy' | 'kind';
  options: {
    id: string;
    label: string;
    emojiFace: 'happy' | 'sad' | 'angry' | 'kind';
    isCorrect: boolean;
  }[];
  successMessage: string;
}

const QUESTIONS: EmotionQuestion[] = [
  {
    id: 1,
    prompt: 'Mia a une grosse larme sur sa joue. Comment se sent Mia ?',
    character: 'mia',
    mood: 'crying',
    options: [
      { id: 'happy', label: 'Joyeuse', emojiFace: 'happy', isCorrect: false },
      { id: 'sad', label: 'Triste', emojiFace: 'sad', isCorrect: true },
      { id: 'angry', label: 'Fâchée', emojiFace: 'angry', isCorrect: false },
    ],
    successMessage: 'Oui ! Mia est triste parce qu’elle voudrait jouer aussi.',
  },
  {
    id: 2,
    prompt: 'Léo fronce les sourcils et crie « Touche pas ! ». Comment est Léo ?',
    character: 'leo',
    mood: 'angry',
    options: [
      { id: 'angry', label: 'Fâché', emojiFace: 'angry', isCorrect: true },
      { id: 'happy', label: 'Content', emojiFace: 'happy', isCorrect: false },
      { id: 'sad', label: 'Triste', emojiFace: 'sad', isCorrect: false },
    ],
    successMessage: 'C’est ça ! Léo est fâché et ne veut pas prêter.',
  },
  {
    id: 3,
    prompt: 'Mia pleure dans son coin. Que peut faire Léo pour l’aider ?',
    character: 'leo',
    mood: 'kind',
    options: [
      { id: 'share', label: 'Partager le wagon', emojiFace: 'kind', isCorrect: true },
      { id: 'push', label: 'Pousser encore', emojiFace: 'angry', isCorrect: false },
    ],
    successMessage: 'Bravo ! Partager et dire pardon rend le jeu joyeux !',
  },
  {
    id: 4,
    prompt: 'Léo et Mia jouent ensemble au train ! Comment sont-ils ?',
    character: 'mia',
    mood: 'happy',
    options: [
      { id: 'sad', label: 'Tristes', emojiFace: 'sad', isCorrect: false },
      { id: 'happy', label: 'Très contents !', emojiFace: 'happy', isCorrect: true },
    ],
    successMessage: 'Oui ! C’est tellement plus rigolo à deux !',
  },
];

function MiniFaceIcon({ face }: { face: 'happy' | 'sad' | 'angry' | 'kind' }) {
  return (
    <svg viewBox="0 0 60 60" className="w-14 h-14 shrink-0">
      <circle cx="30" cy="30" r="26" fill="#FFE7BA" stroke="#D8A74A" strokeWidth="2.5" />
      <circle cx="21" cy="24" r="3" fill="#2B2520" />
      <circle cx="39" cy="24" r="3" fill="#2B2520" />
      {face === 'happy' && (
        <path d="M 19 34 Q 30 46 41 34" fill="none" stroke="#C53030" strokeWidth="3.5" strokeLinecap="round" />
      )}
      {face === 'sad' && (
        <g>
          <path d="M 20 40 Q 30 33 40 40" fill="none" stroke="#2B6CB0" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 41 28 C 41 28, 45 34, 41 37 C 37 34, 41 28, 41 28 Z" fill="#63B3ED" />
        </g>
      )}
      {face === 'angry' && (
        <g>
          <line x1="15" y1="16" x2="25" y2="20" stroke="#A82317" strokeWidth="3" strokeLinecap="round" />
          <line x1="45" y1="16" x2="35" y2="20" stroke="#A82317" strokeWidth="3" strokeLinecap="round" />
          <path d="M 20 40 Q 30 34 40 40" fill="none" stroke="#A82317" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
      {face === 'kind' && (
        <g>
          <path d="M 20 35 Q 30 43 40 35" fill="none" stroke="#2F855A" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M 46 16 C 46 16, 40 12, 40 8 C 40 6, 42 5, 44 5 C 45 5, 46 6, 46 7 C 46 6, 47 5, 48 5 C 50 5, 52 6, 52 8 C 52 12, 46 16, 46 16 Z"
            fill="#E05A47"
          />
        </g>
      )}
    </svg>
  );
}

export function EmotionsGame() {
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

  const nextQuestion = () => {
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
          Bravo ! Tu connais bien les émotions !
        </h3>
        <p className="text-base sm:text-lg text-[#2B2520] max-w-md mx-auto">
          Comprendre quand un ami est triste aide à devenir gentil comme Léo et Mia.
        </p>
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
      {/* Progress indicator */}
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

      {/* Character illustration + question */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#F5EFE3] rounded-3xl p-5 border-2 border-[#E6D5B8]">
        <div className="md:col-span-4 flex justify-center bg-[#FFFDF9] rounded-2xl p-4 border border-[#E6D5B8]">
          <svg viewBox="0 0 130 195" className="w-32 h-44">
            <g transform="translate(10, 5)">
              {current.character === 'mia' ? (
                <MiaCharacter
                  mood={current.mood === 'crying' ? 'crying' : 'happy'}
                  tearVisible={current.mood === 'crying'}
                />
              ) : (
                <LeoCharacter
                  mood={current.mood === 'angry' ? 'angry' : 'kind'}
                  holdingYellowWagon={current.mood === 'kind'}
                />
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
              const isChosenCorrect = solved && opt.isCorrect;

              return (
                <motion.button
                  key={opt.id}
                  type="button"
                  onClick={() => handleAnswer(opt.id, opt.isCorrect)}
                  animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                  whileTap={!solved ? { scale: 0.96 } : undefined}
                  className={`min-h-[84px] rounded-2xl p-3 border-2 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                    isChosenCorrect
                      ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                      : 'bg-white border-[#E6D5B8] hover:border-[#C5A070] text-[#2B2520]'
                  }`}
                >
                  <MiniFaceIcon face={opt.emojiFace} />
                  <span className="font-display font-bold text-base sm:text-lg leading-tight">
                    {opt.label}
                  </span>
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
                <span>{current.successMessage}</span>
              </div>
              <button
                type="button"
                onClick={nextQuestion}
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
