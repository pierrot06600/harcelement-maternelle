import React from 'react';

export type JulesMood = 'grabbing' | 'uneasy' | 'thinking' | 'patient' | 'happy';
export type MilaMood = 'happy' | 'hurt_hand' | 'rubbing_hand' | 'smiling';

export function DinoCornerBackdrop() {
  return (
    <g>
      {/* Classroom wall */}
      <rect x="0" y="0" width="800" height="312" fill="#FDF8EE" />
      <rect x="0" y="302" width="800" height="12" fill="#E3CEAE" />

      {/* Dinosaur poster on wall */}
      <g transform="translate(80, 58)">
        <rect x="0" y="0" width="125" height="95" rx="10" fill="#E6F5EC" stroke="#B4DCC3" strokeWidth="4" />
        <ellipse cx="62" cy="56" rx="28" ry="18" fill="#48BB78" />
        <circle cx="88" cy="44" r="11" fill="#48BB78" />
        <rect x="44" y="68" width="8" height="14" rx="3" fill="#48BB78" />
        <rect x="72" y="68" width="8" height="14" rx="3" fill="#48BB78" />
      </g>

      {/* Wooden toy shelf with little dino plants */}
      <g transform="translate(575, 175)">
        <rect x="0" y="0" width="175" height="127" rx="8" fill="#DFC096" stroke="#C5A070" strokeWidth="3" />
        <rect x="10" y="14" width="155" height="46" rx="4" fill="#C9A576" />
        <rect x="10" y="72" width="155" height="46" rx="4" fill="#C9A576" />
        <rect x="24" y="28" width="24" height="30" rx="4" fill="#2F855A" />
        <rect x="54" y="24" width="20" height="34" rx="4" fill="#F5B82E" />
        <circle cx="128" cy="40" r="14" fill="#E07A2F" />
        <rect x="30" y="84" width="32" height="32" rx="5" fill="#3B82C4" />
        <rect x="72" y="88" width="26" height="28" rx="5" fill="#D93829" />
      </g>

      {/* Cozy green dinosaur-corner mat */}
      <rect x="0" y="312" width="800" height="188" fill="#F2E4CE" />
      <ellipse cx="400" cy="408" rx="335" ry="74" fill="#81C784" />
      <ellipse
        cx="400"
        cy="405"
        rx="318"
        ry="64"
        fill="#A5D6A7"
        stroke="#FFFDF9"
        strokeWidth="4"
        strokeDasharray="12 8"
      />
    </g>
  );
}

export function GreenTriceratops({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      {/* Shadow */}
      <ellipse cx="0" cy="44" rx="56" ry="10" fill="#276749" opacity="0.24" />
      {/* Tail */}
      <path d="M -38 8 Q -72 16 -76 4 Q -62 0 -40 -4 Z" fill="#2F855A" stroke="#1D593B" strokeWidth="2.5" />
      {/* Sturdy legs */}
      <rect x="-34" y="16" width="16" height="26" rx="6" fill="#2F855A" stroke="#1D593B" strokeWidth="2.5" />
      <rect x="14" y="16" width="16" height="26" rx="6" fill="#2F855A" stroke="#1D593B" strokeWidth="2.5" />
      {/* Chunky body */}
      <ellipse cx="-6" cy="4" rx="44" ry="28" fill="#38A169" stroke="#1D593B" strokeWidth="2.5" />
      {/* Yellow belly stripe */}
      <ellipse cx="-6" cy="20" rx="28" ry="8" fill="#FDE08D" opacity="0.6" />
      {/* Frill shield behind head */}
      <ellipse cx="26" cy="-14" rx="20" ry="26" transform="rotate(-14, 26, -14)" fill="#2F855A" stroke="#1D593B" strokeWidth="2.5" />
      <circle cx="24" cy="-28" r="4" fill="#F5B82E" />
      <circle cx="34" cy="-18" r="4" fill="#F5B82E" />
      <circle cx="33" cy="-4" r="4" fill="#F5B82E" />
      {/* Head */}
      <ellipse cx="46" cy="-6" rx="24" ry="18" fill="#48BB78" stroke="#1D593B" strokeWidth="2.5" />
      {/* 3 iconic horns */}
      <polygon points="44,-22 52,-38 56,-20" fill="#FFFDF9" stroke="#C5A070" strokeWidth="2" />
      <polygon points="56,-18 70,-30 62,-12" fill="#FFFDF9" stroke="#C5A070" strokeWidth="2" />
      <polygon points="66,-6 78,-12 68,2" fill="#FFFDF9" stroke="#C5A070" strokeWidth="2" />
      {/* Friendly eye & smile */}
      <circle cx="48" cy="-10" r="3.5" fill="#2B2520" />
      <circle cx="49" cy="-11.5" r="1.2" fill="#FFFFFF" />
      <path d="M 46 2 Q 56 8 64 2" fill="none" stroke="#1D593B" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

export function JulesCharacter({
  mood = 'grabbing',
  facing = 'right',
}: {
  mood?: JulesMood;
  facing?: 'right' | 'left';
}) {
  const isGrabbing = mood === 'grabbing';
  const isUneasy = mood === 'uneasy' || mood === 'thinking';
  const isHappy = mood === 'patient' || mood === 'happy';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="184" rx="35" ry="9" fill="#276749" opacity="0.22" />

      {/* Legs & Shoes */}
      <rect x="35" y="142" width="13" height="28" rx="6" fill="#2B5278" />
      <rect x="62" y="142" width="13" height="28" rx="6" fill="#2B5278" />
      <ellipse cx="42" cy="174" rx="11" ry="6.5" fill="#D93829" />
      <ellipse cx="69" cy="174" rx="11" ry="6.5" fill="#D93829" />

      {/* Warm red-and-cream raglan sweater */}
      <rect x="27" y="90" width="56" height="56" rx="15" fill="#FFF5DB" stroke="#D8BA92" strokeWidth="2" />
      <rect x="32" y="122" width="46" height="24" rx="8" fill="#2B5278" />

      {/* Arms */}
      <path d="M 28 100 Q 14 118 22 134" fill="none" stroke="#D93829" strokeWidth="11" strokeLinecap="round" />
      <circle cx="22" cy="136" r="6.5" fill="#F7C9A9" />
      <path
        d={isGrabbing ? 'M 82 100 Q 108 98 122 106' : 'M 82 100 Q 94 118 88 134'}
        fill="none"
        stroke="#D93829"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={isGrabbing ? 124 : 88} cy={isGrabbing ? 106 : 136} r="6.5" fill="#F7C9A9" />

      {/* Head */}
      <circle cx="55" cy="54" r="33" fill="#F7C9A9" />
      <path
        d="M 22 48 C 22 18, 88 18, 88 48 C 76 34, 62 34, 55 37 C 44 34, 32 36, 22 48 Z"
        fill="#54331D"
      />
      <polygon points="48,22 55,10 62,22" fill="#54331D" />

      <circle cx="35" cy="62" r="5.5" fill="#F29C85" opacity="0.42" />
      <circle cx="75" cy="62" r="5.5" fill="#F29C85" opacity="0.42" />

      <circle cx="42" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="68" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="43.5" cy="52.5" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="52.5" r="1.4" fill="#FFFFFF" />

      {isGrabbing ? (
        <g stroke="#54331D" strokeWidth="3" strokeLinecap="round">
          <line x1="34" y1="44" x2="48" y2="48" />
          <line x1="76" y1="44" x2="62" y2="48" />
        </g>
      ) : (
        <g stroke="#54331D" strokeWidth="2.8" strokeLinecap="round">
          <path d="M 35 45 Q 42 42 48 45" fill="none" />
          <path d="M 62 45 Q 68 42 75 45" fill="none" />
        </g>
      )}

      {isUneasy && (
        <path d="M 46 72 Q 55 68 64 72" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {isGrabbing && (
        <path d="M 46 72 Q 55 66 64 72" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {isHappy && (
        <path
          d="M 43 66 Q 55 78 67 66 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

export function MilaHandsCharacter({
  mood = 'happy',
  facing = 'left',
  redHand = false,
}: {
  mood?: MilaMood;
  facing?: 'right' | 'left';
  redHand?: boolean;
}) {
  const isHurt = mood === 'hurt_hand' || mood === 'rubbing_hand';
  const isSmiling = mood === 'happy' || mood === 'smiling';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="184" rx="34" ry="9" fill="#276749" opacity="0.22" />

      {/* Legs & Shoes */}
      <rect x="37" y="142" width="12" height="28" rx="6" fill="#F7C9A9" />
      <rect x="61" y="142" width="12" height="28" rx="6" fill="#F7C9A9" />
      <ellipse cx="43" cy="174" rx="10" ry="6.5" fill="#805AD5" />
      <ellipse cx="67" cy="174" rx="10" ry="6.5" fill="#805AD5" />

      {/* Lavender dress */}
      <path d="M 32 94 L 78 94 L 88 152 L 22 152 Z" fill="#805AD5" stroke="#553C9A" strokeWidth="2" />
      <rect x="34" y="90" width="42" height="18" rx="8" fill="#F5B82E" />

      {/* Arms */}
      <path
        d={
          mood === 'rubbing_hand'
            ? 'M 32 100 Q 44 122 60 120'
            : 'M 32 100 Q 18 118 24 134'
        }
        fill="none"
        stroke="#F5B82E"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle
        cx={mood === 'rubbing_hand' ? 62 : 24}
        cy={mood === 'rubbing_hand' ? 120 : 136}
        r="6.5"
        fill="#F7C9A9"
      />

      {/* Right arm & hand (red when hurt!) */}
      <path
        d={
          mood === 'hurt_hand'
            ? 'M 78 100 Q 98 94 104 106'
            : mood === 'rubbing_hand'
            ? 'M 78 100 Q 82 122 68 122'
            : 'M 78 100 Q 96 112 96 128'
        }
        fill="none"
        stroke="#F5B82E"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle
        cx={mood === 'hurt_hand' ? 105 : mood === 'rubbing_hand' ? 66 : 96}
        cy={mood === 'hurt_hand' ? 107 : mood === 'rubbing_hand' ? 122 : 130}
        r={redHand ? 9 : 6.5}
        fill={redHand ? '#F56565' : '#F7C9A9'}
        stroke={redHand ? '#C53030' : undefined}
        strokeWidth={redHand ? 2 : 0}
      />

      {/* Wavy chestnut hair & yellow clips */}
      <ellipse cx="26" cy="56" rx="12" ry="26" fill="#6B4226" />
      <ellipse cx="84" cy="56" rx="12" ry="26" fill="#6B4226" />
      <circle cx="55" cy="54" r="33" fill="#F7C9A9" />
      <path d="M 22 48 C 22 20, 88 20, 88 48 C 76 35, 64 35, 55 38 C 44 35, 32 36, 22 48 Z" fill="#6B4226" />
      <rect x="28" y="34" width="12" height="5" rx="2.5" fill="#F5B82E" />
      <rect x="70" y="34" width="12" height="5" rx="2.5" fill="#F5B82E" />

      <circle cx="35" cy="62" r="5.5" fill="#F29C85" opacity="0.45" />
      <circle cx="75" cy="62" r="5.5" fill="#F29C85" opacity="0.45" />

      <circle cx="42" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="68" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="43.5" cy="52.5" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="52.5" r="1.4" fill="#FFFFFF" />

      {isHurt && (
        <path d="M 45 73 Q 55 66 65 73" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {isSmiling && (
        <path
          d="M 43 66 Q 55 78 67 66 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}
