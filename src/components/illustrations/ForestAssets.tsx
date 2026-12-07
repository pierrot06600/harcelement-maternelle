import React from 'react';

export type GaspardMood = 'jumping' | 'gentle' | 'smiling' | 'helping' | 'patient' | 'happy';
export type LilaMood = 'lonely' | 'shy' | 'laughing' | 'slipping' | 'happy';

export function ForestRock({
  scale = 1,
  variant = 'round',
}: {
  scale?: number;
  variant?: 'round' | 'tall';
}) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="24" rx="46" ry="9" fill="#4A7C59" opacity="0.22" />
      {variant === 'tall' ? (
        <path
          d="M -44 22 C -46 -12, -24 -34, 4 -32 C 30 -30, 46 -6, 44 22 Z"
          fill="#94A3B8"
          stroke="#64748B"
          strokeWidth="2.8"
        />
      ) : (
        <path
          d="M -46 22 C -46 -2, -24 -18, 2 -18 C 28 -18, 46 -2, 46 22 Z"
          fill="#CBD5E1"
          stroke="#64748B"
          strokeWidth="2.8"
        />
      )}
      <path
        d={variant === 'tall' ? 'M -24 -16 Q 0 -26 22 -14' : 'M -24 -6 Q 0 -13 22 -5'}
        fill="none"
        stroke="#F8FAFC"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
  );
}

export function YellowBush({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="48" rx="88" ry="14" fill="#3F7D4E" opacity="0.24" />
      {/* Leafy warm yellow-gold bush */}
      <circle cx="-48" cy="18" r="36" fill="#EAB308" stroke="#B45309" strokeWidth="2.8" />
      <circle cx="48" cy="18" r="36" fill="#EAB308" stroke="#B45309" strokeWidth="2.8" />
      <circle cx="-22" cy="-12" r="42" fill="#FACC15" stroke="#B45309" strokeWidth="2.8" />
      <circle cx="24" cy="-10" r="40" fill="#FACC15" stroke="#B45309" strokeWidth="2.8" />
      <circle cx="0" cy="12" r="44" fill="#FDE047" />
      {/* Soft blossom highlights */}
      <circle cx="-30" cy="-12" r="6" fill="#FFFBEB" />
      <circle cx="18" cy="-18" r="7" fill="#FFFBEB" />
      <circle cx="38" cy="12" r="5.5" fill="#FFFBEB" />
      <circle cx="-46" cy="20" r="5" fill="#FFFBEB" />
    </g>
  );
}

export function SoftForestBackdrop({
  showSlope = false,
  showDistantFriends = false,
}: {
  showSlope?: boolean;
  showDistantFriends?: boolean;
}) {
  return (
    <g>
      {/* Gentle mint-cream forest sky */}
      <rect x="0" y="0" width="800" height="330" fill="#EDF9F1" />
      <circle cx="670" cy="76" r="42" fill="#FFF2B2" opacity="0.9" />
      <circle cx="670" cy="76" r="56" fill="#FFF2B2" opacity="0.35" />

      {/* Soft distant hills */}
      <path d="M 0 268 Q 200 205 410 258 T 800 245 L 800 340 L 0 340 Z" fill="#C6E9CE" />
      <path d="M 0 295 Q 240 250 510 288 T 800 282 L 800 360 L 0 360 Z" fill="#A9DFB6" />

      {/* Distant little friends playing hide-and-seek behind bushes (Page 2) */}
      {showDistantFriends && (
        <g opacity="0.88">
          <g transform="translate(520, 232)">
            {/* Distant green bush */}
            <circle cx="0" cy="22" r="24" fill="#52B788" />
            <circle cx="24" cy="24" r="20" fill="#40916C" />
            {/* Tiny bunny ears peeking */}
            <ellipse cx="-6" cy="-4" rx="5" ry="14" fill="#FFFDF9" stroke="#C5A070" strokeWidth="1.5" />
            <ellipse cx="6" cy="-6" rx="5" ry="14" fill="#FFFDF9" stroke="#C5A070" strokeWidth="1.5" />
            <circle cx="0" cy="12" r="10" fill="#FFFDF9" />
            <circle cx="-3" cy="10" r="1.5" fill="#2B2520" />
            <circle cx="3" cy="10" r="1.5" fill="#2B2520" />
          </g>
          <g transform="translate(650, 228)">
            <circle cx="0" cy="22" r="22" fill="#52B788" />
            {/* Tiny squirrel peeking */}
            <circle cx="-10" cy="8" r="9" fill="#B7794B" />
            <circle cx="-13" cy="0" r="3.5" fill="#B7794B" />
            <circle cx="-7" cy="0" r="3.5" fill="#B7794B" />
            <circle cx="-10" cy="8" r="1.5" fill="#2B2520" />
          </g>
        </g>
      )}

      {/* Meadow ground */}
      <rect x="0" y="308" width="800" height="192" fill="#95D5A2" />
      <ellipse cx="420" cy="410" rx="360" ry="74" fill="#A8E1B4" />

      {/* Optional little grassy slope (petit talus) */}
      {showSlope && (
        <g>
          <path
            d="M 420 450 Q 560 315 790 342 L 800 500 L 400 500 Z"
            fill="#74C686"
            stroke="#52A366"
            strokeWidth="3"
          />
          <path
            d="M 465 430 Q 595 335 765 352"
            fill="none"
            stroke="#B7E4C0"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>
      )}

      {/* Grand Arbre on the left */}
      <g transform="translate(115, 65)">
        <ellipse cx="35" cy="312" rx="95" ry="20" fill="#3F7D4E" opacity="0.22" />
        {/* Trunk & roots */}
        <path
          d="M 10 155 Q 18 245 0 308 L 70 308 Q 52 245 60 155 Z"
          fill="#8D5B3A"
          stroke="#633D24"
          strokeWidth="3"
        />
        <path d="M 28 195 Q 32 238 26 276" fill="none" stroke="#633D24" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        {/* Lush leafy canopy */}
        <circle cx="-25" cy="112" r="58" fill="#2F855A" stroke="#1E5C3D" strokeWidth="3" />
        <circle cx="92" cy="115" r="56" fill="#2F855A" stroke="#1E5C3D" strokeWidth="3" />
        <circle cx="35" cy="52" r="68" fill="#38A169" stroke="#1E5C3D" strokeWidth="3" />
        <circle cx="8" cy="112" r="56" fill="#38A169" />
        <circle cx="62" cy="108" r="52" fill="#48BB78" />
        <circle cx="35" cy="68" r="46" fill="#48BB78" />
        {/* Warm little leaves */}
        <circle cx="-12" cy="76" r="10" fill="#81E6A2" opacity="0.55" />
        <circle cx="66" cy="54" r="12" fill="#81E6A2" opacity="0.55" />
      </g>

      {/* Soft wildflower tufts */}
      <g>
        <circle cx="290" cy="442" r="5" fill="#FFFDF9" />
        <circle cx="290" cy="442" r="2.2" fill="#F5B82E" />
        <circle cx="525" cy="458" r="5.5" fill="#FFFDF9" />
        <circle cx="525" cy="458" r="2.4" fill="#F5B82E" />
        <circle cx="685" cy="445" r="5" fill="#FFFDF9" />
        <circle cx="685" cy="445" r="2.2" fill="#F5B82E" />
      </g>
    </g>
  );
}

export function GaspardFox({
  mood = 'happy',
  facing = 'right',
  sitting = false,
}: {
  mood?: GaspardMood;
  facing?: 'right' | 'left';
  sitting?: boolean;
}) {
  const isJumping = mood === 'jumping';
  const isHelping = mood === 'helping';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-120, 0)' : undefined}>
      {/* Ground shadow */}
      <ellipse cx="60" cy="144" rx="34" ry="8" fill="#276749" opacity="0.22" />

      {/* Fluffy fox tail with white tip */}
      <path
        d={
          sitting
            ? 'M 34 126 C 2 126, -6 96, 14 82 C 26 74, 42 94, 40 120 Z'
            : 'M 34 114 C 0 112, -8 76, 14 66 C 28 60, 42 84, 42 110 Z'
        }
        fill="#E06D22"
        stroke="#9C4212"
        strokeWidth="2.5"
      />
      <path
        d={sitting ? 'M 6 96 C 6 86, 12 80, 18 82 C 20 88, 16 96, 6 96 Z' : 'M 4 82 C 6 70, 14 64, 20 68 C 22 76, 16 84, 4 82 Z'}
        fill="#FFF8EC"
      />

      {/* Legs */}
      {sitting ? (
        <g>
          <ellipse cx="46" cy="134" rx="12" ry="8" fill="#4A2E1B" />
          <ellipse cx="76" cy="134" rx="12" ry="8" fill="#4A2E1B" />
        </g>
      ) : (
        <g>
          <rect
            x="40"
            y={isJumping ? 106 : 112}
            width="12"
            height="28"
            rx="6"
            fill="#4A2E1B"
            transform={isJumping ? 'rotate(14, 46, 112)' : undefined}
          />
          <rect
            x="66"
            y={isJumping ? 106 : 112}
            width="12"
            height="28"
            rx="6"
            fill="#4A2E1B"
            transform={isJumping ? 'rotate(-16, 72, 112)' : undefined}
          />
        </g>
      )}

      {/* Body */}
      <ellipse cx="60" cy={sitting ? 106 : 98} rx="27" ry="30" fill="#E06D22" stroke="#9C4212" strokeWidth="2.5" />
      <ellipse cx="64" cy={sitting ? 108 : 100} rx="16" ry="22" fill="#FFF8EC" />

      {/* Arms / paws */}
      <path
        d={
          isHelping
            ? 'M 80 86 Q 104 78 116 84'
            : isJumping
            ? 'M 78 84 Q 98 68 104 76'
            : 'M 76 88 Q 90 100 84 114'
        }
        fill="none"
        stroke="#E06D22"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle
        cx={isHelping ? 117 : isJumping ? 104 : 84}
        cy={isHelping ? 84 : isJumping ? 76 : 115}
        r="5.5"
        fill="#4A2E1B"
      />

      <path
        d={isJumping ? 'M 40 84 Q 24 70 20 80' : 'M 42 88 Q 30 102 36 114'}
        fill="none"
        stroke="#E06D22"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx={isJumping ? 20 : 36} cy={isJumping ? 80 : 115} r="5.5" fill="#4A2E1B" />

      {/* Pointed fox ears */}
      <polygon points="32,36 28,6 52,24" fill="#E06D22" stroke="#9C4212" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="35,32 32,14 47,25" fill="#FFF8EC" />
      <polygon points="88,36 92,6 68,24" fill="#E06D22" stroke="#9C4212" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="85,32 88,14 73,25" fill="#FFF8EC" />

      {/* Head */}
      <ellipse cx="60" cy="48" rx="34" ry="27" fill="#E06D22" stroke="#9C4212" strokeWidth="2.5" />
      {/* Cream fox cheeks */}
      <path d="M 27 50 Q 44 44 60 62 Q 76 44 93 50 Q 86 73 60 74 Q 34 73 27 50 Z" fill="#FFF8EC" />

      {/* Rosy cheeks */}
      <circle cx="40" cy="57" r="4.5" fill="#F29C85" opacity="0.55" />
      <circle cx="80" cy="57" r="4.5" fill="#F29C85" opacity="0.55" />

      {/* Bright friendly eyes */}
      <circle cx="47" cy="44" r="4" fill="#2B2520" />
      <circle cx="73" cy="44" r="4" fill="#2B2520" />
      <circle cx="48.4" cy="42.6" r="1.4" fill="#FFFFFF" />
      <circle cx="74.4" cy="42.6" r="1.4" fill="#FFFFFF" />

      {/* Nose & warm smile */}
      <ellipse cx="60" cy="56" rx="5" ry="3.8" fill="#2B2520" />
      <path
        d={mood === 'gentle' || mood === 'patient' ? 'M 51 64 Q 60 70 69 64' : 'M 50 63 Q 60 73 70 63'}
        fill="none"
        stroke="#7C2D12"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </g>
  );
}

export function LilaDoe({
  mood = 'happy',
  facing = 'left',
  sitting = false,
}: {
  mood?: LilaMood;
  facing?: 'right' | 'left';
  sitting?: boolean;
}) {
  const isLonely = mood === 'lonely';
  const isLaughing = mood === 'laughing' || mood === 'happy';
  const isShy = mood === 'shy';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-120, 0)' : undefined}>
      {/* Shadow */}
      <ellipse cx="60" cy="148" rx="34" ry="8" fill="#276749" opacity="0.22" />

      {/* Little fluffy tail */}
      <ellipse cx="28" cy={sitting ? 120 : 108} rx="9" ry="7" fill="#FFF8EC" stroke="#A66B38" strokeWidth="2" />

      {/* Legs & delicate hooves */}
      {sitting ? (
        <g>
          <ellipse cx="44" cy="138" rx="13" ry="7" fill="#B57542" />
          <ellipse cx="76" cy="138" rx="13" ry="7" fill="#B57542" />
          <circle cx="34" cy="139" r="5" fill="#4A2E1B" />
          <circle cx="86" cy="139" r="5" fill="#4A2E1B" />
        </g>
      ) : (
        <g>
          <rect x="42" y="114" width="10" height="30" rx="5" fill="#B57542" />
          <rect x="68" y="114" width="10" height="30" rx="5" fill="#B57542" />
          <rect x="42" y="137" width="10" height="8" rx="3" fill="#4A2E1B" />
          <rect x="68" y="137" width="10" height="8" rx="3" fill="#4A2E1B" />
        </g>
      )}

      {/* Body with fawn spots */}
      <ellipse cx="58" cy={sitting ? 110 : 102} rx="27" ry="29" fill="#C88A55" stroke="#8C582B" strokeWidth="2.5" />
      <ellipse cx="64" cy={sitting ? 112 : 104} rx="15" ry="20" fill="#FCEAD4" />
      <circle cx="42" cy={sitting ? 102 : 94} r="4" fill="#FFF8EC" opacity="0.85" />
      <circle cx="48" cy={sitting ? 115 : 107} r="3.2" fill="#FFF8EC" opacity="0.85" />
      <circle cx="38" cy={sitting ? 116 : 108} r="2.8" fill="#FFF8EC" opacity="0.85" />

      {/* Arms */}
      <path
        d={
          mood === 'slipping'
            ? 'M 78 90 Q 98 76 106 84'
            : 'M 76 92 Q 90 104 86 116'
        }
        fill="none"
        stroke="#C88A55"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx={mood === 'slipping' ? 106 : 86} cy={mood === 'slipping' ? 84 : 117} r="5" fill="#4A2E1B" />

      <path d="M 42 92 Q 30 104 34 116" fill="none" stroke="#C88A55" strokeWidth="9" strokeLinecap="round" />
      <circle cx="34" cy="117" r="5" fill="#4A2E1B" />

      {/* Expressive Doe Ears — drooped when lonely, perked up otherwise */}
      <g transform={isLonely ? 'rotate(-28, 36, 36)' : 'rotate(-10, 36, 36)'}>
        <ellipse cx="26" cy="24" rx="11" ry="20" fill="#C88A55" stroke="#8C582B" strokeWidth="2.3" />
        <ellipse cx="27" cy="25" rx="6" ry="13" fill="#F8C8C4" />
      </g>
      <g transform={isLonely ? 'rotate(28, 84, 36)' : 'rotate(10, 84, 36)'}>
        <ellipse cx="94" cy="24" rx="11" ry="20" fill="#C88A55" stroke="#8C582B" strokeWidth="2.3" />
        <ellipse cx="93" cy="25" rx="6" ry="13" fill="#F8C8C4" />
      </g>

      {/* Head */}
      <ellipse cx="60" cy="49" rx="30" ry="27" fill="#C88A55" stroke="#8C582B" strokeWidth="2.5" />
      {/* Soft forehead tuft & cream muzzle */}
      <ellipse cx="60" cy="62" rx="17" ry="13" fill="#FCEAD4" />
      <ellipse cx="60" cy="31" rx="8" ry="5" fill="#B57542" />

      {/* Rosy cheeks */}
      <circle cx="39" cy="56" r="4.5" fill="#F29C85" opacity="0.5" />
      <circle cx="81" cy="56" r="4.5" fill="#F29C85" opacity="0.5" />

      {/* Large shiny deer eyes */}
      <circle cx="46" cy="46" r={isShy ? 5.2 : 4.5} fill="#2B2520" />
      <circle cx="74" cy="46" r={isShy ? 5.2 : 4.5} fill="#2B2520" />
      <circle cx="47.6" cy="44.2" r="1.7" fill="#FFFFFF" />
      <circle cx="75.6" cy="44.2" r="1.7" fill="#FFFFFF" />
      {isShy && (
        <g fill="#FFFDF9">
          <circle cx="44" cy="47.5" r="1" />
          <circle cx="72" cy="47.5" r="1" />
        </g>
      )}

      {/* Brows */}
      {isLonely && (
        <g stroke="#6B4226" strokeWidth="2.4" strokeLinecap="round">
          <line x1="39" y1="39" x2="51" y2="36" />
          <line x1="81" y1="39" x2="69" y2="36" />
        </g>
      )}

      {/* Cute nose */}
      <ellipse cx="60" cy="57" rx="4.5" ry="3.4" fill="#3B2518" />

      {/* Mouth */}
      {isLonely && (
        <path d="M 52 67 Q 60 63 68 67" fill="none" stroke="#6B4226" strokeWidth="2.5" strokeLinecap="round" />
      )}
      {mood === 'slipping' && (
        <ellipse cx="60" cy="66" rx="4" ry="4" fill="#8C3328" />
      )}
      {(isLaughing || isShy) && (
        <path
          d="M 50 64 Q 60 73 70 64"
          fill="none"
          stroke="#6B4226"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}
