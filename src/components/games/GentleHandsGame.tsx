import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Hand, Heart, RotateCcw } from 'lucide-react';
import { JulesCharacter, MilaHandsCharacter } from '../illustrations/MilaHandsAssets';

interface HandAction {
  id: number;
  prompt: string;
  answer: 'gentle' | 'rough';
  feedback: string;
}

const ITEMS: HandAction[] = [
  {
    id: 1,
    prompt: 'Jules demande : « Est-ce que je peux jouer avec le tricératops après toi ? »',
    answer: 'gentle',
    feedback: 'Oui ! Demander avec des mots doux, c’est gentil et calme.',
  },
  {
    id: 2,
    prompt: 'Jules donne une tape sur la main de Mila pour prendre le jouet : Paf !',
    answer: 'rough',
    feedback: 'Oui, c’est un geste brusque qui fait mal. Les mains ne servent pas à taper.',
  },
  {
    id: 3,
    prompt: 'La maîtresse pose une main douce sur l’épaule pour aider.',
    answer: 'gentle',
    feedback: 'Bravo ! Les mains servent à rassurer, caresser et aider.',
  },
  {
    id: 4,
    prompt: 'Pousser un ami pour passer devant lui dans le couloir.',
    answer: 'rough',
    feedback: 'Exactement, pousser est un geste brusque qui peut faire bobo.',
  },
];

export function GentleHandsGame() {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeChoice, setShakeChoice] = useState<'gentle' | 'rough' | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ITEMS[idx];

  const handlePick = (choice: 'gentle' | 'rough') => {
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
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#236644]">
          Bravo ! Tu sais garder des mains toutes douces !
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
        <span>Situation {idx + 1} sur {ITEMS.length}</span>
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
          <svg viewBox="0 0 220 195" className="w-48 h-40">
            <g transform="translate(8, 5)">
              <JulesCharacter mood={current.answer === 'gentle' ? 'patient' : 'grabbing'} facing="right" />
            </g>
            <g transform="translate(105, 5)">
              <MilaHandsCharacter
                mood={current.answer === 'gentle' ? 'happy' : 'hurt_hand'}
                facing="left"
                redHand={current.answer === 'rough'}
              />
            </g>
          </svg>
        </div>

        <div className="md:col-span-8 space-y-5">
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520] text-balance">
            {current.prompt}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.button
              type="button"
              onClick={() => handlePick('gentle')}
              animate={shakeChoice === 'gentle' ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.96 } : undefined}
              className={`min-h-[88px] rounded-2xl p-4 border-2 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                solved && current.answer === 'gentle'
                  ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                  : 'bg-white border-[#E6D5B8] hover:border-[#2F855A] text-[#2B2520]'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-[#2F855A] text-white flex items-center justify-center shrink-0">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">Main douce</div>
                <div className="text-xs text-[#6B5A4E]">Aider et jouer gentiment</div>
              </div>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => handlePick('rough')}
              animate={shakeChoice === 'rough' ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.96 } : undefined}
              className={`min-h-[88px] rounded-2xl p-4 border-2 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                solved && current.answer === 'rough'
                  ? 'bg-[#FFF5F5] border-[#D93829] text-[#A82317]'
                  : 'bg-white border-[#E6D5B8] hover:border-[#D93829] text-[#2B2520]'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-[#D93829] text-white flex items-center justify-center shrink-0">
                <Hand className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">Geste brusque</div>
                <div className="text-xs text-[#6B5A4E]">Ça fait mal aux amis</div>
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
    </div>
  );
}
