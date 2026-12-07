import React from 'react';

export type TheoMood = 'straining' | 'sighing' | 'hopeful' | 'helping' | 'happy';
export type NoaMood = 'kind' | 'gathering' | 'helping' | 'happy';

export function YellowBlueBall({
  color = 'yellow',
  scale = 1,
}: {
  color?: 'yellow' | 'blue';
  scale?: number;
}) {
  const fill = color === 'yellow' ? '#FACC15' : '#3B82C4';
  const stroke = color === 'yellow' ? '#B45309' : '#1E4E8C';
  const shine = color === 'yellow' ? '#FEF9C3' : '#BFDBFE';

  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="18" rx="16" ry="4.5" fill="#276749" opacity="0.2" />
      <circle cx="0" cy="0" r="18" fill={fill} stroke={stroke} strokeWidth="2.5" />
      <path d="M -9 -8 Q -2 -14 7 -10" fill="none" stroke={shine} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

export function SmallToyCar() {
  return (
    <g>
      <rect x="-20" y="-12" width="40" height="16" rx="6" fill="#D93829" stroke="#9B2218" strokeWidth="2" />
      <path d="M -12 -12 L -7 -22 L 8 -22 L 13 -12 Z" fill="#FFFDF9" stroke="#9B2218" strokeWidth="2" />
      <circle cx="-11" cy="6" r="5.5" fill="#2B2520" />
      <circle cx="11" cy="6" r="5.5" fill="#2B2520" />
      <circle cx="-11" cy="6" r="2" fill="#E6D5B8" />
      <circle cx="11" cy="6" r="2" fill="#E6D5B8" />
    </g>
  );
}

export function BallCrate({
  ballsCount = 4,
  tilt = 0,
}: {
  ballsCount?: number;
  tilt?: number;
}) {
  return (
    <g transform={`rotate(${tilt})`}>
      <ellipse cx="0" cy="36" rx="52" ry="9" fill="#276749" opacity="0.22" />

      {/* Balls inside crate */}
      {ballsCount >= 1 && <circle cx="-26" cy="-14" r="14" fill="#FACC15" stroke="#B45309" strokeWidth="2" />}
      {ballsCount >= 2 && <circle cx="0" cy="-16" r="14" fill="#3B82C4" stroke="#1E4E8C" strokeWidth="2" />}
      {ballsCount >= 3 && <circle cx="26" cy="-14" r="14" fill="#FACC15" stroke="#B45309" strokeWidth="2" />}
      {ballsCount >= 4 && <circle cx="-12" cy="-28" r="13" fill="#3B82C4" stroke="#1E4E8C" strokeWidth="2" />}
      {ballsCount >= 5 && <circle cx="15" cy="-27" r="13" fill="#FACC15" stroke="#B45309" strokeWidth="2" />}

      {/* Sturdy wooden-teal toy crate */}
      <rect x="-50" y="-12" width="100" height="46" rx="8" fill="#0F766E" stroke="#115E59" strokeWidth="2.8" />
      <rect x="-42" y="-4" width="84" height="30" rx="5" fill="#14B8A6" opacity="0.45" />
      {/* Side carrying handles */}
      <rect x="-58" y="4" width="10" height="14" rx="4" fill="#F5B82E" stroke="#B45309" strokeWidth="2" />
      <rect x="48" y="4" width="10" height="14" rx="4" fill="#F5B82E" stroke="#B45309" strokeWidth="2" />
    </g>
  );
}

export function SlidePathBackdrop({
  showSlide = true,
  showBridge = true,
}: {
  showSlide?: boolean;
  showBridge?: boolean;
}) {
  return (
    <g>
      {/* Sunny blue sky & soft clouds */}
      <rect x="0" y="0" width="800" height="308" fill="#EAF6FD" />
      <circle cx="115" cy="70" r="36" fill="#FFF2B2" />
      <g fill="#FFFFFF" opacity="0.88">
        <circle cx="290" cy="72" r="22" />
        <circle cx="316" cy="68" r="26" />
        <circle cx="344" cy="74" r="20" />
        <circle cx="520" cy="58" r="20" />
        <circle cx="545" cy="54" r="24" />
        <circle cx="570" cy="60" r="18" />
      </g>

      {/* Soft rolling green park hill on the right */}
      <path d="M 0 265 Q 240 230 480 265 Q 640 215 800 225 L 800 325 L 0 325 Z" fill="#BCE8C5" />
      <rect x="0" y="302" width="800" height="198" fill="#95D5A2" />

      {/* Winding park path leading to the slide */}
      <path
        d="M 0 432 Q 220 390 420 402 Q 590 412 720 340 L 800 340 L 800 420 Q 620 465 390 458 Q 190 452 0 488 Z"
        fill="#F4E2C1"
        stroke="#DEC295"
        strokeWidth="3"
      />

      {/* Little wooden bridge (le petit pont) over a gentle stream */}
      {showBridge && (
        <g transform="translate(360, 386)">
          {/* Gentle blue stream underneath */}
          <path d="M -30 -55 Q 10 0 -15 95" fill="none" stroke="#90CDF4" strokeWidth="36" strokeLinecap="round" opacity="0.85" />
          {/* Wooden bridge planks & railings */}
          <path d="M -54 12 Q 0 -10 54 12 L 54 34 Q 0 12 -54 34 Z" fill="#C98A5B" stroke="#7C4D2B" strokeWidth="2.5" />
          <line x1="-46" y1="12" x2="-46" y2="-10" stroke="#7C4D2B" strokeWidth="4" strokeLinecap="round" />
          <line x1="0" y1="2" x2="0" y2="-18" stroke="#7C4D2B" strokeWidth="4" strokeLinecap="round" />
          <line x1="46" y1="12" x2="46" y2="-10" stroke="#7C4D2B" strokeWidth="4" strokeLinecap="round" />
          <path d="M -50 -10 Q 0 -26 50 -10" fill="none" stroke="#8D5B3A" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )}

      {/* Playground Toboggan (Slide) on the right hill */}
      {showSlide && (
        <g transform="translate(565, 145)">
          {/* Ladder & platform */}
          <line x1="128" y1="62" x2="152" y2="188" stroke="#8D5B3A" strokeWidth="7" strokeLinecap="round" />
          <line x1="154" y1="62" x2="178" y2="188" stroke="#8D5B3A" strokeWidth="7" strokeLinecap="round" />
          <line x1="133" y1="92" x2="158" y2="92" stroke="#F5B82E" strokeWidth="5" strokeLinecap="round" />
          <line x1="139" y1="124" x2="165" y2="124" stroke="#F5B82E" strokeWidth="5" strokeLinecap="round" />
          <line x1="145" y1="156" x2="171" y2="156" stroke="#F5B82E" strokeWidth="5" strokeLinecap="round" />

          {/* Platform posts */}
          <rect x="86" y="40" width="10" height="150" rx="4" fill="#2B6CB0" />
          <rect x="132" y="40" width="10" height="150" rx="4" fill="#2B6CB0" />
          <rect x="82" y="60" width="64" height="14" rx="5" fill="#F5B82E" stroke="#B45309" strokeWidth="2" />

          {/* Curved red slide chute */}
          <path
            d="M 86 64 Q 36 80 14 140 Q -4 185 -34 190 L -18 205 Q 16 196 36 146 Q 56 96 96 76 Z"
            fill="#D93829"
            stroke="#9B2218"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M 86 64 Q 36 80 14 140 Q -4 185 -34 190"
            fill="none"
            stroke="#FDE08D"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Soft grass tufts */}
      <circle cx="145" cy="458" r="4" fill="#FFFDF9" />
      <circle cx="145" cy="458" r="1.8" fill="#F5B82E" />
      <circle cx="515" cy="462" r="4.5" fill="#FFFDF9" />
      <circle cx="515" cy="462" r="2" fill="#F5B82E" />
    </g>
  );
}

export function TheoCharacter({
  mood = 'happy',
  facing = 'right',
  sitting = false,
}: {
  mood?: TheoMood;
  facing?: 'right' | 'left';
  sitting?: boolean;
}) {
  const isSad = mood === 'sighing';
  const isStraining = mood === 'straining';
  const isHappy = mood === 'hopeful' || mood === 'helping' || mood === 'happy';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="182" rx="34" ry="9" fill="#276749" opacity="0.22" />

      {/* Legs */}
      {sitting ? (
        <g>
          <rect x="28" y="144" width="28" height="14" rx="7" fill="#E09F1F" />
          <rect x="54" y="144" width="28" height="14" rx="7" fill="#E09F1F" />
          <ellipse cx="32" cy="162" rx="10" ry="6.5" fill="#2B6CB0" />
          <ellipse cx="78" cy="162" rx="10" ry="6.5" fill="#2B6CB0" />
        </g>
      ) : (
        <g>
          <rect x="36" y="140" width="13" height="28" rx="6" fill="#E09F1F" />
          <rect x="61" y="140" width="13" height="28" rx="6" fill="#E09F1F" />
          <ellipse cx="42" cy="172" rx="11" ry="6.5" fill="#2B6CB0" />
          <ellipse cx="68" cy="172" rx="11" ry="6.5" fill="#2B6CB0" />
        </g>
      )}

      {/* Sky-blue t-shirt */}
      <rect x="28" y="90" width="54" height="54" rx="14" fill="#3B82C4" stroke="#2B5278" strokeWidth="2" />
      <circle cx="55" cy="116" r="9" fill="#FACC15" opacity="0.85" />

      {/* Arms */}
      <path
        d={
          isStraining || mood === 'helping'
            ? 'M 28 100 Q 12 110 18 122'
            : 'M 28 100 Q 16 118 22 134'
        }
        fill="none"
        stroke="#F7C9A9"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx={isStraining || mood === 'helping' ? 18 : 22} cy={isStraining || mood === 'helping' ? 123 : 136} r="6.5" fill="#F7C9A9" />

      <path
        d={
          isStraining || mood === 'helping'
            ? 'M 82 100 Q 100 108 102 122'
            : 'M 82 100 Q 94 118 88 134'
        }
        fill="none"
        stroke="#F7C9A9"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx={isStraining || mood === 'helping' ? 102 : 88} cy={isStraining || mood === 'helping' ? 123 : 136} r="6.5" fill="#F7C9A9" />

      {/* Head & curly brown hair */}
      <circle cx="55" cy="54" r="33" fill="#F7C9A9" />
      <circle cx="38" cy="28" r="13" fill="#7C4D2B" />
      <circle cx="55" cy="23" r="14" fill="#7C4D2B" />
      <circle cx="72" cy="28" r="13" fill="#7C4D2B" />

      <circle cx="35" cy="62" r="5.5" fill="#F29C85" opacity="0.42" />
      <circle cx="75" cy="62" r="5.5" fill="#F29C85" opacity="0.42" />

      <circle cx="42" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="68" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="43.5" cy="52.5" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="52.5" r="1.4" fill="#FFFFFF" />

      {isSad && (
        <path d="M 46 73 Q 55 67 64 73" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {isStraining && (
        <path d="M 46 71 Q 55 69 64 71" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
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

export function NoaCharacter({
  mood = 'happy',
  facing = 'left',
  holdingToy = false,
}: {
  mood?: NoaMood;
  facing?: 'right' | 'left';
  holdingToy?: boolean;
}) {
  const isHelping = mood === 'helping' || mood === 'gathering';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="182" rx="34" ry="9" fill="#276749" opacity="0.22" />

      {/* Legs & dark denim pants */}
      <rect x="36" y="140" width="13" height="28" rx="6" fill="#2B5278" />
      <rect x="61" y="140" width="13" height="28" rx="6" fill="#2B5278" />
      <ellipse cx="42" cy="172" rx="11" ry="6.5" fill="#0F766E" />
      <ellipse cx="68" cy="172" rx="11" ry="6.5" fill="#0F766E" />

      {/* Coral-terracotta striped sweater */}
      <rect x="28" y="90" width="54" height="54" rx="14" fill="#E05A47" stroke="#A83A2A" strokeWidth="2" />
      <rect x="29" y="110" width="52" height="10" fill="#FFF5DB" />

      {/* Arms */}
      <path
        d={isHelping ? 'M 28 100 Q 12 110 18 124' : 'M 28 100 Q 16 118 22 134'}
        fill="none"
        stroke="#E05A47"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx={isHelping ? 18 : 22} cy={isHelping ? 125 : 136} r="6.5" fill="#E8B490" />

      <path
        d={isHelping ? 'M 82 100 Q 100 108 102 122' : 'M 82 100 Q 94 118 88 134'}
        fill="none"
        stroke="#E05A47"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx={isHelping ? 102 : 88} cy={isHelping ? 123 : 136} r="6.5" fill="#E8B490" />

      {holdingToy && (
        <g transform="translate(96, 132) scale(0.75)">
          <SmallToyCar />
        </g>
      )}

      {/* Head & neat dark hair */}
      <circle cx="55" cy="54" r="33" fill="#E8B490" />
      <path
        d="M 22 48 C 22 18, 88 18, 88 48 C 74 34, 62 34, 55 37 C 44 34, 32 36, 22 48 Z"
        fill="#2B2520"
      />

      <circle cx="35" cy="62" r="5.5" fill="#E07A68" opacity="0.42" />
      <circle cx="75" cy="62" r="5.5" fill="#E07A68" opacity="0.42" />

      <circle cx="42" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="68" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="43.5" cy="52.5" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="52.5" r="1.4" fill="#FFFFFF" />

      <path
        d="M 43 66 Q 55 78 67 66 Z"
        fill="#C53030"
        stroke="#8C3328"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </g>
  );
}
