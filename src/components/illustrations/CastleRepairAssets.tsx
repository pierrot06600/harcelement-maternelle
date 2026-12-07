import React from 'react';

export type GastonMood = 'happy' | 'angry' | 'sulking' | 'calm' | 'kind';
export type ChloeMood = 'happy' | 'angry' | 'sad' | 'kind';

export function WoodenBrick({
  color = 'yellow',
  scale = 1,
}: {
  color?: 'red' | 'yellow' | 'blue' | 'green' | 'orange';
  scale?: number;
}) {
  const palette: Record<string, { fill: string; stroke: string; top: string }> = {
    red: { fill: '#DC2626', stroke: '#991B1B', top: '#F87171' },
    yellow: { fill: '#FACC15', stroke: '#B45309', top: '#FEF08A' },
    blue: { fill: '#2B6CB0', stroke: '#1E4E8C', top: '#63B3ED' },
    green: { fill: '#2F855A', stroke: '#1E5C3D', top: '#68D391' },
    orange: { fill: '#E07A2F', stroke: '#9C4221', top: '#FBD38D' },
  };
  const c = palette[color] ?? palette.yellow;

  return (
    <g transform={`scale(${scale})`}>
      <rect
        x="-22"
        y="-14"
        width="44"
        height="26"
        rx="5"
        fill={c.fill}
        stroke={c.stroke}
        strokeWidth="2.4"
      />
      <rect x="-18" y="-11" width="36" height="6" rx="2.5" fill={c.top} opacity="0.65" />
    </g>
  );
}

export function ConstructionCornerBackdrop({ showCushion = false }: { showCushion?: boolean }) {
  return (
    <g>
      {/* Classroom wall */}
      <rect x="0" y="0" width="800" height="310" fill="#FDF8EE" />
      <rect x="0" y="300" width="800" height="12" fill="#E3CEAE" />

      {/* Construction corner poster */}
      <g transform="translate(80, 58)">
        <rect x="0" y="0" width="128" height="96" rx="10" fill="#FFFDF9" stroke="#C5A070" strokeWidth="3.5" />
        <rect x="24" y="54" width="26" height="24" rx="3" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        <rect x="52" y="54" width="26" height="24" rx="3" fill="#2B6CB0" stroke="#1E4E8C" strokeWidth="2" />
        <rect x="38" y="30" width="26" height="24" rx="3" fill="#DC2626" stroke="#991B1B" strokeWidth="2" />
        <polygon points="36,30 51,12 66,30" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2" />
      </g>

      {/* Wooden block shelf on the right */}
      <g transform="translate(605, 146)">
        <rect x="0" y="0" width="146" height="154" rx="8" fill="#DFC096" stroke="#C5A070" strokeWidth="3" />
        <rect x="12" y="18" width="122" height="50" rx="4" fill="#C9A576" />
        <rect x="12" y="84" width="122" height="52" rx="4" fill="#C9A576" />
        <rect x="24" y="42" width="28" height="22" rx="3" fill="#E07A2F" />
        <rect x="58" y="42" width="28" height="22" rx="3" fill="#FACC15" />
        <rect x="94" y="34" width="26" height="30" rx="3" fill="#2B6CB0" />
        <rect x="28" y="106" width="38" height="24" rx="4" fill="#DC2626" />
        <rect x="76" y="106" width="42" height="24" rx="4" fill="#2F855A" />
      </g>

      {/* Floor & cozy construction play rug */}
      <rect x="0" y="310" width="800" height="190" fill="#F2E4CE" />
      <rect x="110" y="342" width="580" height="132" rx="28" fill="#FEEBC8" stroke="#D97706" strokeWidth="4" />
      <rect
        x="128"
        y="356"
        width="544"
        height="104"
        rx="20"
        fill="#FFFBEB"
        stroke="#F59E0B"
        strokeWidth="3"
        strokeDasharray="10 8"
      />

      {showCushion && (
        <g transform="translate(595, 368)">
          <ellipse cx="0" cy="20" rx="52" ry="18" fill="#99F6E4" stroke="#0F766E" strokeWidth="3" />
          <ellipse cx="0" cy="14" rx="44" ry="13" fill="#CCFBF1" />
        </g>
      )}
    </g>
  );
}

export function WoodenCastle({
  variant = 'built',
}: {
  variant?: 'built' | 'fallen' | 'rebuilt_strong';
}) {
  if (variant === 'fallen') {
    return (
      <g>
        {/* Scattered fallen wooden bricks on the rug */}
        <g transform="translate(-85, 118) rotate(-18)">
          <WoodenBrick color="blue" scale={0.95} />
        </g>
        <g transform="translate(-32, 128) rotate(12)">
          <WoodenBrick color="yellow" scale={0.95} />
        </g>
        <g transform="translate(22, 114) rotate(-25)">
          <WoodenBrick color="green" scale={0.95} />
        </g>
        <g transform="translate(76, 128) rotate(19)">
          <WoodenBrick color="red" scale={1.05} />
        </g>
        <g transform="translate(-52, 95) rotate(32)">
          <polygon points="-22,12 0,-18 22,12" fill="#E07A2F" stroke="#9C4221" strokeWidth="2.4" />
        </g>
        <g transform="translate(48, 96) rotate(-28)">
          <polygon points="-22,12 0,-18 22,12" fill="#2B6CB0" stroke="#1E4E8C" strokeWidth="2.4" />
        </g>
      </g>
    );
  }

  return (
    <g>
      {/* Castle base shadow */}
      <ellipse cx="0" cy="134" rx="88" ry="12" fill="#B45309" opacity="0.2" />

      {/* Bottom row of wooden castle bricks */}
      <rect x="-78" y="96" width="50" height="34" rx="4" fill="#E8C38E" stroke="#9C6B3B" strokeWidth="2.5" />
      <rect x="-25" y="96" width="50" height="34" rx="4" fill="#2B6CB0" stroke="#1E4E8C" strokeWidth="2.5" />
      <rect x="28" y="96" width="50" height="34" rx="4" fill="#E8C38E" stroke="#9C6B3B" strokeWidth="2.5" />

      {/* Middle row */}
      <rect x="-66" y="62" width="44" height="34" rx="4" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
      <rect x="-20" y="62" width="40" height="34" rx="4" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
      <rect x="22" y="62" width="44" height="34" rx="4" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />

      {/* Side castle turrets */}
      <polygon points="-70,62 -44,30 -18,62" fill="#2B6CB0" stroke="#1E4E8C" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="18,62 44,30 70,62" fill="#E07A2F" stroke="#9C4221" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Center tower & red brick / extra-strong flag */}
      <rect x="-26" y="28" width="52" height="34" rx="4" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
      {variant === 'rebuilt_strong' && (
        <g>
          <rect x="-22" y="-4" width="44" height="32" rx="4" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          <polygon points="-28,-4 0,-36 28,-4" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="0" y1="-36" x2="0" y2="-56" stroke="#6B4226" strokeWidth="3" strokeLinecap="round" />
          <polygon points="0,-56 22,-48 0,-40" fill="#2F855A" />
        </g>
      )}
    </g>
  );
}

export function GastonCharacter({
  mood = 'happy',
  facing = 'right',
  holdingBrick = null,
}: {
  mood?: GastonMood;
  facing?: 'right' | 'left';
  holdingBrick?: 'red' | 'yellow' | null;
}) {
  const isAngry = mood === 'angry';
  const isSulking = mood === 'sulking';
  const isCalm = mood === 'calm' || mood === 'kind';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="185" rx="30" ry="8" fill="#78350F" opacity="0.2" />

      {/* Shoes & legs */}
      <rect x="37" y="146" width="14" height="34" rx="6" fill="#2B5278" />
      <rect x="59" y="146" width="14" height="34" rx="6" fill="#2B5278" />
      <ellipse cx="44" cy="180" rx="11" ry="6" fill="#DC2626" />
      <ellipse cx="66" cy="180" rx="11" ry="6" fill="#DC2626" />

      {/* Warm terracotta sweater */}
      <rect x="31" y="92" width="48" height="58" rx="14" fill="#D97724" stroke="#9C4221" strokeWidth="2" />

      {/* Arms */}
      {isSulking ? (
        <>
          {/* Crossed arms sulking */}
          <path d="M 30 104 Q 52 122 72 112" fill="none" stroke="#B45309" strokeWidth="10" strokeLinecap="round" />
          <path d="M 80 104 Q 58 122 38 112" fill="none" stroke="#D97724" strokeWidth="10" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M 31 100 Q 16 116 21 133" fill="none" stroke="#D97724" strokeWidth="10" strokeLinecap="round" />
          <circle cx="21" cy="135" r="6" fill="#F7C9A9" />
          <path
            d={isAngry || holdingBrick ? 'M 79 100 Q 98 104 106 108' : 'M 79 100 Q 94 116 89 133'}
            fill="none"
            stroke="#D97724"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx={isAngry || holdingBrick ? 106 : 89} cy={isAngry || holdingBrick ? 108 : 135} r="6" fill="#F7C9A9" />
        </>
      )}

      {holdingBrick && (
        <g transform="translate(116, 104) scale(0.75)">
          <WoodenBrick color={holdingBrick} />
        </g>
      )}

      {/* Head & curly dark hair */}
      <circle cx="55" cy="54" r="32" fill="#F7C9A9" />
      <circle cx="38" cy="28" r="13" fill="#4A2E1B" />
      <circle cx="55" cy="23" r="14" fill="#4A2E1B" />
      <circle cx="72" cy="28" r="13" fill="#4A2E1B" />
      <circle cx="28" cy="39" r="9" fill="#4A2E1B" />
      <circle cx="82" cy="39" r="9" fill="#4A2E1B" />

      {/* Cheeks */}
      <circle cx="36" cy="62" r="5" fill="#F29C85" opacity={isAngry ? 0.72 : 0.45} />
      <circle cx="74" cy="62" r="5" fill="#F29C85" opacity={isAngry ? 0.72 : 0.45} />

      {/* Eyes & brows */}
      {isAngry || isSulking ? (
        <>
          <line x1="35" y1="45" x2="48" y2="50" stroke="#4A2E1B" strokeWidth="3" strokeLinecap="round" />
          <line x1="75" y1="45" x2="62" y2="50" stroke="#4A2E1B" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : null}

      {isCalm && mood === 'calm' ? (
        <>
          <path d="M 37 54 Q 43 58 49 54" fill="none" stroke="#2B2520" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 61 54 Q 67 58 73 54" fill="none" stroke="#2B2520" strokeWidth="2.8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="42" cy="55" r="4" fill="#2B2520" />
          <circle cx="68" cy="55" r="4" fill="#2B2520" />
          <circle cx="43.3" cy="53.6" r="1.4" fill="#FFFFFF" />
          <circle cx="69.3" cy="53.6" r="1.4" fill="#FFFFFF" />
        </>
      )}

      {/* Mouth */}
      {isAngry ? (
        <circle cx="55" cy="72" r="7" fill="#C53030" stroke="#8C3328" strokeWidth="2" />
      ) : isSulking ? (
        <path d="M 45 74 Q 55 67 65 74" fill="none" stroke="#8C3328" strokeWidth="2.8" strokeLinecap="round" />
      ) : mood === 'calm' ? (
        <circle cx="55" cy="71" r="4.5" fill="#E07A68" />
      ) : (
        <path d="M 44 66 Q 55 77 66 66 Z" fill="#C53030" stroke="#8C3328" strokeWidth="2" strokeLinejoin="round" />
      )}
    </g>
  );
}

export function ChloeCharacter({
  mood = 'happy',
  facing = 'left',
  sitting = false,
  holdingBrick = null,
}: {
  mood?: ChloeMood;
  facing?: 'right' | 'left';
  sitting?: boolean;
  holdingBrick?: 'yellow' | null;
}) {
  const isAngry = mood === 'angry';
  const isSad = mood === 'sad';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy={sitting ? 158 : 185} rx="32" ry="8" fill="#0F766E" opacity="0.2" />

      {sitting ? (
        <>
          <ellipse cx="38" cy="148" rx="18" ry="10" fill="#1E4E8C" />
          <ellipse cx="72" cy="148" rx="18" ry="10" fill="#1E4E8C" />
        </>
      ) : (
        <>
          <rect x="37" y="146" width="14" height="34" rx="6" fill="#1E4E8C" />
          <rect x="59" y="146" width="14" height="34" rx="6" fill="#1E4E8C" />
          <ellipse cx="44" cy="180" rx="11" ry="6" fill="#FACC15" />
          <ellipse cx="66" cy="180" rx="11" ry="6" fill="#FACC15" />
        </>
      )}

      {/* Teal sweater */}
      <rect x="31" y="92" width="48" height="56" rx="14" fill="#0F766E" stroke="#115E59" strokeWidth="2" />

      {/* Arms */}
      <path d="M 31 100 Q 16 116 21 133" fill="none" stroke="#0F766E" strokeWidth="10" strokeLinecap="round" />
      <circle cx="21" cy="135" r="6" fill="#F2C2A2" />
      <path
        d={isAngry || holdingBrick ? 'M 79 100 Q 96 105 103 112' : 'M 79 100 Q 94 116 89 133'}
        fill="none"
        stroke="#0F766E"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx={isAngry || holdingBrick ? 103 : 89} cy={isAngry || holdingBrick ? 112 : 135} r="6" fill="#F2C2A2" />

      {holdingBrick && (
        <g transform="translate(112, 108) scale(0.75)">
          <WoodenBrick color={holdingBrick} />
        </g>
      )}

      {/* Bobbed brown hair & teal headband */}
      <path d="M 19 68 C 19 20, 91 20, 91 68 L 85 84 L 25 84 Z" fill="#6B4226" />
      <circle cx="55" cy="54" r="31" fill="#F2C2A2" />
      <path d="M 24 46 C 28 20, 82 20, 86 46 C 74 33, 60 33, 55 37 C 44 33, 33 36, 24 46 Z" fill="#6B4226" />
      <path d="M 27 38 Q 55 21 83 38" fill="none" stroke="#14B8A6" strokeWidth="5.5" strokeLinecap="round" />

      {/* Cheeks */}
      <circle cx="36" cy="62" r="5" fill="#E07A68" opacity={isAngry ? 0.72 : 0.45} />
      <circle cx="74" cy="62" r="5" fill="#E07A68" opacity={isAngry ? 0.72 : 0.45} />

      {isAngry && (
        <>
          <line x1="35" y1="45" x2="48" y2="50" stroke="#4A2E1B" strokeWidth="3" strokeLinecap="round" />
          <line x1="75" y1="45" x2="62" y2="50" stroke="#4A2E1B" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      <circle cx="42" cy="55" r="4" fill="#2B2520" />
      <circle cx="68" cy="55" r="4" fill="#2B2520" />
      <circle cx="43.3" cy="53.6" r="1.4" fill="#FFFFFF" />
      <circle cx="69.3" cy="53.6" r="1.4" fill="#FFFFFF" />

      {isAngry ? (
        <circle cx="55" cy="72" r="6.5" fill="#C53030" stroke="#8C3328" strokeWidth="2" />
      ) : isSad ? (
        <path d="M 46 74 Q 55 67 64 74" fill="none" stroke="#8C3328" strokeWidth="2.8" strokeLinecap="round" />
      ) : (
        <path d="M 44 66 Q 55 77 66 66 Z" fill="#C53030" stroke="#8C3328" strokeWidth="2" strokeLinejoin="round" />
      )}
    </g>
  );
}
