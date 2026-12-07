import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';
import { HeavyPebble, SoftFeather } from '../illustrations/LouAssets';

interface WordSituation {
  id: number;
  phrase: string;
  answer: 'pebble' | 'feather';
  feedback: string;
}

const ITEMS: WordSituation[] = [
  {
    id: 1,
    phrase: '« Ta tour est nulle ! Elle va tomber ! »',
    answer: 'pebble',
    feedback: 'Oui, ces mots pèsent lourd sur le ventre comme un gros caillou.',
  },
  {
    id: 2,
    phrase: '« Moi, je la trouve super ta tour, Lou ! »',
    answer: 'feather',
    feedback: 'Bravo ! Les mots gentils sont doux comme une petite plume.',
  },
  {
    id: 3,
    phrase: '« On met le cube violet tout en haut ? »',
    answer: 'feather',
    feedback: 'Oui ! Aider un ami répare le cœur tout doucement.',
  },
  {
    id: 4,
    phrase: '« Non ! Va-t’en ! »',
    answer: 'pebble',
    feedback: 'Exactement, ce sont des mots durs qui font de la peine.',
  },
];

export function PebbleOrFeatherGame() {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeChoice, setShakeChoice] = useState<'pebble' | 'feather' | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ITEMS[idx];

  const handlePick = (choice: 'pebble' | 'feather') => {
    if (solved) return;
    if (choice === current.answer) {
      setSolved(true);
    } else {
      setShakeChoice(choice);
      setTimeout(() => setShakeChoice(null), 450);
    }
  };

  const next = () => {
    if (idx + 1 < ITEMS.length) {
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
      <div className="bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#2F855A] text-white flex items-center justify-center mx-auto">
          <Check className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#236644]">
          Bravo ! Tu sais reconnaître les mots doux comme une plume !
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
        <span>Phrase {idx + 1} sur {ITEMS.length}</span>
        <button
          type="button"
          onClick={restart}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#D8C7AE] text-[#2B2520] flex items-center gap-2 hover:bg-[#FAF6EE] cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Recommencer
        </button>
      </div>

      <div className="bg-[#F5EFE3] rounded-3xl p-6 border-2 border-[#E6D5B8] space-y-6">
        <div className="bg-[#FFFDF9] rounded-2xl border border-[#DECBA8] p-5 text-center space-y-2">
          <p className="text-sm font-medium text-[#6B5A4E]">
            Ces mots font-ils l’effet d’un gros caillou ou d’une petite plume ?
          </p>
          <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#2B2520] text-balance">
            {current.phrase}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <motion.button
            type="button"
            onClick={() => handlePick('pebble')}
            animate={shakeChoice === 'pebble' ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
            whileTap={!solved ? { scale: 0.96 } : undefined}
            className={`min-h-[112px] rounded-2xl p-4 border-2 flex items-center gap-4 text-left transition-colors cursor-pointer ${
              solved && current.answer === 'pebble'
                ? 'bg-[#EDF2F7] border-[#4A5568] text-[#2D3748]'
                : 'bg-white border-[#E6D5B8] hover:border-[#64748B] text-[#2B2520]'
            }`}
          >
            <svg viewBox="-50 -40 100 85" className="w-16 h-14 shrink-0">
              <HeavyPebble scale={0.95} />
            </svg>
            <div>
              <div className="font-display font-bold text-lg">Gros caillou</div>
              <div className="text-xs text-[#6B5A4E]">Mots qui pèsent lourd</div>
            </div>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => handlePick('feather')}
            animate={shakeChoice === 'feather' ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
            whileTap={!solved ? { scale: 0.96 } : undefined}
            className={`min-h-[112px] rounded-2xl p-4 border-2 flex items-center gap-4 text-left transition-colors cursor-pointer ${
              solved && current.answer === 'feather'
                ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                : 'bg-white border-[#E6D5B8] hover:border-[#2F855A] text-[#2B2520]'
            }`}
          >
            <svg viewBox="-45 -35 90 70" className="w-16 h-14 shrink-0">
              <SoftFeather scale={1.1} />
            </svg>
            <div>
              <div className="font-display font-bold text-lg">Petite plume</div>
              <div className="text-xs text-[#6B5A4E]">Mots doux qui font du bien</div>
            </div>
          </motion.button>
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
              {idx + 1 < ITEMS.length ? 'Suivant' : 'Terminer'}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
