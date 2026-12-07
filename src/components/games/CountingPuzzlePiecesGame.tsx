import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';
import { PuzzlePiece } from '../illustrations/RabbitSecretAssets';

const ROUNDS = [2, 4, 1, 5, 3];
const PIECE_COLORS = ['#D93829', '#F5B82E', '#3B82C4', '#2F855A', '#BE185D'];

export function CountingPuzzlePiecesGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [placedPieces, setPlacedPieces] = useState<number[]>([]);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const targetCount = ROUNDS[roundIdx];
  const solved = placedPieces.length === targetCount;

  const handleTapTrayPiece = (pieceId: number) => {
    if (solved) return;
    if (placedPieces.includes(pieceId)) {
      setPlacedPieces((prev) => prev.filter((id) => id !== pieceId));
      return;
    }
    if (placedPieces.length >= targetCount) {
      setShakeIdx(pieceId);
      setTimeout(() => setShakeIdx(null), 450);
      return;
    }
    setPlacedPieces((prev) => [...prev, pieceId]);
  };

  const next = () => {
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((r) => r + 1);
      setPlacedPieces([]);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setRoundIdx(0);
    setPlacedPieces([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-[#FDF2F8] border-2 border-[#FBCFE8] rounded-3xl p-8 text-center space-y-5">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#9D174D]">
          Bravo ! Tu as complété tous les puzzles en bois jusqu’à 5 !
        </h3>
        <button
          type="button"
          onClick={restart}
          className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#BE185D] text-white font-display font-bold text-lg inline-flex items-center gap-2 hover:bg-[#9D174D] active:scale-95 transition-transform cursor-pointer"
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
            Puzzle {roundIdx + 1} sur {ROUNDS.length}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Pose exactement <span className="text-[#BE185D] tabular-nums">{targetCount}</span>{' '}
            {targetCount === 1 ? 'pièce en bois' : 'pièces en bois'} dans le cadre !
          </h3>
          <p className="text-sm text-[#6B5A4E]">
            Touche les pièces en dessous pour remplir tous les emplacements du puzzle.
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

      {/* Wooden Puzzle Board with Target Slots */}
      <div className="w-full rounded-3xl bg-[#A8E1B4]/55 border-2 border-[#74C686] p-4 overflow-hidden">
        <svg viewBox="0 0 760 175" className="w-full h-auto block">
          {/* Wooden Frame */}
          <rect x="40" y="18" width="680" height="138" rx="20" fill="#D4A373" stroke="#7C4D2B" strokeWidth="4" />
          <rect x="56" y="32" width="648" height="110" rx="14" fill="#F5E6CE" stroke="#A67B5B" strokeWidth="2.5" />

          {Array.from({ length: targetCount }, (_, slotIdx) => {
            const spacing = 122;
            const startX = 380 - ((targetCount - 1) * spacing) / 2;
            const cx = startX + slotIdx * spacing;
            const pieceId = placedPieces[slotIdx];
            const isFilled = pieceId !== undefined;

            return (
              <g key={`slot-${roundIdx}-${slotIdx}`} transform={`translate(${cx}, 88)`}>
                <rect
                  x="-34"
                  y="-34"
                  width="68"
                  height="68"
                  rx="12"
                  fill="#EAD5B5"
                  stroke="#A67B5B"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                {!isFilled ? (
                  <text
                    x="0"
                    y="8"
                    textAnchor="middle"
                    fill="#8D6E63"
                    fontSize="22"
                    fontWeight="800"
                    fontFamily="Bricolage Grotesque, sans-serif"
                  >
                    {slotIdx + 1}
                  </text>
                ) : (
                  <motion.g
                    initial={{ scale: 0.4, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    onClick={() => handleTapTrayPiece(pieceId)}
                    className="cursor-pointer"
                  >
                    <PuzzlePiece color={PIECE_COLORS[pieceId]} scale={1.18} />
                  </motion.g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Loose Wooden Pieces Tray */}
      <div className="grid grid-cols-5 gap-2.5 sm:gap-4">
        {PIECE_COLORS.map((color, id) => {
          const isPlaced = placedPieces.includes(id);
          const isShaking = shakeIdx === id;
          return (
            <motion.button
              key={id}
              type="button"
              onClick={() => handleTapTrayPiece(id)}
              animate={isShaking ? { x: [-5, 5, -4, 4, 0] } : { x: 0 }}
              whileTap={!solved ? { scale: 0.94 } : undefined}
              className={`min-h-[96px] rounded-2xl p-2 sm:p-3 border-2 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isPlaced
                  ? 'bg-[#F0FFF4] border-[#2F855A] opacity-55'
                  : 'bg-white border-[#E6D5B8] hover:border-[#BE185D]'
              }`}
            >
              <svg viewBox="-36 -36 72 72" className="w-12 h-12 sm:w-14 sm:h-14">
                <PuzzlePiece color={color} scale={1.1} />
              </svg>
              <span className="text-xs font-display font-bold text-[#2B2520]">
                {isPlaced ? 'Posée' : 'Poser'}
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
          <div className="flex items-center gap-3 text-[#236644] font-bold text-lg">
            <Check className="w-6 h-6 shrink-0" />
            <span>
              Super ! Le puzzle de Petit Lapin a bien {targetCount}{' '}
              {targetCount === 1 ? 'pièce en bois' : 'pièces en bois'} !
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
