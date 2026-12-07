import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Heart, RotateCcw } from 'lucide-react';
import { SamiCharacter, TeacherCharacter, TomCharacter } from '../illustrations/SamiAssets';

interface SamiQuestion {
  id: number;
  prompt: string;
  who: 'sami' | 'teacher' | 'tom';
  mood: 'shy_red' | 'proud' | 'smiling' | 'sorry' | 'happy';
  options: { id: string; label: string; correct: boolean }[];
  success: string;
}

const QUESTIONS: SamiQuestion[] = [
  {
    id: 1,
    prompt: 'Sami baisse la tête et ses joues deviennent toutes rouges. Comment se sent Sami ?',
    who: 'sami',
    mood: 'shy_red',
    options: [
      { id: 'shy', label: 'Triste et gêné', correct: true },
      { id: 'laugh', label: 'Très rigolo', correct: false },
    ],
    success: 'Oui ! Sami a de la peine quand on se moque de ses chaussures.',
  },
  {
    id: 2,
    prompt: 'La maîtresse s’approche et écoute Sami calmement. Comment est la maîtresse ?',
    who: 'teacher',
    mood: 'proud',
    options: [
      { id: 'kind', label: 'Douce et attentive', correct: true },
      { id: 'angry', label: 'Fâchée', correct: false },
    ],
    success: 'Bravo ! Écouter calmement aide chacun à s’exprimer.',
  },
  {
    id: 3,
    prompt: 'Tom dit pardon et montre ses chaussettes dinosaures. Que fait Tom ?',
    who: 'tom',
    mood: 'happy',
    options: [
      { id: 'mean', label: 'Il se moque encore', correct: false },
      { id: 'friendly', label: 'Il devient gentil', correct: true },
    ],
    success: 'Exactement ! Tom comprend que les couleurs de Sami sont jolies.',
  },
  {
    id: 4,
    prompt: 'À la fin, chacun montre ce qui le rend différent. Comment est toute la classe ?',
    who: 'sami',
    mood: 'smiling',
    options: [
      { id: 'happy', label: 'Contente ensemble !', correct: true },
      { id: 'sad', label: 'Triste', correct: false },
    ],
    success: 'Oui ! Nos différences rendent la classe si jolie !',
  },
];

export function SamiEmotionsGame() {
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
          Bravo ! Tu comprends bien les sentiments des autres !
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
          {current.who === 'teacher' ? (
            <svg viewBox="0 0 135 250" className="w-32 h-44">
              <g transform="translate(10, 5)">
                <TeacherCharacter facing="right" />
              </g>
            </svg>
          ) : (
            <svg viewBox="0 0 130 195" className="w-32 h-44">
              <g transform="translate(10, 5)">
                {current.who === 'sami' ? (
                  <SamiCharacter
                    mood={current.mood === 'shy_red' ? 'shy_red' : 'smiling'}
                    hideFeet={current.mood === 'shy_red'}
                  />
                ) : (
                  <TomCharacter mood="happy" facing="right" showDinoSocks />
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
                      : 'bg-white border-[#E6D5B8] hover:border-[#2B6CB0] text-[#2B2520]'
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
