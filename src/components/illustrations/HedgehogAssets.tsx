import React from 'react';

export type PipouMood =
  | 'scared'
  | 'surprised'
  | 'breathing'
  | 'joyful'
  | 'proud'
  | 'calm'
  | 'mud_sad'
  | 'happy';

export type FrogMood = 'smiling' | 'jumping' | 'helping' | 'hugging';

export function PaperCrown({
  muddy = false,
  scale = 1,
}: {
  muddy?: boolean;
  scale?: number;
}) {
  return (
    <g transform={`scale(${scale})`}>
      <path
        d="M -28 16 L -34 -14 L -14 0 L 0 -22 L 14 0 L 34 -14 L 28 16 Z"
        fill={muddy ? '#D6B87A' : '#FACC15'}
        stroke="#B45309"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Paper jewel dots */}
      <circle cx="-18" cy="6" r="3.5" fill="#D93829" />
      <circle cx="0" cy="4" r="4" fill="#2B6CB0" />
      <circle cx="18" cy="6" r="3.5" fill="#2F855A" />

      {muddy ? (
        <g opacity="0.88">
          <ellipse cx="-12" cy="8" rx="9" ry="5" fill="#6B4226" />
          <ellipse cx="14" cy="-2" rx="8" ry="5" fill="#54331D" />
          <circle cx="2" cy="10" r="5" fill="#7C4D2B" />
        </g>
      ) : (
        <g fill="#FFFBEB">
          <circle cx="-20" cy="-4" r="2.2" />
          <circle cx="0" cy="-12" r="2.5" />
          <circle cx="20" cy="-4" r="2.2" />
        </g>
      )}
    </g>
  );
}

export function GoldenTreasureChest({ isOpen = false }: { isOpen?: boolean }) {
  return (
    <g>
      <ellipse cx="0" cy="52" rx="76" ry="13" fill="#276749" opacity="0.24" />

      {isOpen && (
        <g>
          {/* Warm golden glow */}
          <ellipse cx="0" cy="-14" rx="58" ry="26" fill="#FEF08A" opacity="0.65" />
          {/* Lifted lid */}
          <path
            d="M -58 -6 C -58 -48, 58 -48, 58 -6 Z"
            fill="#92400E"
            stroke="#78350F"
            strokeWidth="3"
          />
          <rect x="-46" y="-36" width="12" height="30" rx="3" fill="#F59E0B" />
          <rect x="34" y="-36" width="12" height="30" rx="3" fill="#F59E0B" />

          {/* Sparkling paper crowns inside */}
          <g transform="translate(-20, -4) rotate(-10)">
            <PaperCrown scale={0.72} />
          </g>
          <g transform="translate(18, -8) rotate(8)">
            <PaperCrown scale={0.76} />
          </g>
        </g>
      )}

      {/* Chest base */}
      <rect
        x="-60"
        y="-4"
        width="120"
        height="54"
        rx="10"
        fill="#D97706"
        stroke="#78350F"
        strokeWidth="3"
      />
      {/* Gold bands */}
      <rect x="-44" y="-4" width="12" height="54" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
      <rect x="32" y="-4" width="12" height="54" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
      <rect x="-60" y="10" width="120" height="8" fill="#FACC15" stroke="#B45309" strokeWidth="2" />

      {!isOpen && (
        <g>
          {/* Closed rounded lid */}
          <path
            d="M -62 -2 C -62 -42, 62 -42, 62 -2 Z"
            fill="#F59E0B"
            stroke="#78350F"
            strokeWidth="3"
          />
          <rect x="-44" y="-32" width="12" height="30" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
          <rect x="32" y="-32" width="12" height="30" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
        </g>
      )}

      {/* Lock plate */}
      <rect x="-11" y="2" width="22" height="22" rx="6" fill="#FEF08A" stroke="#92400E" strokeWidth="2.5" />
      <circle cx="0" cy="11" r="3.5" fill="#78350F" />
      <rect x="-1.8" y="13" width="3.6" height="6" rx="1.5" fill="#78350F" />
    </g>
  );
}

export function TreasureForestBackdrop({
  showDarkHole = false,
  showMud = false,
  showPuddle = false,
}: {
  showDarkHole?: boolean;
  showMud?: boolean;
  showPuddle?: boolean;
}) {
  return (
    <g>
      {/* Classroom-forest warm wall & sky */}
      <rect x="0" y="0" width="800" height="316" fill="#EEF8F0" />

      {/* Festive classroom treasure-hunt bunting flags */}
      <path d="M 0 26 Q 400 72 800 26" fill="none" stroke="#C5A070" strokeWidth="2.5" />
      <polygon points="85,34 115,38 98,64" fill="#F5B82E" />
      <polygon points="185,43 215,46 198,72" fill="#D93829" />
      <polygon points="295,49 325,51 309,76" fill="#2F855A" />
      <polygon points="475,51 505,49 491,76" fill="#2B6CB0" />
      <polygon points="585,46 615,43 602,72" fill="#F5B82E" />
      <polygon points="685,38 715,34 702,64" fill="#D93829" />

      {/* Paper woodland trees in the classroom corner */}
      <g transform="translate(88, 92)">
        <rect x="26" y="130" width="24" height="96" rx="6" fill="#8D5B3A" stroke="#633D24" strokeWidth="2.5" />
        <circle cx="14" cy="108" r="40" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
        <circle cx="62" cy="112" r="38" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
        <circle cx="38" cy="70" r="46" fill="#38A169" stroke="#1E5C3D" strokeWidth="2.5" />
      </g>

      <g transform="translate(650, 102)">
        <rect x="24" y="122" width="22" height="92" rx="6" fill="#8D5B3A" stroke="#633D24" strokeWidth="2.5" />
        <circle cx="12" cy="102" r="36" fill="#38A169" stroke="#1E5C3D" strokeWidth="2.5" />
        <circle cx="56" cy="104" r="34" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
        <circle cx="34" cy="68" r="42" fill="#48BB78" stroke="#1E5C3D" strokeWidth="2.5" />
      </g>

      {/* Mossy forest floor & winding treasure trail */}
      <rect x="0" y="308" width="800" height="192" fill="#9AE0A8" />
      <path
        d="M 0 432 Q 210 356 410 404 T 800 374 L 800 454 Q 580 492 370 452 T 0 486 Z"
        fill="#F4E2C1"
        stroke="#DEC295"
        strokeWidth="3"
      />

      {/* Optional dark hollow/hole (grand trou sombre) */}
      {showDarkHole && (
        <g transform="translate(555, 295)">
          <ellipse cx="0" cy="24" rx="74" ry="20" fill="#7C4D2B" stroke="#54331D" strokeWidth="3" />
          <ellipse cx="0" cy="24" rx="56" ry="13" fill="#1E293B" />
          <ellipse cx="0" cy="26" rx="42" ry="9" fill="#0F172A" />
        </g>
      )}

      {/* Optional mud patch (la boue) */}
      {showMud && (
        <g transform="translate(465, 424)">
          <ellipse cx="0" cy="0" rx="76" ry="22" fill="#7C4D2B" stroke="#54331D" strokeWidth="3" />
          <ellipse cx="-18" cy="-4" rx="28" ry="8" fill="#8D5B3A" opacity="0.65" />
          <circle cx="-54" cy="12" r="6" fill="#7C4D2B" />
          <circle cx="58" cy="-8" r="5" fill="#7C4D2B" />
        </g>
      )}

      {/* Optional clear puddle (la flaque claire) */}
      {showPuddle && (
        <g transform="translate(465, 424)">
          <ellipse cx="0" cy="0" rx="84" ry="24" fill="#90CDF4" stroke="#3B82C4" strokeWidth="3" />
          <ellipse cx="-14" cy="-4" rx="44" ry="11" fill="#EBF8FF" opacity="0.8" />
          <ellipse cx="26" cy="5" rx="18" ry="5" fill="#FFFFFF" opacity="0.7" />
        </g>
      )}
    </g>
  );
}

export function PipouHedgehog({
  mood = 'happy',
  facing = 'right',
  wearingCrown = false,
}: {
  mood?: PipouMood;
  facing?: 'right' | 'left';
  wearingCrown?: boolean;
}) {
  const isBristled = mood === 'scared' || mood === 'surprised' || mood === 'mud_sad';
  const isJoyful = mood === 'joyful' || mood === 'proud' || mood === 'happy';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-130, 0)' : undefined}>
      {/* Ground shadow */}
      <ellipse cx="64" cy="128" rx="44" ry="9" fill="#276749" opacity="0.22" />

      {/* Spiky hedgehog shell */}
      <path
        d={
          isBristled
            ? 'M 14 96 L 4 82 L 18 72 L 10 52 L 28 48 L 28 28 L 48 32 L 58 14 L 72 28 L 88 22 L 90 42 L 102 48 L 96 68 L 106 82 L 94 108 L 22 110 Z'
            : 'M 16 96 C 12 60, 28 28, 62 24 C 88 22, 102 48, 100 88 L 92 110 L 24 110 Z'
        }
        fill="#7C4D2B"
        stroke="#4A2E1B"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Quill texture strokes */}
      <g stroke="#54331D" strokeWidth="2.5" strokeLinecap="round">
        <line x1="34" y1="54" x2="24" y2="46" />
        <line x1="50" y1="44" x2="44" y2="32" />
        <line x1="68" y1="42" x2="68" y2="30" />
        <line x1="32" y1="76" x2="20" y2="72" />
      </g>

      {/* Soft round face & belly */}
      <ellipse cx="78" cy="78" rx="34" ry="30" fill="#F5DFC2" stroke="#B7794B" strokeWidth="2.5" />
      <ellipse cx="66" cy="96" rx="22" ry="16" fill="#FFF5E6" />

      {/* Cute little ear */}
      <circle cx="56" cy="48" r="9" fill="#E6C29F" stroke="#B7794B" strokeWidth="2.2" />
      <circle cx="56" cy="48" r="4.5" fill="#F29C85" opacity="0.6" />

      {/* Little paws */}
      <ellipse cx="46" cy="116" rx="10" ry="6.5" fill="#D4A373" stroke="#8C582B" strokeWidth="2" />
      <ellipse cx="82" cy="116" rx="10" ry="6.5" fill="#D4A373" stroke="#8C582B" strokeWidth="2" />
      <circle
        cx={mood === 'proud' ? 98 : 94}
        cy={mood === 'proud' ? 86 : 96}
        r="6.5"
        fill="#E6C29F"
        stroke="#8C582B"
        strokeWidth="2"
      />

      {/* Rosy cheek */}
      <circle cx="76" cy="84" r="5" fill="#F29C85" opacity="0.55" />

      {/* Expressive eyes */}
      {mood === 'calm' ? (
        <g stroke="#2B2520" strokeWidth="2.8" strokeLinecap="round" fill="none">
          <path d="M 74 70 Q 80 65 86 70" />
          <path d="M 94 70 Q 99 65 104 70" />
        </g>
      ) : (
        <g>
          <circle cx="80" cy="70" r={mood === 'surprised' ? 5 : 4} fill="#2B2520" />
          <circle cx="99" cy="70" r={mood === 'surprised' ? 5 : 4} fill="#2B2520" />
          <circle cx="81.4" cy="68.4" r="1.4" fill="#FFFFFF" />
          <circle cx="100.4" cy="68.4" r="1.4" fill="#FFFFFF" />
        </g>
      )}

      {/* Brows */}
      {mood === 'scared' && (
        <g stroke="#54331D" strokeWidth="2.3" strokeLinecap="round">
          <line x1="74" y1="62" x2="84" y2="60" />
          <line x1="104" y1="62" x2="94" y2="60" />
        </g>
      )}
      {mood === 'mud_sad' && (
        <g stroke="#54331D" strokeWidth="2.5" strokeLinecap="round">
          <line x1="74" y1="60" x2="84" y2="64" />
          <line x1="104" y1="60" x2="94" y2="64" />
        </g>
      )}

      {/* Cute little button nose at the snout */}
      <circle cx="111" cy="78" r="4.8" fill="#2B2520" />

      {/* Mouth */}
      {mood === 'scared' && (
        <path d="M 88 90 Q 94 86 100 90" fill="none" stroke="#8C3328" strokeWidth="2.6" strokeLinecap="round" />
      )}
      {mood === 'surprised' && (
        <circle cx="96" cy="89" r="4.5" fill="#8C3328" />
      )}
      {mood === 'breathing' && (
        <circle cx="96" cy="88" r="3" fill="#2B6CB0" opacity="0.65" />
      )}
      {mood === 'mud_sad' && (
        <path d="M 87 91 Q 94 84 102 91" fill="none" stroke="#8C3328" strokeWidth="2.8" strokeLinecap="round" />
      )}
      {mood === 'calm' && (
        <path d="M 86 86 Q 94 92 102 86" fill="none" stroke="#8C3328" strokeWidth="2.6" strokeLinecap="round" />
      )}
      {isJoyful && (
        <path
          d="M 84 84 Q 95 96 104 84 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {/* Paper Crown perched on Pipou's head */}
      {wearingCrown && (
        <g transform="translate(80, 34) rotate(8)">
          <PaperCrown scale={0.78} />
        </g>
      )}
    </g>
  );
}

export function GreenFrog({
  mood = 'smiling',
  facing = 'left',
}: {
  mood?: FrogMood;
  facing?: 'right' | 'left';
}) {
  const isJumping = mood === 'jumping';
  const isHugging = mood === 'hugging';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="126" rx="34" ry="8" fill="#276749" opacity="0.22" />

      {/* Back legs */}
      <ellipse cx="32" cy={isJumping ? 108 : 112} rx="14" ry="9" fill="#2F855A" stroke="#1D593B" strokeWidth="2.2" />
      <ellipse cx="78" cy={isJumping ? 108 : 112} rx="14" ry="9" fill="#2F855A" stroke="#1D593B" strokeWidth="2.2" />

      {/* Plump green frog body */}
      <ellipse cx="55" cy="90" rx="28" ry="26" fill="#38A169" stroke="#1D593B" strokeWidth="2.5" />
      <ellipse cx="58" cy="94" rx="18" ry="18" fill="#C6F6D5" />

      {/* Arms */}
      <path
        d={
          isHugging
            ? 'M 78 82 Q 100 78 106 88'
            : mood === 'helping'
            ? 'M 78 82 Q 98 92 104 82'
            : 'M 76 84 Q 88 100 82 112'
        }
        fill="none"
        stroke="#38A169"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M 32 84 Q 20 100 28 112"
        fill="none"
        stroke="#38A169"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Frog head */}
      <ellipse cx="55" cy="54" rx="30" ry="22" fill="#48BB78" stroke="#1D593B" strokeWidth="2.5" />

      {/* Big frog eyes on top */}
      <circle cx="38" cy="34" r="11" fill="#48BB78" stroke="#1D593B" strokeWidth="2.4" />
      <circle cx="72" cy="34" r="11" fill="#48BB78" stroke="#1D593B" strokeWidth="2.4" />
      <circle cx="38" cy="34" r="6.5" fill="#FFFFFF" />
      <circle cx="72" cy="34" r="6.5" fill="#FFFFFF" />
      <circle cx="39" cy="34" r="3.4" fill="#2B2520" />
      <circle cx="73" cy="34" r="3.4" fill="#2B2520" />

      {/* Rosy cheeks */}
      <circle cx="34" cy="56" r="4.5" fill="#F29C85" opacity="0.55" />
      <circle cx="76" cy="56" r="4.5" fill="#F29C85" opacity="0.55" />

      {/* Big cheerful smile */}
      <path
        d="M 38 56 Q 55 70 72 56"
        fill="none"
        stroke="#1D593B"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}
