import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Play, RotateCcw } from 'lucide-react';
import { YellowBlueBall } from '../illustrations/SlideBridgeAssets';

const ROUNDS = [3, 5, 2, 4, 1];

export function CountingBallsCrateGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [launchedCount, setLaunchedCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const targetCount = ROUNDS[roundIdx];
  const solved = launchedCount === targetCount;

  const launchBall = () => {
    if (solved || launchedCount >= targetCount) return;
    setLaunchedCount((c) => c + 1);
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setLaunchedCount(0);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setLaunchedCount(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#ECFDF5] border-2 border-[#6EE7B7] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F766E]">
          Youpi ! Toutes les balles ont glissé sur le toboggan jusqu’à 5 !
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
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-[#6B5A4E]">
            Glissade {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Fais glisser exactement <span className="text-[#0F766E] tabular-nums">{targetCount}</span>{' '}
            {targetCount === 1 ? 'balle' : 'balles'} sur le toboggan !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            Touche le toboggan ou le gros bouton pour lancer chaque balle dans l’herbe.
          </p>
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

      {/* Interactive Playground Slide */}
      <div className="w-full rounded-3xl bg-[#D1FAE5]/65 border-2 border-[#6EE7B7] p-4 overflow-hidden space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 px-2">
          <div className="inline-flex items-center gap-3 bg-white border-2 border-[#6EE7B7] rounded-2xl px-4 py-2">
            <span className="font-display font-extrabold text-2xl text-[#0F766E] tabular-nums">
              {launchedCount} / {targetCount}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: targetCount }, (_, i) => (
                <span
                  key={i}
                  className={`w-3.5 h-3.5 rounded-full border-2 ${
                    i < launchedCount
                      ? i % 2 === 0
                        ? 'bg-[#FACC15] border-[#B45309]'
                        : 'bg-[#3B82C4] border-[#1E4E8C]'
                      : 'bg-[#F8FAFC] border-[#CBD5E1]'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={launchBall}
            disabled={solved}
            className="min-h-[52px] px-6 py-2.5 rounded-2xl bg-[#0F766E] text-white font-display font-bold text-base inline-flex items-center gap-2 hover:bg-[#115E59] disabled:opacity-45 active:scale-95 transition-transform cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            Lancer une balle
          </button>
        </div>

        <svg
          viewBox="0 0 760 220"
          className="w-full h-auto block cursor-pointer"
          onClick={launchBall}
        >
          {/* Park grass */}
          <rect x="0" y="160" width="760" height="60" rx="16" fill="#95D5A2" />

          {/* Slide ladder & platform on the right */}
          <g transform="translate(520, 26)">
            <line x1="120" y1="36" x2="145" y2="150" stroke="#8D5B3A" strokeWidth="7" strokeLinecap="round" />
            <line x1="148" y1="36" x2="173" y2="150" stroke="#8D5B3A" strokeWidth="7" strokeLinecap="round" />
            <line x1="126" y1="68" x2="152" y2="68" stroke="#F5B82E" strokeWidth="5" strokeLinecap="round" />
            <line x1="133" y1="100" x2="159" y2="100" stroke="#F5B82E" strokeWidth="5" strokeLinecap="round" />
            <line x1="140" y1="132" x2="166" y2="132" stroke="#F5B82E" strokeWidth="5" strokeLinecap="round" />

            {/* Slide yellow chute going down to left */}
            <path
              d="M 122 36 Q 35 45 -18 142 L -46 142 Q 18 24 128 24 Z"
              fill="#F5B82E"
              stroke="#B45309"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <rect x="108" y="22" width="44" height="14" rx="5" fill="#D93829" stroke="#9B2218" strokeWidth="2.5" />
          </g>

          {/* Next ball waiting at the top if not solved */}
          {!solved && (
            <g transform="translate(642, 34)">
              <motion.g
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
              >
                <YellowBlueBall color={launchedCount % 2 === 0 ? 'yellow' : 'blue'} scale={1.05} />
              </motion.g>
            </g>
          )}

          {/* Balls that slid down into the grass landing mat */}
          {Array.from({ length: launchedCount }, (_, i) => {
            const xEnd = 105 + i * 74;
            return (
              <motion.g
                key={`slid-${roundIdx}-${i}`}
                initial={{ x: 642, y: 34 }}
                animate={{ x: xEnd, y: 175 }}
                transition={{ type: 'spring', stiffness: 120, damping: 14 }}
              >
                <YellowBlueBall color={i % 2 === 0 ? 'yellow' : 'blue'} scale={1.15} />
                <circle cx="0" cy="-34" r="15" fill="#FFFDF9" stroke="#0F766E" strokeWidth="2.8" />
                <text
                  x="0"
                  y="-28"
                  textAnchor="middle"
                  fill="#2B2520"
                  fontSize="17"
                  fontWeight="800"
                  fontFamily="Bricolage Grotesque, sans-serif"
                >
                  {i + 1}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {solved && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F0FFF4] border-2 border-[#9AE6B4] rounded-2xl p-4"
        >
          <div className="flex items-center gap-3 text-[#236644] font-bold text-lg">
            <Check className="w-6 h-6 shrink-0" />
            <span>
              Chouette ! Exactement {targetCount} {targetCount === 1 ? 'balle a glissé' : 'balles ont glissé'} sur le toboggan !
            </span>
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
