import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';

interface ItemChoice {
  id: string;
  label: string;
  color: string;
  stroke: string;
  kind: 'shoe' | 'dino-sock';
}

const ITEMS: ItemChoice[] = [
  { id: 'blue-shoe', label: 'Chaussure bleue', color: '#2B6CB0', stroke: '#1E4E8C', kind: 'shoe' },
  { id: 'yellow-shoe', label: 'Chaussure jaune', color: '#F5B82E', stroke: '#C58B12', kind: 'shoe' },
  { id: 'dino-sock', label: 'Chaussette dinosaure', color: '#48BB78', stroke: '#276749', kind: 'dino-sock' },
  { id: 'red-shoe', label: 'Chaussure rouge', color: '#D93829', stroke: '#A82317', kind: 'shoe' },
];

const TARGET_ROUNDS = [
  { targetId: 'blue-shoe', prompt: 'Aide Sami à mettre sa chaussure bleue !' },
  { targetId: 'yellow-shoe', prompt: 'Maintenant, mets la chaussure jaune de Sami !' },
  { targetId: 'dino-sock', prompt: 'Trouve la chaussette avec des dinosaures de Tom !' },
  { targetId: 'red-shoe', prompt: 'Et voici la chaussure rouge pour la salle de motricité !' },
];

function ItemGraphic({ item }: { item: ItemChoice }) {
  if (item.kind === 'dino-sock') {
    return (
      <svg viewBox="0 0 70 60" className="w-16 h-14">
        <rect x="20" y="6" width="22" height="32" rx="6" fill={item.color} stroke={item.stroke} strokeWidth="2.5" />
        <ellipse cx="36" cy="40" rx="18" ry="10" fill={item.color} stroke={item.stroke} strokeWidth="2.5" />
        <polygon points="20,14 12,18 20,22" fill="#F5B82E" />
        <polygon points="20,24 12,28 20,32" fill="#F5B82E" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 70 60" className="w-16 h-14">
      <path
        d="M 14 26 L 34 26 L 40 36 L 56 38 C 60 39 60 48 54 48 L 14 48 Z"
        fill={item.color}
        stroke={item.stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="14" y="45" width="44" height="5" rx="2.5" fill="#FFFDF9" />
    </svg>
  );
}

export function SamiShoesGame() {
  const [step, setStep] = useState(0);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [shakeId, setShakeId] = useState<string | null>(null);

  const isComplete = step >= TARGET_ROUNDS.length;
  const currentRound = TARGET_ROUNDS[step];

  const handlePick = (item: ItemChoice) => {
    if (isComplete) return;
    if (item.id === currentRound.targetId) {
      setFoundIds((prev) => [...prev, item.id]);
      setStep((s) => s + 1);
    } else {
      setShakeId(item.id);
      setTimeout(() => setShakeId(null), 450);
    }
  };

  const reset = () => {
    setStep(0);
    setFoundIds([]);
    setShakeId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F5EFE3] rounded-2xl p-4 sm:p-5 border-2 border-[#E6D5B8]">
        {!isComplete ? (
          <div>
            <p className="text-lg sm:text-xl font-display font-bold text-[#2B2520]">
              {currentRound.prompt}
            </p>
            <p className="text-sm text-[#6B5A4E]">
              Touche la bonne chaussure ou chaussette ci-dessous.
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#2F855A] text-white flex items-center justify-center shrink-0">
              <Check className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xl font-display font-bold text-[#236644]">
                Bravo ! Tout le monde est prêt pour la salle de motricité !
              </p>
              <p className="text-sm text-[#5A4D42]">Bleue, jaune et dinosaures : c’est si joli !</p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={reset}
          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white border-2 border-[#D8C7AE] text-[#2B2520] font-semibold text-sm flex items-center gap-2 hover:bg-[#FAF6EE] active:scale-95 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Recommencer
        </button>
      </div>

      {/* Collected Pair Bench */}
      <div className="rounded-3xl bg-[#F4EAF8] border-2 border-[#CBB4D6] p-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {TARGET_ROUNDS.map((round) => {
            const item = ITEMS.find((i) => i.id === round.targetId)!;
            const collected = foundIds.includes(round.targetId);
            return (
              <div
                key={round.targetId}
                className={`min-h-[92px] rounded-2xl border-2 flex flex-col items-center justify-center p-3 transition-all ${
                  collected
                    ? 'bg-white border-[#2F855A] shadow-sm'
                    : 'bg-white/40 border-dashed border-[#CBB4D6] opacity-55'
                }`}
              >
                {collected ? (
                  <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="flex flex-col items-center">
                    <ItemGraphic item={item} />
                    <span className="text-xs font-bold text-[#236644] mt-1">{item.label}</span>
                  </motion.div>
                ) : (
                  <span className="text-xs font-semibold text-[#7A6858] text-center">{item.label}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Tactile Choice Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {ITEMS.map((item) => {
          const used = foundIds.includes(item.id);
          const isShaking = shakeId === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              disabled={used || isComplete}
              onClick={() => handlePick(item)}
              animate={isShaking ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
              whileTap={!used ? { scale: 0.94 } : undefined}
              className={`min-h-[118px] rounded-2xl p-4 border-2 flex flex-col items-center justify-center gap-2 transition-opacity cursor-pointer ${
                used
                  ? 'opacity-35 bg-[#F1EBE1] border-[#DDD2C0] cursor-default'
                  : 'bg-white border-[#E6D5B8] hover:border-[#2B6CB0] shadow-sm'
              }`}
            >
              <ItemGraphic item={item} />
              <span className="font-display font-bold text-base text-[#2B2520] text-center leading-tight">
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
