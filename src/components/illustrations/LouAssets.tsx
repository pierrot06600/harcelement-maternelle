import React from 'react';
import { motion } from 'motion/react';

export type LouMood = 'building' | 'hurt' | 'sitting_sad' | 'relieved' | 'happy';

export function CourtyardPathBackdrop() {
  return (
    <g>
      {/* Warm sky */}
      <rect x="0" y="0" width="800" height="310" fill="#E6F4FC" />
      <circle cx="115" cy="72" r="34" fill="#FDE08D" />
      <circle cx="115" cy="72" r="24" fill="#F5B82E" />
      <g fill="#FFFFFF" opacity="0.88">
        <circle cx="290" cy="70" r="20" />
        <circle cx="314" cy="65" r="24" />
        <circle cx="338" cy="72" r="18" />
        <circle cx="610" cy="84" r="18" />
        <circle cx="634" cy="78" r="22" />
        <circle cx="658" cy="85" r="16" />
      </g>

      {/* Courtyard bushes & low school wall */}
      <circle cx="90" cy="285" r="46" fill="#68B684" />
      <circle cx="145" cy="292" r="36" fill="#52A36F" />
      <circle cx="710" cy="285" r="48" fill="#68B684" />
      <circle cx="655" cy="292" r="38" fill="#52A36F" />
      <rect x="0" y="298" width="800" height="16" fill="#D8BA92" />

      {/* Courtyard stone path */}
      <rect x="0" y="312" width="800" height="188" fill="#EFE0C6" />
      <ellipse cx="400" cy="412" rx="345" ry="72" fill="#E3CEAB" />
      {/* Soft path stones */}
      <ellipse cx="140" cy="435" rx="32" ry="11" fill="#D6BE96" />
      <ellipse cx="660" cy="432" rx="36" ry="12" fill="#D6BE96" />
    </g>
  );
}

export function PurpleFoamCube({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <rect x="-26" y="-26" width="52" height="52" rx="10" fill="#7C3AED" stroke="#5B21B6" strokeWidth="3" />
      <rect x="-18" y="-18" width="36" height="12" rx="5" fill="#A78BFA" opacity="0.55" />
    </g>
  );
}

export function FoamCubeTower({
  includeTopPurple = false,
  highlightTop = false,
}: {
  includeTopPurple?: boolean;
  highlightTop?: boolean;
}) {
  const cubes = [
    { y: 170, fill: '#D93829', stroke: '#A82317', highlight: '#F6877B' },
    { y: 118, fill: '#2B6CB0', stroke: '#1E4E8C', highlight: '#90CDF4' },
    { y: 66, fill: '#F5B82E', stroke: '#C58B12', highlight: '#FFF2C2' },
    { y: 14, fill: '#2F855A', stroke: '#1D593B', highlight: '#9AE6B4' },
  ];

  return (
    <g>
      <ellipse cx="28" cy="230" rx="38" ry="9" fill="#B5986B" opacity="0.32" />
      {cubes.map((c, idx) => (
        <g key={idx} transform={`translate(0, ${c.y})`}>
          <rect x="0" y="0" width="56" height="54" rx="10" fill={c.fill} stroke={c.stroke} strokeWidth="3" />
          <rect x="8" y="8" width="40" height="10" rx="4" fill={c.highlight} opacity="0.48" />
        </g>
      ))}

      {includeTopPurple && (
        <motion.g
          initial={{ y: -55, opacity: 0 }}
          animate={{ y: -40, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        >
          <rect
            x="0"
            y="0"
            width="56"
            height="54"
            rx="10"
            fill="#7C3AED"
            stroke={highlightTop ? '#F5B82E' : '#5B21B6'}
            strokeWidth={highlightTop ? '4' : '3'}
          />
          <rect x="8" y="8" width="40" height="10" rx="4" fill="#A78BFA" opacity="0.55" />
        </motion.g>
      )}
    </g>
  );
}

export function HeavyPebble({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="34" rx="38" ry="9" fill="#4A5568" opacity="0.25" />
      <path
        d="M -38 8 C -42 -18, -16 -32, 12 -28 C 36 -24, 44 -4, 38 16 C 32 30, -28 32, -38 8 Z"
        fill="#718096"
        stroke="#4A5568"
        strokeWidth="3"
      />
      <path d="M -20 -10 Q -4 -18 14 -10" fill="none" stroke="#A0AEC0" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

export function SoftFeather({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <path
        d="M -28 18 C -22 -14, 8 -28, 34 -24 C 28 2, 4 22, -28 18 Z"
        fill="#FFF5DB"
        stroke="#E09F1F"
        strokeWidth="2.5"
      />
      <path d="M -32 22 Q 0 2 32 -22" fill="none" stroke="#C58B12" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

export function LouCharacter({
  mood = 'building',
  facing = 'right',
}: {
  mood?: LouMood;
  facing?: 'right' | 'left';
}) {
  if (mood === 'sitting_sad') {
    return (
      <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
        <ellipse cx="55" cy="180" rx="42" ry="9" fill="#B5986B" opacity="0.32" />
        {/* Curled sitting legs */}
        <ellipse cx="64" cy="160" rx="28" ry="16" fill="#2B5278" />
        <ellipse cx="82" cy="172" rx="12" ry="7" fill="#D93829" />
        {/* Coral sweater hunched */}
        <ellipse cx="44" cy="144" rx="28" ry="26" fill="#E05A47" stroke="#B83B2A" strokeWidth="2" />
        {/* Arms hugging knees */}
        <path d="M 38 142 Q 62 146 68 162" fill="none" stroke="#E05A47" strokeWidth="11" strokeLinecap="round" />
        <circle cx="70" cy="162" r="6.5" fill="#F7C9A9" />
        {/* Head resting down on knees */}
        <circle cx="62" cy="116" r="28" fill="#F7C9A9" />
        <path d="M 36 108 C 36 84, 88 84, 88 108 C 76 96, 52 96, 36 108 Z" fill="#6B4226" />
        <path d="M 48 122 Q 54 126 60 122" fill="none" stroke="#2B2520" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    );
  }

  const isHurt = mood === 'hurt';
  const isHappy = mood === 'happy' || mood === 'building' || mood === 'relieved';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="184" rx="35" ry="9" fill="#B5986B" opacity="0.32" />

      {/* Legs & Shoes */}
      <rect x="35" y="142" width="13" height="28" rx="6" fill="#2B5278" />
      <rect x="62" y="142" width="13" height="28" rx="6" fill="#2B5278" />
      <ellipse cx="42" cy="174" rx="11" ry="6.5" fill="#D93829" />
      <ellipse cx="69" cy="174" rx="11" ry="6.5" fill="#D93829" />

      {/* Coral sweater + denim overalls */}
      <rect x="27" y="90" width="56" height="56" rx="15" fill="#E05A47" />
      <rect x="32" y="110" width="46" height="38" rx="10" fill="#2B5278" />
      <rect x="36" y="94" width="8" height="20" rx="3" fill="#2B5278" />
      <rect x="66" y="94" width="8" height="20" rx="3" fill="#2B5278" />

      {/* Arms */}
      <path d="M 28 100 Q 14 118 22 134" fill="none" stroke="#E05A47" strokeWidth="11" strokeLinecap="round" />
      <circle cx="22" cy="136" r="6.5" fill="#F7C9A9" />
      <path
        d={mood === 'building' ? 'M 82 100 Q 104 92 114 98' : 'M 82 100 Q 96 118 88 134'}
        fill="none"
        stroke="#E05A47"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={mood === 'building' ? 116 : 88} cy={mood === 'building' ? 98 : 136} r="6.5" fill="#F7C9A9" />

      {/* Head */}
      <circle cx="55" cy="54" r="33" fill="#F7C9A9" />
      <path
        d="M 22 48 C 22 20, 88 20, 88 48 C 76 36, 62 34, 55 37 C 44 34, 32 36, 22 48 Z"
        fill="#6B4226"
      />
      <circle cx="35" cy="62" r="5.5" fill="#F29C85" opacity="0.42" />
      <circle cx="75" cy="62" r="5.5" fill="#F29C85" opacity="0.42" />

      <circle cx="42" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="68" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="43.5" cy="52.5" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="52.5" r="1.4" fill="#FFFFFF" />

      {isHurt ? (
        <path d="M 45 72 Q 55 66 65 72" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      ) : isHappy ? (
        <path
          d="M 43 66 Q 55 78 67 66 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : null}
    </g>
  );
}

export function NinaCharacter({
  facing = 'left',
  holdingPurpleCube = false,
}: {
  facing?: 'right' | 'left';
  holdingPurpleCube?: boolean;
}) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      <ellipse cx="55" cy="184" rx="34" ry="9" fill="#B5986B" opacity="0.32" />

      {/* Legs & Shoes */}
      <rect x="36" y="142" width="12" height="28" rx="6" fill="#F7C9A9" />
      <rect x="62" y="142" width="12" height="28" rx="6" fill="#F7C9A9" />
      <ellipse cx="42" cy="174" rx="10" ry="6.5" fill="#7C3AED" />
      <ellipse cx="68" cy="174" rx="10" ry="6.5" fill="#7C3AED" />

      {/* Teal dress + sunny collar */}
      <path d="M 32 94 L 78 94 L 88 152 L 22 152 Z" fill="#2C7A7B" stroke="#234E52" strokeWidth="2" />
      <rect x="34" y="90" width="42" height="18" rx="8" fill="#F5B82E" />

      {/* Arms */}
      <path d="M 32 100 Q 18 118 24 134" fill="none" stroke="#F5B82E" strokeWidth="11" strokeLinecap="round" />
      <circle cx="24" cy="136" r="6.5" fill="#F7C9A9" />
      <path
        d={holdingPurpleCube ? 'M 78 100 Q 102 104 112 108' : 'M 78 100 Q 92 118 86 134'}
        fill="none"
        stroke="#F5B82E"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={holdingPurpleCube ? 114 : 86} cy={holdingPurpleCube ? 108 : 136} r="6.5" fill="#F7C9A9" />

      {holdingPurpleCube && (
        <g transform="translate(122, 92) scale(0.58)">
          <PurpleFoamCube />
        </g>
      )}

      {/* Braids & Head */}
      <circle cx="22" cy="64" r="10" fill="#3A2618" />
      <circle cx="88" cy="64" r="10" fill="#3A2618" />
      <circle cx="55" cy="54" r="33" fill="#F7C9A9" />
      <path d="M 22 48 C 22 20, 88 20, 88 48 C 76 35, 64 35, 55 38 C 44 35, 32 36, 22 48 Z" fill="#3A2618" />

      <circle cx="35" cy="62" r="5.5" fill="#F29C85" opacity="0.45" />
      <circle cx="75" cy="62" r="5.5" fill="#F29C85" opacity="0.45" />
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
