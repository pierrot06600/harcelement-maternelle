import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw, Hand, Smile } from 'lucide-react';
import { NoeCharacter, RedStopSign, ZoeCharacter } from '../illustrations/PlaygroundAssets';

interface SituationItem {
  id: number;
  prompt: string;
  zoeMood: 'laughing' | 'hands_out' | 'angry_stop' | 'happy';
  showStopSign?: boolean;
  answer: 'play' | 'stop';
  feedback: string;
}

const SITUATIONS: SituationItem[] = [
  {
    id: 1,
    prompt: 'Zoé éclate de rire : « Hi hi hi, c’est rigolo ! » Que fait-on ?',
    zoeMood: 'laughing',
    answer: 'play',
    feedback: 'Oui ! Zoé rigole et aime jouer aux chatouilles.',
  },
  {
    id: 2,
    prompt: 'Zoé met ses mains devant elle : « Stop Noé ! Arrête ! » Que fait-on ?',
    zoeMood: 'hands_out',
    answer: 'stop',
    feedback: 'Bravo ! Quand un ami dit stop, on s’arrête tout de suite.',
  },
  {
    id: 3,
    prompt: 'Zoé tend sa main comme un panneau rouge : « C’est STOP ! » Que fait-on ?',
    zoeMood: 'angry_stop',
    showStopSign: true,
    answer: 'stop',
    feedback: 'Exactement ! Le panneau rouge veut dire STOP !',
  },
  {
    id: 4,
    prompt: 'Zoé sourit : « On va jouer au ballon rouge maintenant ? » Que fait-on ?',
    zoeMood: 'happy',
    answer: 'play',
    feedback: 'Super ! Tous les deux ont envie de jouer au ballon ensemble.',
  },
];

export function StopOrPlayGame() {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeChoice, setShakeChoice] = useState<'play' | 'stop' | null>(null);
  const [finished, setFinished] = useState(false);

  const current = SITUATIONS[idx];

  const handlePick = (choice: 'play' | 'stop') => {
    if (solved) return;
    if (choice === current.answer) {
      setSolved(true);
    } else {
      setShakeChoice(choice);
      setTimeout(() => setShakeChoice(null), 450);
    }
  };

  const next = () => {
    if (idx + 1 < SITUATIONS.length) {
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
          Bravo ! Tu sais très bien écouter tes amis !
        </h3>
        <p className="text-base sm:text-lg text-[#2B2520] max-w-md mx-auto">
          Quand quelqu’un dit STOP, on s’arrête. Et on peut choisir un autre jeu ensemble !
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
      <div className="flex items-center justify-between text-sm font-medium text-[#6B5A4E]">
        <span>Situation {idx + 1} sur {SITUATIONS.length}</span>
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
        <div className="md:col-span-5 flex justify-center bg-[#FFFDF9] rounded-2xl p-4 border border-[#E6D5B8]">
          <svg viewBox="0 0 240 195" className="w-56 h-44">
            <g transform="translate(15, 5)">
              <NoeCharacter mood={solved && current.answer === 'stop' ? 'stopped' : 'playful'} />
            </g>
            <g transform="translate(120, 5)">
              <ZoeCharacter mood={current.zoeMood} facing="left" />
            </g>
            {current.showStopSign && (
              <g transform="translate(115, 70)">
                <RedStopSign scale={0.58} />
              </g>
            )}
          </svg>
        </div>

        <div className="md:col-span-7 space-y-5">
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520] text-balance">
            {current.prompt}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.button
              type="button"
              onClick={() => handlePick('play')}
              animate={shakeChoice === 'play' ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.96 } : undefined}
              className={`min-h-[88px] rounded-2xl p-4 border-2 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                solved && current.answer === 'play'
                  ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                  : 'bg-white border-[#E6D5B8] hover:border-[#2F855A] text-[#2B2520]'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-[#2F855A] text-white flex items-center justify-center shrink-0">
                <Smile className="w-7 h-7" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">Oui, on joue !</div>
                <div className="text-xs text-[#6B5A4E]">Tout le monde s’amuse</div>
              </div>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => handlePick('stop')}
              animate={shakeChoice === 'stop' ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.96 } : undefined}
              className={`min-h-[88px] rounded-2xl p-4 border-2 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                solved && current.answer === 'stop'
                  ? 'bg-[#FFF5F5] border-[#D93829] text-[#A82317]'
                  : 'bg-white border-[#E6D5B8] hover:border-[#D93829] text-[#2B2520]'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-[#D93829] text-white flex items-center justify-center shrink-0">
                <Hand className="w-7 h-7" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">STOP ! On arrête</div>
                <div className="text-xs text-[#6B5A4E]">On écoute son ami</div>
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
                {idx + 1 < SITUATIONS.length ? 'Suivant' : 'Terminer'}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
