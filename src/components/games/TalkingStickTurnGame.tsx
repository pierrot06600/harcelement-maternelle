import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle, RotateCcw } from 'lucide-react';
import {
  AnaisCharacter,
  LucasCharacter,
  PaulCharacter,
} from '../illustrations/TalkingStickAssets';

type KidId = 'paul' | 'lucas' | 'anais';

interface TurnRound {
  id: number;
  holder: KidId;
  prompt: string;
  success: string;
}

const ROUNDS: TurnRound[] = [
  {
    id: 1,
    holder: 'lucas',
    prompt: 'Regarde bien qui tient le bâton de parole de la petite taupe. À qui est-ce le tour de parler ?',
    success: 'Bravo ! C’est Lucas qui tient le bâton : il raconte son tour de vélo avec papa !',
  },
  {
    id: 2,
    holder: 'anais',
    prompt: 'Lucas a passé le bâton de parole ! Qui a le droit de parler maintenant ?',
    success: 'Oui ! C’est au tour d’Anaïs de parler de sa glace à la fraise !',
  },
  {
    id: 3,
    holder: 'paul',
    prompt: 'Chacun reçoit le bâton à son tour ! Touche l’ami qui tient la petite taupe maintenant.',
    success: 'Super ! C’est Paul qui tient le bâton de parole, et les autres écoutent !',
  },
  {
    id: 4,
    holder: 'lucas',
    prompt: 'Encore un tour ! Qui tient le bâton de parole sur le tapis ?',
    success: 'Génial ! Quand on écoute chacun son tour, personne n’est oublié !',
  },
];

export function TalkingStickTurnGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeKid, setShakeKid] = useState<KidId | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];

  const handlePick = (kid: KidId) => {
    if (solved) return;
    if (kid === current.holder) {
      setSolved(true);
    } else {
      setShakeKid(kid);
      setTimeout(() => setShakeKid(null), 450);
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
      <div className="bg-[#F5F3FF] border-2 border-[#DDD6FE] rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#5B21B6] text-white flex items-center justify-center mx-auto">
          <MessageCircle className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#4C1D95]">
          Bravo ! Tu sais passer le bâton de parole et écouter chacun son tour !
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-[#6B5A4E]">
            Tour {roundIdx + 1} sur {ROUNDS.length}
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

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {(['paul', 'lucas', 'anais'] as KidId[]).map((kid) => {
          const holdsStick = current.holder === kid;
          const isShaking = shakeKid === kid;
          const isChosen = solved && holdsStick;
          const label = kid === 'paul' ? 'Paul' : kid === 'lucas' ? 'Lucas' : 'Anaïs';

          return (
            <motion.button
              key={kid}
              type="button"
              onClick={() => handlePick(kid)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.97 } : undefined}
              className={`rounded-3xl p-4 border-2 flex flex-col items-center justify-between gap-3 transition-colors cursor-pointer ${
                isChosen
                  ? 'bg-[#F0FFF4] border-[#2F855A]'
                  : 'bg-[#EDE9FE]/55 border-[#DDD6FE] hover:border-[#5B21B6]'
              }`}
            >
              <svg viewBox="0 0 135 170" className="w-36 h-40">
                <g transform="translate(8, 8)">
                  {kid === 'paul' && (
                    <PaulCharacter
                      mood={holdsStick ? 'talking' : 'listening'}
                      facing="right"
                      holdingStick={holdsStick}
                      holdingStar={!holdsStick}
                    />
                  )}
                  {kid === 'lucas' && (
                    <LucasCharacter
                      mood={holdsStick ? 'talking' : 'listening'}
                      facing="right"
                      holdingStick={holdsStick}
                      holdingStar={!holdsStick}
                    />
                  )}
                  {kid === 'anais' && (
                    <AnaisCharacter
                      mood={holdsStick ? 'talking' : 'listening'}
                      facing="right"
                      holdingStick={holdsStick}
                      holdingStar={!holdsStick}
                    />
                  )}
                </g>
              </svg>
              <span className="font-display font-bold text-xl text-[#2B2520]">{label}</span>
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
  );
}
