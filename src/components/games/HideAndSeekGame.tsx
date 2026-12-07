import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw, Trees } from 'lucide-react';
import {
  ForestRock,
  GaspardFox,
  LilaDoe,
  YellowBush,
} from '../illustrations/ForestAssets';

type SpotId = 'bush' | 'rock' | 'tree';

interface HideRound {
  id: number;
  prompt: string;
  hider: 'gaspard' | 'lila';
  answer: SpotId;
  success: string;
}

const ROUNDS: HideRound[] = [
  {
    id: 1,
    prompt: 'Un, deux, trois ! Où se cache Gaspard le petit renard ? (Derrière le gros buisson jaune !)',
    hider: 'gaspard',
    answer: 'bush',
    success: 'Trouvé ! Gaspard était caché derrière le buisson jaune !',
  },
  {
    id: 2,
    prompt: 'Maintenant, Lila la petite biche se cache près du grand arbre. Touche le grand arbre !',
    hider: 'lila',
    answer: 'tree',
    success: 'Bravo ! Lila faisait coucou derrière le grand arbre !',
  },
  {
    id: 3,
    prompt: 'Gaspard adore grimper et se cacher derrière un gros rocher. Où est-il ?',
    hider: 'gaspard',
    answer: 'rock',
    success: 'Coucou ! Gaspard te regarde derrière le gros rocher !',
  },
  {
    id: 4,
    prompt: 'Lila joue à cache-cache derrière le buisson jaune fleuri. Touche le bon buisson !',
    hider: 'lila',
    answer: 'bush',
    success: 'Super ! Tu as trouvé Lila dans le buisson jaune !',
  },
];

export function HideAndSeekGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [shakeSpot, setShakeSpot] = useState<SpotId | null>(null);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];

  const handlePickSpot = (spot: SpotId) => {
    if (solved) return;
    if (spot === current.answer) {
      setSolved(true);
    } else {
      setShakeSpot(spot);
      setTimeout(() => setShakeSpot(null), 450);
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
        <div className="w-16 h-16 rounded-2xl bg-[#D97724] text-white flex items-center justify-center mx-auto">
          <Trees className="w-8 h-8" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#236644]">
          Bravo ! Tu es un champion de cache-cache avec Gaspard et Lila !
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-[#6B5A4E]">
            Cachette {roundIdx + 1} sur {ROUNDS.length}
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

      {/* 3 Large Tactile Hiding Spots */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Spot 1: Grand Arbre */}
        <motion.button
          type="button"
          onClick={() => handlePickSpot('tree')}
          animate={shakeSpot === 'tree' ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
          whileTap={!solved ? { scale: 0.97 } : undefined}
          className={`rounded-3xl p-4 border-2 flex flex-col items-center justify-between gap-3 transition-colors cursor-pointer ${
            solved && current.answer === 'tree'
              ? 'bg-[#F0FFF4] border-[#2F855A]'
              : 'bg-[#EDF9F1] border-[#C6E9CE] hover:border-[#2F855A]'
          }`}
        >
          <svg viewBox="0 0 180 155" className="w-40 h-36">
            {solved && current.answer === 'tree' && (
              <g transform="translate(86, 36) scale(0.72)">
                <motion.g initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                  {current.hider === 'gaspard' ? (
                    <GaspardFox mood="happy" facing="right" />
                  ) : (
                    <LilaDoe mood="laughing" facing="right" />
                  )}
                </motion.g>
              </g>
            )}
            <g transform="translate(36, 10)">
              <rect x="34" y="75" width="24" height="62" rx="6" fill="#8D5B3A" stroke="#633D24" strokeWidth="2.5" />
              <circle cx="24" cy="56" r="28" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
              <circle cx="68" cy="56" r="28" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
              <circle cx="46" cy="34" r="32" fill="#38A169" stroke="#1E5C3D" strokeWidth="2.5" />
              <circle cx="46" cy="52" r="26" fill="#48BB78" />
            </g>
          </svg>
          <span className="font-display font-bold text-lg text-[#2B2520]">Le grand arbre</span>
        </motion.button>

        {/* Spot 2: Buisson Jaune */}
        <motion.button
          type="button"
          onClick={() => handlePickSpot('bush')}
          animate={shakeSpot === 'bush' ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
          whileTap={!solved ? { scale: 0.97 } : undefined}
          className={`rounded-3xl p-4 border-2 flex flex-col items-center justify-between gap-3 transition-colors cursor-pointer ${
            solved && current.answer === 'bush'
              ? 'bg-[#F0FFF4] border-[#2F855A]'
              : 'bg-[#FFFDF2] border-[#FDE08D] hover:border-[#D97724]'
          }`}
        >
          <svg viewBox="0 0 180 155" className="w-40 h-36">
            {solved && current.answer === 'bush' && (
              <g transform="translate(50, 12) scale(0.72)">
                <motion.g initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                  {current.hider === 'gaspard' ? (
                    <GaspardFox mood="happy" facing="right" />
                  ) : (
                    <LilaDoe mood="laughing" facing="left" />
                  )}
                </motion.g>
              </g>
            )}
            <g transform="translate(90, 102)">
              <YellowBush scale={0.78} />
            </g>
          </svg>
          <span className="font-display font-bold text-lg text-[#2B2520]">Le buisson jaune</span>
        </motion.button>

        {/* Spot 3: Gros Rocher */}
        <motion.button
          type="button"
          onClick={() => handlePickSpot('rock')}
          animate={shakeSpot === 'rock' ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
          whileTap={!solved ? { scale: 0.97 } : undefined}
          className={`rounded-3xl p-4 border-2 flex flex-col items-center justify-between gap-3 transition-colors cursor-pointer ${
            solved && current.answer === 'rock'
              ? 'bg-[#F0FFF4] border-[#2F855A]'
              : 'bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#64748B]'
          }`}
        >
          <svg viewBox="0 0 180 155" className="w-40 h-36">
            {solved && current.answer === 'rock' && (
              <g transform="translate(50, 18) scale(0.72)">
                <motion.g initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                  {current.hider === 'gaspard' ? (
                    <GaspardFox mood="happy" facing="left" />
                  ) : (
                    <LilaDoe mood="laughing" facing="right" />
                  )}
                </motion.g>
              </g>
            )}
            <g transform="translate(90, 112)">
              <ForestRock scale={1.15} variant="tall" />
            </g>
          </svg>
          <span className="font-display font-bold text-lg text-[#2B2520]">Le gros rocher</span>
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
