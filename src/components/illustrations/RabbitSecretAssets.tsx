import React from 'react';

export type RabbitMood = 'happy' | 'scared' | 'worried' | 'brave' | 'safe';
export type DogMood = 'mean' | 'listening';
export type GardenTeacherPose = 'bench' | 'kneeling' | 'standing';

export function PuzzlePiece({
  color = '#D93829',
  scale = 1,
}: {
  color?: string;
  scale?: number;
}) {
  return (
    <g transform={`scale(${scale})`}>
      <path
        d="M -22 -22 L -6 -22 C -6 -30, 6 -30, 6 -22 L 22 -22 L 22 -6 C 30 -6, 30 6, 22 6 L 22 22 L -22 22 L -22 6 C -14 6, -14 -6, -22 -6 Z"
        fill={color}
        stroke="#4A2E1B"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="0" r="4" fill="#FFFFFF" opacity="0.35" />
    </g>
  );
}

export function WoodenPuzzleFrame({ assembled = true }: { assembled?: boolean }) {
  return (
    <g>
      <ellipse cx="0" cy="40" rx="68" ry="11" fill="#276749" opacity="0.2" />
      <rect x="-62" y="-38" width="124" height="78" rx="10" fill="#D4A373" stroke="#7C4D2B" strokeWidth="3" />
      <rect x="-52" y="-28" width="104" height="58" rx="6" fill="#F5E6CE" stroke="#A67B5B" strokeWidth="2" />
      {assembled && (
        <g>
          <rect x="-48" y="-24" width="46" height="24" rx="4" fill="#D93829" stroke="#7C2D12" strokeWidth="1.8" />
          <rect x="2" y="-24" width="46" height="24" rx="4" fill="#F5B82E" stroke="#92400E" strokeWidth="1.8" />
          <rect x="-48" y="2" width="46" height="24" rx="4" fill="#3B82C4" stroke="#1E4E8C" strokeWidth="1.8" />
          <rect x="2" y="2" width="46" height="24" rx="4" fill="#2F855A" stroke="#1D593B" strokeWidth="1.8" />
        </g>
      )}
    </g>
  );
}

export function ClassGardenBackdrop({ showBench = true }: { showBench?: boolean }) {
  return (
    <g>
      {/* Sunny classroom garden sky */}
      <rect x="0" y="0" width="800" height="312" fill="#EAF7F0" />
      <circle cx="115" cy="72" r="36" fill="#FFF2B2" />

      {/* Classroom wall & door on the right (près de la porte) */}
      <g transform="translate(595, 68)">
        <rect x="0" y="0" width="205" height="245" fill="#F9EEDB" stroke="#DEC295" strokeWidth="3" />
        {/* Roof edge */}
        <path d="M -12 4 L 210 4 L 210 -16 L 0 -16 Z" fill="#D97724" stroke="#9C4212" strokeWidth="2.5" />
        {/* Classroom wooden door */}
        <rect x="52" y="58" width="96" height="186" rx="8" fill="#B7794B" stroke="#6B4226" strokeWidth="3" />
        <rect x="66" y="74" width="68" height="54" rx="5" fill="#DDF0FA" stroke="#6B4226" strokeWidth="2.5" />
        <circle cx="132" cy="156" r="6" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
      </g>

      {/* Soft garden hedge */}
      <g>
        <circle cx="65" cy="274" r="44" fill="#48BB78" stroke="#2F855A" strokeWidth="2.5" />
        <circle cx="130" cy="280" r="40" fill="#38A169" stroke="#2F855A" strokeWidth="2.5" />
        <circle cx="200" cy="284" r="36" fill="#48BB78" stroke="#2F855A" strokeWidth="2.5" />
        <circle cx="520" cy="286" r="36" fill="#48BB78" stroke="#2F855A" strokeWidth="2.5" />
        <circle cx="575" cy="282" r="38" fill="#38A169" stroke="#2F855A" strokeWidth="2.5" />
      </g>

      {/* Garden lawn */}
      <rect x="0" y="308" width="800" height="192" fill="#95D5A2" />
      <ellipse cx="320" cy="410" rx="280" ry="64" fill="#A8E1B4" />

      {/* Little bench near the door (petit banc) */}
      {showBench && (
        <g transform="translate(500, 294)">
          <rect x="12" y="42" width="12" height="36" rx="3" fill="#7C4D2B" />
          <rect x="128" y="42" width="12" height="36" rx="3" fill="#7C4D2B" />
          <rect x="0" y="0" width="152" height="24" rx="6" fill="#C98A5B" stroke="#7C4D2B" strokeWidth="2.5" />
          <rect x="-4" y="30" width="160" height="16" rx="5" fill="#D4A373" stroke="#7C4D2B" strokeWidth="2.5" />
        </g>
      )}

      {/* Pink & yellow garden daisies */}
      <g>
        <circle cx="95" cy="445" r="6" fill="#FBCFE8" />
        <circle cx="95" cy="445" r="2.5" fill="#FACC15" />
        <circle cx="445" cy="462" r="6" fill="#FFFDF9" />
        <circle cx="445" cy="462" r="2.5" fill="#FACC15" />
        <circle cx="675" cy="446" r="6" fill="#FBCFE8" />
        <circle cx="675" cy="446" r="2.5" fill="#FACC15" />
      </g>
    </g>
  );
}

export function PetitLapin({
  mood = 'happy',
  facing = 'right',
  earsUp = true,
}: {
  mood?: RabbitMood;
  facing?: 'right' | 'left';
  earsUp?: boolean;
}) {
  const isScared = mood === 'scared' || mood === 'worried';
  const isHappy = mood === 'happy' || mood === 'brave' || mood === 'safe';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="144" rx="32" ry="8" fill="#276749" opacity="0.2" />

      {/* Fluffy bunny tail */}
      <circle cx="26" cy="116" r="10" fill="#FFFFFF" stroke="#C5B5A2" strokeWidth="2" />

      {/* Little bunny feet */}
      <ellipse cx="42" cy="136" rx="13" ry="7" fill="#FFFDF9" stroke="#C5B5A2" strokeWidth="2.2" />
      <ellipse cx="70" cy="136" rx="13" ry="7" fill="#FFFDF9" stroke="#C5B5A2" strokeWidth="2.2" />

      {/* Soft round bunny body */}
      <ellipse cx="55" cy="108" rx="26" ry="28" fill="#FFFDF9" stroke="#C5B5A2" strokeWidth="2.5" />
      {/* Little coral garden scarf/collar */}
      <ellipse cx="55" cy="84" rx="22" ry="6.5" fill="#F472B6" stroke="#BE185D" strokeWidth="1.8" />

      {/* Little paws */}
      <ellipse cx="42" cy="106" rx="7" ry="10" fill="#FFFDF9" stroke="#C5B5A2" strokeWidth="2" />
      <ellipse cx="70" cy="106" rx="7" ry="10" fill="#FFFDF9" stroke="#C5B5A2" strokeWidth="2" />

      {/* Tall Bunny Ears (droop slightly when scared/worried unless earsUp) */}
      <g transform={earsUp ? 'rotate(-8, 43, 42)' : 'rotate(-36, 43, 42)'}>
        <ellipse cx="43" cy="22" rx="9.5" ry="26" fill="#FFFDF9" stroke="#C5B5A2" strokeWidth="2.4" />
        <ellipse cx="43" cy="24" rx="5" ry="18" fill="#FBCFE8" />
      </g>
      <g transform={earsUp ? 'rotate(8, 67, 42)' : 'rotate(34, 67, 42)'}>
        <ellipse cx="67" cy="22" rx="9.5" ry="26" fill="#FFFDF9" stroke="#C5B5A2" strokeWidth="2.4" />
        <ellipse cx="67" cy="24" rx="5" ry="18" fill="#FBCFE8" />
      </g>

      {/* Head */}
      <circle cx="55" cy="60" r="28" fill="#FFFDF9" stroke="#C5B5A2" strokeWidth="2.5" />

      {/* Rosy cheeks */}
      <circle cx="36" cy="66" r="5" fill="#FBCFE8" opacity="0.85" />
      <circle cx="74" cy="66" r="5" fill="#FBCFE8" opacity="0.85" />

      {/* Eyes */}
      {mood === 'safe' ? (
        <g stroke="#2B2520" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M 38 56 Q 44 51 50 56" />
          <path d="M 62 56 Q 68 51 74 56" />
        </g>
      ) : (
        <g>
          <circle cx="44" cy="56" r="4.2" fill="#2B2520" />
          <circle cx="66" cy="56" r="4.2" fill="#2B2520" />
          <circle cx="45.4" cy="54.6" r="1.4" fill="#FFFFFF" />
          <circle cx="67.4" cy="54.6" r="1.4" fill="#FFFFFF" />
        </g>
      )}

      {isScared && (
        <g stroke="#7C6A5B" strokeWidth="2.2" strokeLinecap="round">
          <line x1="38" y1="48" x2="48" y2="45" />
          <line x1="72" y1="48" x2="62" y2="45" />
        </g>
      )}

      {/* Pink bunny nose & whiskers */}
      <polygon points="51,63 59,63 55,68" fill="#F472B6" />
      <g stroke="#B8A693" strokeWidth="1.6" strokeLinecap="round">
        <line x1="28" y1="64" x2="40" y2="66" />
        <line x1="28" y1="70" x2="40" y2="69" />
        <line x1="82" y1="64" x2="70" y2="66" />
        <line x1="82" y1="70" x2="70" y2="69" />
      </g>

      {/* Mouth */}
      {isScared && (
        <path d="M 48 76 Q 55 71 62 76" fill="none" stroke="#8C3328" strokeWidth="2.4" strokeLinecap="round" />
      )}
      {isHappy && (
        <path d="M 47 72 Q 55 80 63 72" fill="none" stroke="#8C3328" strokeWidth="2.6" strokeLinecap="round" />
      )}
    </g>
  );
}

export function BigDog({
  mood = 'mean',
  facing = 'left',
}: {
  mood?: DogMood;
  facing?: 'right' | 'left';
}) {
  const isMean = mood === 'mean';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-160, 0)' : undefined}>
      <ellipse cx="80" cy="176" rx="58" ry="11" fill="#276749" opacity="0.22" />

      {/* Wagging / stiff tail */}
      <path d="M 28 118 Q 6 92 16 78" fill="none" stroke="#8D5B3A" strokeWidth="12" strokeLinecap="round" />

      {/* Sturdy legs */}
      <rect x="34" y="132" width="16" height="40" rx="7" fill="#9C6644" stroke="#633D24" strokeWidth="2.5" />
      <rect x="64" y="132" width="16" height="40" rx="7" fill="#9C6644" stroke="#633D24" strokeWidth="2.5" />
      <rect x="94" y="132" width="16" height="40" rx="7" fill="#9C6644" stroke="#633D24" strokeWidth="2.5" />

      {/* Big body */}
      <ellipse cx="72" cy="116" rx="48" ry="34" fill="#B07D52" stroke="#633D24" strokeWidth="2.8" />
      {/* Dark brown spot */}
      <ellipse cx="56" cy="108" rx="16" ry="12" fill="#7C4D2B" opacity="0.7" />
      {/* Red collar */}
      <rect x="94" y="88" width="28" height="10" rx="5" fill="#D93829" stroke="#7C2D12" strokeWidth="2" />

      {/* Head */}
      <circle cx="114" cy="64" r="34" fill="#B07D52" stroke="#633D24" strokeWidth="2.8" />
      {/* Floppy dog ear */}
      <ellipse cx="88" cy="68" rx="12" ry="24" fill="#6B4226" stroke="#4A2E1B" strokeWidth="2.2" />
      {/* Snout */}
      <ellipse cx="132" cy="72" rx="20" ry="15" fill="#E6C29F" stroke="#633D24" strokeWidth="2.2" />
      <ellipse cx="144" cy="65" rx="6.5" ry="5" fill="#2B2520" />

      {/* Eyes */}
      <circle cx="114" cy="54" r="4.5" fill="#2B2520" />
      <circle cx="132" cy="54" r="4.5" fill="#2B2520" />
      <circle cx="115.5" cy="52.5" r="1.5" fill="#FFFFFF" />
      <circle cx="133.5" cy="52.5" r="1.5" fill="#FFFFFF" />

      {/* Brows & mouth */}
      {isMean ? (
        <g>
          <g stroke="#4A2E1B" strokeWidth="3.2" strokeLinecap="round">
            <line x1="106" y1="44" x2="120" y2="50" />
            <line x1="140" y1="44" x2="126" y2="50" />
          </g>
          <path d="M 122 82 Q 132 76 142 82" fill="none" stroke="#633D24" strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <g stroke="#4A2E1B" strokeWidth="2.6" strokeLinecap="round">
            <path d="M 106 46 Q 114 42 120 46" fill="none" />
            <path d="M 126 46 Q 132 42 140 46" fill="none" />
          </g>
          <path d="M 122 78 Q 132 84 142 78" fill="none" stroke="#633D24" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

export function GardenTeacher({
  pose = 'bench',
  facing = 'left',
}: {
  pose?: GardenTeacherPose;
  facing?: 'right' | 'left';
}) {
  const isKneeling = pose === 'kneeling';
  const isBench = pose === 'bench';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-120, 0)' : undefined}>
      {/* Legs */}
      {isKneeling ? (
        <g>
          <rect x="24" y="176" width="44" height="16" rx="8" fill="#E09F1F" />
          <ellipse cx="26" cy="186" rx="11" ry="6.5" fill="#4A2E1B" />
        </g>
      ) : isBench ? (
        <g>
          <rect x="38" y="168" width="13" height="36" rx="6" fill="#F7C9A9" />
          <rect x="64" y="168" width="13" height="36" rx="6" fill="#F7C9A9" />
          <ellipse cx="44" cy="208" rx="11" ry="6.5" fill="#4A2E1B" />
          <ellipse cx="70" cy="208" rx="11" ry="6.5" fill="#4A2E1B" />
        </g>
      ) : (
        <g>
          <rect x="40" y="172" width="13" height="44" rx="6" fill="#F7C9A9" />
          <rect x="64" y="172" width="13" height="44" rx="6" fill="#F7C9A9" />
          <ellipse cx="46" cy="220" rx="11" ry="6.5" fill="#4A2E1B" />
          <ellipse cx="70" cy="220" rx="11" ry="6.5" fill="#4A2E1B" />
        </g>
      )}

      {/* Warm skirt & emerald cardigan */}
      <path
        d={isKneeling ? 'M 32 132 L 86 132 L 96 184 L 22 184 Z' : 'M 34 128 L 86 128 L 96 176 L 24 176 Z'}
        fill="#E09F1F"
        stroke="#B47B10"
        strokeWidth="2"
      />
      <rect x="32" y="80" width="56" height="54" rx="16" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2" />
      <rect x="52" y="84" width="16" height="46" rx="4" fill="#FFFDF9" />

      {/* Gentle arms */}
      <path
        d={isKneeling ? 'M 86 92 Q 108 106 112 118' : 'M 86 92 Q 102 112 96 128'}
        fill="none"
        stroke="#2F855A"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={isKneeling ? 113 : 96} cy={isKneeling ? 119 : 130} r="6.5" fill="#F7C9A9" />
      <path d="M 32 92 Q 18 112 24 128" fill="none" stroke="#2F855A" strokeWidth="11" strokeLinecap="round" />
      <circle cx="24" cy="130" r="6.5" fill="#F7C9A9" />

      {/* Head & neat bun */}
      <circle cx="60" cy="16" r="14" fill="#6B4226" />
      <circle cx="60" cy="46" r="30" fill="#F7C9A9" />
      <path d="M 30 42 C 30 16, 90 16, 90 42 C 76 30, 66 30, 60 32 C 50 30, 40 32, 30 42 Z" fill="#6B4226" />

      <circle cx="42" cy="54" r="5" fill="#F29C85" opacity="0.42" />
      <circle cx="78" cy="54" r="5" fill="#F29C85" opacity="0.42" />

      <circle cx="48" cy="46" r="3.8" fill="#2B2520" />
      <circle cx="72" cy="46" r="3.8" fill="#2B2520" />
      <circle cx="49.2" cy="44.8" r="1.3" fill="#FFFFFF" />
      <circle cx="73.2" cy="44.8" r="1.3" fill="#FFFFFF" />

      <path
        d="M 48 58 Q 60 69 72 58 Z"
        fill="#C53030"
        stroke="#8C3328"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </g>
  );
}
