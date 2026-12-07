import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, CircleDot, RotateCcw } from 'lucide-react';
import { BallCrate, YellowBlueBall } from '../illustrations/SlideBridgeAssets';

interface SortRound {
  id: number;
  target: 'yellow' | 'blue';
  prompt: string;
  success: string;
}

const ROUNDS: SortRound[] = [
  {
    id: 1,
    target: 'yellow',
    prompt: 'Aide Noa à ramasser la balle JAUNE pour la remettre dans la caisse !',
    success: 'Bravo ! La balle jaune est bien rangée dans la caisse !',
  },
  {
    id: 2,
    target: 'blue',
    prompt: 'Maintenant, touche la balle BLEUE dans l’herbe !',
    success: 'Super ! Tu as ramassé la balle bleue avec Noa !',
  },
  {
    id: 3,
    target: 'yellow',
    prompt: 'Encore une balle JAUNE qui a roulé près du chemin ! Touche-la !',
    success: 'Oui ! Et hop, dans la caisse !',
  },
  {
    id: 4,
    target: 'blue',
    prompt: 'La dernière balle BLEUE pour jouer au toboggan ! Laquelle est bleue ?',
    success: 'Génial ! Toutes les balles jaunes et bleues sont prêtes !',
  },
];

export function SortBallsGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeColor, setShakeColor] = useState<'yellow' | 'blue' | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];
  const yellowFirst = roundIdx % 2 === 0;

  const handlePick = (color: 'yellow' | 'blue') => {
    if (solved) return;
    if (color === current.target) {
      setSolved(true);
    } else {
      setShakeColor(color);
      setTimeout(() => setShakeColor(null), 450);
    }
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setSolved(false);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setSolved(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#0F766E] text-white flex items-center justify-center mx-auto">
          <CircleDot className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#236644]">
          Bravo ! Tu as aidé Noa et Théo à ramasser toutes les balles !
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

  const choices: ('yellow' | 'blue')[] = yellowFirst ? ['yellow', 'blue'] : ['blue', 'yellow'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-[#6B5A4E]">
            Balle {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520] text-balance">
            {current.prompt}
          </h3>
        </div>
        <button
          type="button"
          onClick={restart}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#D8C7AE] text-[#2B2520] text-sm font-medium flex items-center gap-2 hover:bg-[#FAF6EE] shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Recommencer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#F5EFE3] rounded-3xl p-5 border-2 border-[#E6D5B8]">
        <div className="md:col-span-4 flex justify-center bg-[#EAF6FD] rounded-2xl p-4 border border-[#BFDBFE]">
          <svg viewBox="0 0 180 140" className="w-44 h-36">
            <g transform="translate(90, 92)">
              <BallCrate ballsCount={roundIdx + (solved ? 2 : 1)} />
            </g>
          </svg>
        </div>

        <div className="md:col-span-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {choices.map((color) => {
              const isShaking = shakeColor === color;
              const isChosen = solved && color === current.target;
              const label = color === 'yellow' ? 'Balle jaune' : 'Balle bleue';

              return (
                <motion.button
                  key={color}
                  type="button"
                  onClick={() => handlePick(color)}
                  animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
                  whileTap={!solved ? { scale: 0.96 } : undefined}
                  className={`min-h-[112px] rounded-2xl p-4 border-2 flex items-center justify-center gap-4 transition-colors cursor-pointer ${
                    isChosen
                      ? 'bg-[#F0FFF4] border-[#2F855A] text-[#236644]'
                      : 'bg-white border-[#E6D5B8] hover:border-[#0F766E] text-[#2B2520]'
                  }`}
                >
                  <svg viewBox="-26 -26 52 52" className="w-16 h-16 shrink-0">
                    <YellowBlueBall color={color} scale={1.1} />
                  </svg>
                  <span className="font-display font-bold text-xl">{label}</span>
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
                {roundIdx + 1 < ROUNDS.length ? 'Suivant' : 'Terminer'}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
