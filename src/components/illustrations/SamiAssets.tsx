import React from 'react';
import { motion } from 'motion/react';

export type SamiMood = 'happy' | 'surprised' | 'shy_red' | 'proud' | 'smiling';
export type TomMood = 'laughing' | 'curious' | 'sorry' | 'happy';

export function MotricityBackdrop({ showSunSky = false }: { showSunSky?: boolean }) {
  return (
    <g>
      {/* Classroom / Motricity room wall */}
      <rect x="0" y="0" width="800" height="315" fill={showSunSky ? '#CFE9FA' : '#FDF8EE'} />
      {/* Colorful wall padding panels */}
      <rect x="40" y="185" width="110" height="118" rx="10" fill="#E3F2FD" stroke="#B6D7F2" strokeWidth="3" />
      <rect x="160" y="185" width="110" height="118" rx="10" fill="#FFF3D6" stroke="#EAD093" strokeWidth="3" />
      <rect x="530" y="185" width="110" height="118" rx="10" fill="#E6F5EC" stroke="#B4DCC3" strokeWidth="3" />
      <rect x="650" y="185" width="110" height="118" rx="10" fill="#FDEAE6" stroke="#F0C2B9" strokeWidth="3" />

      {/* Warm classroom door / window */}
      <rect x="330" y="45" width="140" height="145" rx="14" fill="#DDF0FA" stroke="#D8BA92" strokeWidth="7" />
      <line x1="400" y1="45" x2="400" y2="190" stroke="#D8BA92" strokeWidth="5" />
      <line x1="330" y1="117" x2="470" y2="117" stroke="#D8BA92" strokeWidth="5" />

      {/* Sun in the sky when revealed */}
      {showSunSky && (
        <motion.g
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 14 }}
        >
          <circle cx="400" cy="95" r="42" fill="#FDE08D" />
          <circle cx="400" cy="95" r="28" fill="#F5B82E" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="400"
              y1="42"
              x2="400"
              y2="28"
              stroke="#F5B82E"
              strokeWidth="4.5"
              strokeLinecap="round"
              transform={`rotate(${deg}, 400, 95)`}
            />
          ))}
        </motion.g>
      )}

      {/* Wooden floor */}
      <rect x="0" y="305" width="800" height="195" fill="#F2E4CE" />
      {/* Large circular motricity mat */}
      <ellipse cx="400" cy="406" rx="330" ry="76" fill="#E8D8EE" stroke="#CBB4D6" strokeWidth="4" />
      <ellipse cx="400" cy="406" rx="285" ry="60" fill="#F4EAF8" stroke="#DECDE6" strokeWidth="2.5" strokeDasharray="10 8" />
    </g>
  );
}

export function SamiCharacter({
  mood = 'happy',
  hideFeet = false,
  facing = 'right',
  sparkleShoes = false,
}: {
  mood?: SamiMood;
  hideFeet?: boolean;
  facing?: 'right' | 'left';
  sparkleShoes?: boolean;
}) {
  const isShyRed = mood === 'shy_red';
  const isSurprised = mood === 'surprised';
  const isHappy = mood === 'happy' || mood === 'proud' || mood === 'smiling';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      {/* Shadow */}
      <ellipse cx="55" cy="184" rx="36" ry="9" fill="#B5A0C2" opacity="0.35" />

      {/* Legs & Sami's iconic BLUE and YELLOW shoes */}
      {!hideFeet ? (
        <g>
          <rect x="34" y="142" width="14" height="26" rx="6" fill="#34689A" />
          <rect x="62" y="142" width="14" height="26" rx="6" fill="#34689A" />
          {/* Left shoe: BLUE */}
          <ellipse cx="40" cy="173" rx="15" ry="8.5" fill="#2B6CB0" stroke="#1E4E8C" strokeWidth="2" />
          <ellipse cx="43" cy="170" rx="5" ry="2.5" fill="#90CDF4" />
          {/* Right shoe: YELLOW */}
          <ellipse cx="72" cy="173" rx="15" ry="8.5" fill="#F5B82E" stroke="#C58B12" strokeWidth="2" />
          <ellipse cx="75" cy="170" rx="5" ry="2.5" fill="#FFF2C2" />

          {sparkleShoes && (
            <g fill="#F5B82E">
              <circle cx="20" cy="166" r="4" />
              <circle cx="92" cy="166" r="4" fill="#2B6CB0" />
              <circle cx="56" cy="182" r="3.5" />
            </g>
          )}
        </g>
      ) : (
        <g>
          {/* Tucked knees hiding feet */}
          <ellipse cx="42" cy="165" rx="16" ry="11" fill="#34689A" />
          <ellipse cx="68" cy="165" rx="16" ry="11" fill="#34689A" />
        </g>
      )}

      {/* Mint green cozy sweater */}
      <rect x="27" y="92" width="56" height="56" rx="16" fill="#38A169" stroke="#276749" strokeWidth="2" />
      <rect x="38" y="106" width="34" height="10" rx="5" fill="#9AE6B4" opacity="0.7" />

      {/* Arms */}
      <path
        d={isShyRed ? 'M 28 102 Q 18 122 36 132' : 'M 28 102 Q 14 118 22 135'}
        fill="none"
        stroke="#38A169"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={isShyRed ? 37 : 22} cy={isShyRed ? 132 : 137} r="6.5" fill="#E8B28D" />

      <path
        d={isShyRed ? 'M 82 102 Q 92 122 74 132' : 'M 82 102 Q 96 118 88 135'}
        fill="none"
        stroke="#38A169"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={isShyRed ? 73 : 88} cy={isShyRed ? 132 : 137} r="6.5" fill="#E8B28D" />

      {/* Head (slightly lowered when shy) */}
      <g transform={isShyRed ? 'translate(0, 8)' : undefined}>
        <circle cx="55" cy="54" r="33" fill="#E8B28D" />
        {/* Dark curly hair */}
        <circle cx="32" cy="34" r="13" fill="#2D221E" />
        <circle cx="55" cy="24" r="15" fill="#2D221E" />
        <circle cx="78" cy="34" r="13" fill="#2D221E" />
        <circle cx="42" cy="27" r="11" fill="#2D221E" />
        <circle cx="68" cy="27" r="11" fill="#2D221E" />

        {/* Cheeks (bright red when embarrassed!) */}
        <circle cx="35" cy="63" r={isShyRed ? 8.5 : 6} fill="#E53E3E" opacity={isShyRed ? 0.65 : 0.3} />
        <circle cx="75" cy="63" r={isShyRed ? 8.5 : 6} fill="#E53E3E" opacity={isShyRed ? 0.65 : 0.3} />

        {/* Eyes */}
        {isShyRed ? (
          <g stroke="#2B2520" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M 37 58 Q 42 62 47 58" />
            <path d="M 63 58 Q 68 62 73 58" />
          </g>
        ) : (
          <g>
            <circle cx="42" cy="55" r="4.2" fill="#2B2520" />
            <circle cx="68" cy="55" r="4.2" fill="#2B2520" />
            <circle cx="43.5" cy="53.5" r="1.4" fill="#FFFFFF" />
            <circle cx="69.5" cy="53.5" r="1.4" fill="#FFFFFF" />
          </g>
        )}

        {/* Mouth */}
        {isShyRed && (
          <path d="M 46 73 Q 55 68 64 73" fill="none" stroke="#7B341E" strokeWidth="3" strokeLinecap="round" />
        )}
        {isSurprised && <circle cx="55" cy="70" r="4.5" fill="#7B341E" />}
        {isHappy && (
          <path
            d="M 43 66 Q 55 78 67 66 Z"
            fill="#C53030"
            stroke="#7B341E"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
      </g>
    </g>
  );
}

export function TomCharacter({
  mood = 'laughing',
  facing = 'left',
  showDinoSocks = false,
}: {
  mood?: TomMood;
  facing?: 'right' | 'left';
  showDinoSocks?: boolean;
}) {
  const isLaughing = mood === 'laughing';
  const isSorry = mood === 'sorry';
  const isHappy = mood === 'happy';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      {/* Shadow */}
      <ellipse cx="55" cy="184" rx="35" ry="9" fill="#B5A0C2" opacity="0.35" />

      {/* Legs & Shoes / Dino Socks */}
      <rect x="35" y="138" width="13" height="28" rx="6" fill="#2B5278" />
      <rect x="62" y={showDinoSocks ? 128 : 138} width="13" height="28" rx="6" fill="#2B5278" />

      {/* Left foot shoe */}
      <ellipse cx="41" cy="173" rx="13" ry="7.5" fill="#5A4D42" />

      {/* Right foot: either shoe or raised green DINOSAUR SOCK! */}
      {showDinoSocks ? (
        <g transform="translate(68, 152)">
          <rect x="-7" y="-8" width="16" height="18" rx="6" fill="#48BB78" stroke="#276749" strokeWidth="2" />
          <ellipse cx="4" cy="10" rx="12" ry="6.5" fill="#48BB78" stroke="#276749" strokeWidth="2" />
          {/* Tiny cute dino spikes on sock */}
          <polygon points="-7,-4 -12,-1 -7,2" fill="#F5B82E" />
          <polygon points="-7,3 -12,6 -7,9" fill="#F5B82E" />
        </g>
      ) : (
        <ellipse cx="69" cy="173" rx="13" ry="7.5" fill="#5A4D42" />
      )}

      {/* Striped sweater */}
      <rect x="27" y="90" width="56" height="54" rx="15" fill="#E07A2F" stroke="#B35B1A" strokeWidth="2" />
      <rect x="29" y="106" width="52" height="8" fill="#FFF2C2" />
      <rect x="29" y="122" width="52" height="8" fill="#FFF2C2" />

      {/* Arms */}
      <path
        d={isLaughing ? 'M 82 100 Q 108 98 118 106' : 'M 82 100 Q 96 116 88 134'}
        fill="none"
        stroke="#E07A2F"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={isLaughing ? 120 : 88} cy={isLaughing ? 106 : 136} r="6.5" fill="#F7C9A9" />

      <path d="M 28 100 Q 14 116 22 134" fill="none" stroke="#E07A2F" strokeWidth="11" strokeLinecap="round" />
      <circle cx="22" cy="136" r="6.5" fill="#F7C9A9" />

      {/* Head */}
      <circle cx="55" cy="54" r="33" fill="#F7C9A9" />
      {/* Auburn hair */}
      <path
        d="M 22 50 C 20 22, 50 12, 68 18 C 84 22, 90 36, 88 50 C 76 36, 62 34, 52 38 C 38 34, 28 40, 22 50 Z"
        fill="#A0401E"
      />
      <circle cx="35" cy="62" r="5.5" fill="#F29C85" opacity="0.45" />
      <circle cx="75" cy="62" r="5.5" fill="#F29C85" opacity="0.45" />

      {/* Eyes */}
      <circle cx="42" cy="55" r="4.2" fill="#2B2520" />
      <circle cx="68" cy="55" r="4.2" fill="#2B2520" />
      <circle cx="43.5" cy="53.5" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="53.5" r="1.4" fill="#FFFFFF" />

      {/* Mouth */}
      {isSorry ? (
        <path d="M 46 71 Q 55 67 64 71" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      ) : isLaughing || isHappy ? (
        <path
          d="M 43 65 Q 55 78 67 65 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : (
        <circle cx="55" cy="70" r="4" fill="#8C3328" />
      )}
    </g>
  );
}

export function TeacherCharacter({ facing = 'left' }: { facing?: 'right' | 'left' }) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-120, 0)' : undefined}>
      {/* Shadow */}
      <ellipse cx="60" cy="242" rx="42" ry="10" fill="#B5A0C2" opacity="0.35" />

      {/* Shoes */}
      <ellipse cx="45" cy="232" rx="13" ry="7" fill="#54331D" />
      <ellipse cx="75" cy="232" rx="13" ry="7" fill="#54331D" />

      {/* Long soft teal skirt & warm terracotta cardigan */}
      <path d="M 32 142 L 88 142 L 96 226 L 24 226 Z" fill="#2C7A7B" stroke="#234E52" strokeWidth="2" />
      <rect x="32" y="88" width="56" height="60" rx="16" fill="#E05A47" stroke="#B83B2A" strokeWidth="2" />
      <rect x="48" y="92" width="24" height="54" rx="6" fill="#FFFDF9" />

      {/* Gentle outstretched arm */}
      <path d="M 86 100 Q 112 110 116 128" fill="none" stroke="#E05A47" strokeWidth="12" strokeLinecap="round" />
      <circle cx="117" cy="130" r="7" fill="#F7C9A9" />
      <path d="M 34 100 Q 18 118 24 138" fill="none" stroke="#E05A47" strokeWidth="12" strokeLinecap="round" />
      <circle cx="24" cy="140" r="7" fill="#F7C9A9" />

      {/* Hair bun & head */}
      <circle cx="42" cy="24" r="14" fill="#4A2E1B" />
      <circle cx="60" cy="52" r="33" fill="#F7C9A9" />
      <path
        d="M 27 48 C 28 20, 92 20, 93 48 C 80 34, 68 34, 60 37 C 50 34, 38 35, 27 48 Z"
        fill="#4A2E1B"
      />

      {/* Kind eyes & warm smile */}
      <circle cx="48" cy="53" r="4" fill="#2B2520" />
      <circle cx="72" cy="53" r="4" fill="#2B2520" />
      <circle cx="49.2" cy="51.8" r="1.3" fill="#FFFFFF" />
      <circle cx="73.2" cy="51.8" r="1.3" fill="#FFFFFF" />
      <path d="M 48 67 Q 60 76 72 67" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}
