import React from 'react';

export type CircleKidMood = 'happy' | 'shouting' | 'sad_lost' | 'listening' | 'talking';

export function GoldenStar({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <polygon
        points="0,-18 5,-6 18,-6 8,2 12,15 0,7 -12,15 -8,2 -18,-6 -5,-6"
        fill="#FACC15"
        stroke="#B45309"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="-3" cy="-4" r="2.2" fill="#FFFBEB" />
    </g>
  );
}

export function MoleTalkingStick({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      {/* Wooden stick */}
      <rect x="-4" y="-8" width="8" height="72" rx="4" fill="#B7794B" stroke="#6B4226" strokeWidth="2.2" />
      {/* Ribbon bow */}
      <circle cx="0" cy="0" r="6" fill="#7C3AED" />
      {/* Cute velvet-brown little mole perched at the top */}
      <ellipse cx="0" cy="-22" rx="18" ry="20" fill="#5D4037" stroke="#3E2723" strokeWidth="2.3" />
      <ellipse cx="0" cy="-16" rx="11" ry="11" fill="#8D6E63" />
      {/* Tiny mole paws */}
      <ellipse cx="-14" cy="-16" rx="6" ry="4" fill="#FBCFE8" stroke="#9D174D" strokeWidth="1.5" />
      <ellipse cx="14" cy="-16" rx="6" ry="4" fill="#FBCFE8" stroke="#9D174D" strokeWidth="1.5" />
      {/* Tiny eyes & pink mole snout */}
      <circle cx="-6" cy="-27" r="2.3" fill="#1F2937" />
      <circle cx="6" cy="-27" r="2.3" fill="#1F2937" />
      <circle cx="0" cy="-21" r="4.2" fill="#F472B6" />
      <path d="M -5 -15 Q 0 -11 5 -15" fill="none" stroke="#FFF8EC" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

export function CircleRugBackdrop() {
  return (
    <g>
      {/* Classroom wall */}
      <rect x="0" y="0" width="800" height="310" fill="#FDF8EE" />
      <rect x="0" y="300" width="800" height="12" fill="#E3CEAE" />

      {/* Warm classroom window & sun banner */}
      <g transform="translate(88, 56)">
        <rect x="0" y="0" width="130" height="104" rx="12" fill="#DDF0FA" stroke="#C5A070" strokeWidth="4" />
        <line x1="65" y1="0" x2="65" y2="104" stroke="#C5A070" strokeWidth="3.5" />
        <line x1="0" y1="52" x2="130" y2="52" stroke="#C5A070" strokeWidth="3.5" />
        <circle cx="96" cy="28" r="14" fill="#FFF2B2" />
      </g>

      {/* Bookshelf on the right */}
      <g transform="translate(590, 148)">
        <rect x="0" y="0" width="160" height="152" rx="8" fill="#DFC096" stroke="#C5A070" strokeWidth="3" />
        <rect x="12" y="16" width="136" height="54" rx="4" fill="#C9A576" />
        <rect x="12" y="84" width="136" height="54" rx="4" fill="#C9A576" />
        <rect x="24" y="28" width="18" height="42" rx="3" fill="#D93829" />
        <rect x="46" y="32" width="16" height="38" rx="3" fill="#2B6CB0" />
        <rect x="66" y="26" width="20" height="44" rx="3" fill="#F5B82E" />
        <circle cx="116" cy="48" r="16" fill="#7C3AED" />
      </g>

      {/* Wooden classroom floor & big cozy circle-time rug */}
      <rect x="0" y="310" width="800" height="190" fill="#F2E4CE" />
      <ellipse cx="400" cy="410" rx="330" ry="76" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="4" />
      <ellipse cx="400" cy="410" rx="285" ry="60" fill="#EDE9FE" stroke="#FFFFFF" strokeWidth="3.5" strokeDasharray="10 8" />
    </g>
  );
}

export function PaulCharacter({
  mood = 'happy',
  facing = 'right',
  holdingStar = false,
  holdingStick = false,
}: {
  mood?: CircleKidMood;
  facing?: 'right' | 'left';
  holdingStar?: boolean;
  holdingStick?: boolean;
}) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="158" rx="34" ry="8" fill="#5B21B6" opacity="0.18" />

      {/* Sitting crossed legs */}
      <ellipse cx="38" cy="148" rx="18" ry="10" fill="#2B5278" />
      <ellipse cx="72" cy="148" rx="18" ry="10" fill="#2B5278" />

      {/* Yellow-gold sweater */}
      <rect x="28" y="90" width="54" height="54" rx="14" fill="#E09F1F" stroke="#92400E" strokeWidth="2" />

      {/* Arms */}
      <path d="M 28 100 Q 16 116 22 132" fill="none" stroke="#E09F1F" strokeWidth="10" strokeLinecap="round" />
      <circle cx="22" cy="134" r="6" fill="#F7C9A9" />
      <path d="M 82 100 Q 98 114 96 126" fill="none" stroke="#E09F1F" strokeWidth="10" strokeLinecap="round" />
      <circle cx="96" cy="127" r="6" fill="#F7C9A9" />

      {holdingStar && (
        <g transform="translate(102, 114)">
          <GoldenStar scale={0.78} />
        </g>
      )}
      {holdingStick && (
        <g transform="translate(102, 92) rotate(12)">
          <MoleTalkingStick scale={0.95} />
        </g>
      )}

      {/* Head & curly auburn hair */}
      <circle cx="55" cy="54" r="32" fill="#F7C9A9" />
      <circle cx="38" cy="28" r="13" fill="#9C4221" />
      <circle cx="55" cy="23" r="14" fill="#9C4221" />
      <circle cx="72" cy="28" r="13" fill="#9C4221" />

      <circle cx="36" cy="62" r="5" fill="#F29C85" opacity="0.45" />
      <circle cx="74" cy="62" r="5" fill="#F29C85" opacity="0.45" />

      <circle cx="42" cy="54" r="4" fill="#2B2520" />
      <circle cx="68" cy="54" r="4" fill="#2B2520" />
      <circle cx="43.3" cy="52.6" r="1.4" fill="#FFFFFF" />
      <circle cx="69.3" cy="52.6" r="1.4" fill="#FFFFFF" />

      {mood === 'shouting' ? (
        <circle cx="55" cy="71" r="7" fill="#C53030" stroke="#8C3328" strokeWidth="2" />
      ) : mood === 'listening' ? (
        <path d="M 47 70 Q 55 75 63 70" fill="none" stroke="#8C3328" strokeWidth="2.6" strokeLinecap="round" />
      ) : (
        <path d="M 44 66 Q 55 77 66 66 Z" fill="#C53030" stroke="#8C3328" strokeWidth="2" strokeLinejoin="round" />
      )}
    </g>
  );
}

export function AnaisCharacter({
  mood = 'happy',
  facing = 'left',
  holdingStar = false,
  holdingStick = false,
}: {
  mood?: CircleKidMood;
  facing?: 'right' | 'left';
  holdingStar?: boolean;
  holdingStick?: boolean;
}) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="158" rx="34" ry="8" fill="#5B21B6" opacity="0.18" />

      {/* Sitting legs */}
      <ellipse cx="38" cy="148" rx="18" ry="10" fill="#4C1D95" />
      <ellipse cx="72" cy="148" rx="18" ry="10" fill="#4C1D95" />

      {/* Berry-pink sweater */}
      <rect x="28" y="90" width="54" height="54" rx="14" fill="#DB2777" stroke="#9D174D" strokeWidth="2" />

      {/* Arms */}
      <path d="M 28 100 Q 16 116 22 132" fill="none" stroke="#DB2777" strokeWidth="10" strokeLinecap="round" />
      <circle cx="22" cy="134" r="6" fill="#E8B490" />
      <path d="M 82 100 Q 98 114 96 126" fill="none" stroke="#DB2777" strokeWidth="10" strokeLinecap="round" />
      <circle cx="96" cy="127" r="6" fill="#E8B490" />

      {holdingStar && (
        <g transform="translate(102, 114)">
          <GoldenStar scale={0.78} />
        </g>
      )}
      {holdingStick && (
        <g transform="translate(102, 92) rotate(12)">
          <MoleTalkingStick scale={0.95} />
        </g>
      )}

      {/* Pigtails & head */}
      <circle cx="22" cy="46" r="11" fill="#4A2E1B" />
      <circle cx="88" cy="46" r="11" fill="#4A2E1B" />
      <circle cx="29" cy="44" r="4" fill="#FACC15" />
      <circle cx="81" cy="44" r="4" fill="#FACC15" />
      <circle cx="55" cy="54" r="32" fill="#E8B490" />
      <path d="M 23 48 C 23 18, 87 18, 87 48 C 75 34, 62 34, 55 37 C 44 34, 32 36, 23 48 Z" fill="#4A2E1B" />

      <circle cx="36" cy="62" r="5" fill="#E07A68" opacity="0.45" />
      <circle cx="74" cy="62" r="5" fill="#E07A68" opacity="0.45" />

      <circle cx="42" cy="54" r="4" fill="#2B2520" />
      <circle cx="68" cy="54" r="4" fill="#2B2520" />
      <circle cx="43.3" cy="52.6" r="1.4" fill="#FFFFFF" />
      <circle cx="69.3" cy="52.6" r="1.4" fill="#FFFFFF" />

      {mood === 'shouting' ? (
        <circle cx="55" cy="71" r="7" fill="#C53030" stroke="#8C3328" strokeWidth="2" />
      ) : mood === 'listening' ? (
        <path d="M 47 70 Q 55 75 63 70" fill="none" stroke="#8C3328" strokeWidth="2.6" strokeLinecap="round" />
      ) : (
        <path d="M 44 66 Q 55 77 66 66 Z" fill="#C53030" stroke="#8C3328" strokeWidth="2" strokeLinejoin="round" />
      )}
    </g>
  );
}

export function LucasCharacter({
  mood = 'happy',
  facing = 'right',
  holdingStar = false,
  holdingStick = false,
}: {
  mood?: CircleKidMood;
  facing?: 'right' | 'left';
  holdingStar?: boolean;
  holdingStick?: boolean;
}) {
  const isSad = mood === 'sad_lost';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="158" rx="34" ry="8" fill="#5B21B6" opacity="0.18" />

      {/* Sitting crossed legs */}
      <ellipse cx="38" cy="148" rx="18" ry="10" fill="#1E4E8C" />
      <ellipse cx="72" cy="148" rx="18" ry="10" fill="#1E4E8C" />

      {/* Calm blue sweater */}
      <rect x="28" y="90" width="54" height="54" rx="14" fill="#2B6CB0" stroke="#1E4E8C" strokeWidth="2" />

      {/* Arms */}
      <path d="M 28 100 Q 16 116 22 132" fill="none" stroke="#2B6CB0" strokeWidth="10" strokeLinecap="round" />
      <circle cx="22" cy="134" r="6" fill="#F7C9A9" />
      <path d="M 82 100 Q 98 114 96 126" fill="none" stroke="#2B6CB0" strokeWidth="10" strokeLinecap="round" />
      <circle cx="96" cy="127" r="6" fill="#F7C9A9" />

      {holdingStar && (
        <g transform="translate(102, 114)">
          <GoldenStar scale={0.78} />
        </g>
      )}
      {holdingStick && (
        <g transform="translate(102, 92) rotate(12)">
          <MoleTalkingStick scale={0.95} />
        </g>
      )}

      {/* Head tilted slightly down when sad_lost */}
      <g transform={isSad ? 'translate(0, 8) rotate(8, 55, 58)' : undefined}>
        <circle cx="55" cy="54" r="32" fill="#F7C9A9" />
        <path d="M 23 48 C 23 18, 87 18, 87 48 C 75 34, 62 34, 55 37 C 44 34, 32 36, 23 48 Z" fill="#6B4226" />

        <circle cx="36" cy="62" r="5" fill="#F29C85" opacity="0.42" />
        <circle cx="74" cy="62" r="5" fill="#F29C85" opacity="0.42" />

        <circle cx="42" cy="54" r="4" fill="#2B2520" />
        <circle cx="68" cy="54" r="4" fill="#2B2520" />
        <circle cx="43.3" cy="52.6" r="1.4" fill="#FFFFFF" />
        <circle cx="69.3" cy="52.6" r="1.4" fill="#FFFFFF" />

        {isSad ? (
          <path d="M 46 74 Q 55 68 64 74" fill="none" stroke="#8C3328" strokeWidth="2.8" strokeLinecap="round" />
        ) : mood === 'listening' ? (
          <path d="M 47 70 Q 55 75 63 70" fill="none" stroke="#8C3328" strokeWidth="2.6" strokeLinecap="round" />
        ) : (
          <path d="M 44 66 Q 55 77 66 66 Z" fill="#C53030" stroke="#8C3328" strokeWidth="2" strokeLinejoin="round" />
        )}
      </g>
    </g>
  );
}
