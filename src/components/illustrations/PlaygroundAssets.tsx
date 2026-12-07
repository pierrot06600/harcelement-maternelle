import React from 'react';
import { motion } from 'motion/react';

export type NoeMood = 'playful' | 'tickling' | 'stopped' | 'sorry' | 'happy';
export type ZoeMood = 'laughing' | 'tired' | 'hands_out' | 'angry_stop' | 'breathing' | 'happy';

export function PlaygroundBackdrop({ showRedBall = false }: { showRedBall?: boolean }) {
  return (
    <g>
      {/* Sunny playground sky */}
      <rect x="0" y="0" width="800" height="315" fill="#E6F4FC" />
      {/* Sun */}
      <circle cx="695" cy="70" r="36" fill="#FDE08D" />
      <circle cx="695" cy="70" r="26" fill="#F5B82E" />
      {/* Soft clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="135" cy="68" r="22" />
        <circle cx="160" cy="62" r="26" />
        <circle cx="186" cy="70" r="20" />
        <circle cx="430" cy="86" r="18" />
        <circle cx="452" cy="80" r="22" />
        <circle cx="474" cy="88" r="16" />
      </g>

      {/* Schoolyard green bushes & wooden fence */}
      <g>
        <circle cx="75" cy="285" r="48" fill="#68B684" />
        <circle cx="130" cy="292" r="38" fill="#52A36F" />
        <circle cx="670" cy="286" r="46" fill="#68B684" />
        <circle cx="725" cy="292" r="40" fill="#52A36F" />
        {/* Wooden fence pickets */}
        <rect x="0" y="294" width="800" height="14" fill="#D8BA92" />
        {[40, 110, 180, 250, 320, 390, 460, 530, 600, 670, 740].map((x) => (
          <rect key={x} x={x} y="274" width="14" height="44" rx="4" fill="#E3C9A4" stroke="#C5A070" strokeWidth="2" />
        ))}
      </g>

      {/* Warm playground ground */}
      <rect x="0" y="312" width="800" height="188" fill="#F3E1C0" />
      <ellipse cx="400" cy="408" rx="345" ry="74" fill="#E9CFA2" />

      {/* Playful chalk hopscotch outline on ground */}
      <g opacity="0.55" stroke="#FFFDF9" strokeWidth="3.5" fill="none">
        <rect x="95" y="395" width="38" height="34" rx="5" />
        <rect x="135" y="395" width="38" height="34" rx="5" />
        <rect x="175" y="380" width="38" height="32" rx="5" />
        <rect x="175" y="414" width="38" height="32" rx="5" />
      </g>

      {/* Optional background red ball resting in the yard */}
      {showRedBall && (
        <g transform="translate(650, 375)">
          <RedBall scale={0.75} />
        </g>
      )}
    </g>
  );
}

export function NoeCharacter({
  mood = 'playful',
  facing = 'right',
}: {
  mood?: NoeMood;
  facing?: 'right' | 'left';
}) {
  const isTickling = mood === 'tickling';
  const isStopped = mood === 'stopped';
  const isSorry = mood === 'sorry';
  const isHappy = mood === 'playful' || mood === 'happy';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      {/* Shadow */}
      <ellipse cx="55" cy="184" rx="36" ry="9" fill="#B5986B" opacity="0.35" />

      {/* Legs & Red Sneakers */}
      <rect x="35" y="142" width="13" height="28" rx="6" fill="#F7C9A9" />
      <rect x="62" y="142" width="13" height="28" rx="6" fill="#F7C9A9" />
      <ellipse cx="42" cy="174" rx="12" ry="7" fill="#D93829" />
      <ellipse cx="69" cy="174" rx="12" ry="7" fill="#D93829" />

      {/* Shorts & Blue Star Sweater */}
      <rect x="30" y="124" width="50" height="24" rx="8" fill="#2B5278" />
      <rect x="27" y="88" width="56" height="44" rx="14" fill="#3B82C4" stroke="#235B8C" strokeWidth="2" />
      {/* Star on shirt */}
      <polygon
        points="55,99 58,107 66,107 60,112 62,120 55,115 48,120 50,112 44,107 52,107"
        fill="#F5B82E"
      />

      {/* Left Arm */}
      <path
        d={
          isTickling
            ? 'M 28 98 Q 10 96 14 114'
            : isStopped
            ? 'M 28 98 Q 14 115 20 132'
            : 'M 28 98 Q 14 116 20 134'
        }
        fill="none"
        stroke="#3B82C4"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx={isTickling ? 14 : 20} cy={isTickling ? 116 : 135} r="7" fill="#F7C9A9" />

      {/* Right Arm (reaching out to tickle if tickling!) */}
      <path
        d={
          isTickling
            ? 'M 82 98 Q 108 88 118 98'
            : isStopped
            ? 'M 82 98 Q 98 110 92 128'
            : 'M 82 98 Q 98 116 90 134'
        }
        fill="none"
        stroke="#3B82C4"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle
        cx={isTickling ? 120 : isStopped ? 92 : 90}
        cy={isTickling ? 98 : isStopped ? 130 : 135}
        r="7"
        fill="#F7C9A9"
      />

      {/* Tickle wiggle lines */}
      {isTickling && (
        <g stroke="#E07A2F" strokeWidth="2.5" strokeLinecap="round" fill="none">
          <path d="M 129 88 Q 135 94 129 102" />
          <path d="M 136 86 Q 142 94 136 104" />
        </g>
      )}

      {/* Head */}
      <circle cx="55" cy="54" r="33" fill="#F7C9A9" />
      <circle cx="35" cy="62" r="6" fill="#F29C85" opacity="0.48" />
      <circle cx="75" cy="62" r="6" fill="#F29C85" opacity="0.48" />

      {/* Golden-blond tousled hair */}
      <path
        d="M 22 48 C 20 20, 48 12, 62 17 C 78 14, 91 27, 88 48 C 78 34, 65 32, 54 35 C 40 32, 29 36, 22 48 Z"
        fill="#D69E2E"
      />
      <path d="M 48 18 Q 55 8 64 18" fill="#D69E2E" />

      {/* Eyes */}
      <circle cx="42" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="68" cy="54" r="4.2" fill="#2B2520" />
      <circle cx="43.5" cy="52.5" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="52.5" r="1.4" fill="#FFFFFF" />

      {/* Eyebrows */}
      {isStopped || isSorry ? (
        <g stroke="#975A16" strokeWidth="2.8" strokeLinecap="round">
          <path d="M 35 46 Q 42 42 48 45" fill="none" />
          <path d="M 62 45 Q 68 42 75 46" fill="none" />
        </g>
      ) : (
        <g stroke="#975A16" strokeWidth="3" strokeLinecap="round">
          <path d="M 35 44 Q 42 40 48 44" fill="none" />
          <path d="M 62 44 Q 68 40 75 44" fill="none" />
        </g>
      )}

      {/* Mouth */}
      {isStopped && <circle cx="55" cy="70" r="5" fill="#8C3328" />}
      {isSorry && (
        <path d="M 46 71 Q 55 67 64 71" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {(isHappy || isTickling) && (
        <path
          d="M 43 65 Q 55 78 67 65 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

export function ZoeCharacter({
  mood = 'laughing',
  facing = 'left',
}: {
  mood?: ZoeMood;
  facing?: 'right' | 'left';
}) {
  const isLaughing = mood === 'laughing' || mood === 'happy';
  const isTired = mood === 'tired';
  const isHandsOut = mood === 'hands_out';
  const isAngryStop = mood === 'angry_stop';
  const isBreathing = mood === 'breathing';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      {/* Shadow */}
      <ellipse cx="55" cy="184" rx="35" ry="9" fill="#B5986B" opacity="0.35" />

      {/* Legs & Shoes (right foot slightly raised if stomping on angry_stop) */}
      <rect x="36" y="142" width="12" height="28" rx="6" fill="#F7C9A9" />
      <rect x="62" y={isAngryStop ? 136 : 142} width="12" height="28" rx="6" fill="#F7C9A9" />
      <ellipse cx="42" cy="174" rx="11" ry="6.5" fill="#2F855A" />
      <ellipse cx="68" cy={isAngryStop ? 168 : 174} rx="11" ry="6.5" fill="#2F855A" />

      {/* Overalls & Sunny Shirt */}
      <rect x="30" y="120" width="50" height="28" rx="9" fill="#2F855A" />
      <rect x="28" y="88" width="54" height="38" rx="14" fill="#F5B82E" stroke="#C58B12" strokeWidth="2" />
      <rect x="34" y="102" width="42" height="6" rx="3" fill="#FFF2C2" />

      {/* Left Arm */}
      <path
        d={
          isHandsOut
            ? 'M 28 98 Q 10 92 6 98'
            : isLaughing
            ? 'M 28 98 Q 12 88 18 76'
            : 'M 28 98 Q 14 116 22 132'
        }
        fill="none"
        stroke="#F5B82E"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle
        cx={isHandsOut ? 5 : isLaughing ? 18 : 22}
        cy={isHandsOut ? 98 : isLaughing ? 74 : 134}
        r="6.5"
        fill="#F7C9A9"
      />

      {/* Right Arm (extended forward like a STOP sign!) */}
      <path
        d={
          isAngryStop || isHandsOut
            ? 'M 82 98 Q 108 90 120 92'
            : isLaughing
            ? 'M 82 98 Q 98 88 92 76'
            : 'M 82 98 Q 96 116 88 132'
        }
        fill="none"
        stroke="#F5B82E"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* Open palm when saying STOP */}
      {isAngryStop || isHandsOut ? (
        <circle cx="122" cy="92" r="8.5" fill="#F7C9A9" stroke={isAngryStop ? '#D93829' : '#C58B12'} strokeWidth="2" />
      ) : (
        <circle cx={isLaughing ? 92 : 88} cy={isLaughing ? 74 : 134} r="6.5" fill="#F7C9A9" />
      )}

      {/* Curly dark puff hair */}
      <circle cx="24" cy="40" r="15" fill="#3A2618" />
      <circle cx="86" cy="40" r="15" fill="#3A2618" />
      <circle cx="55" cy="24" r="18" fill="#3A2618" />

      {/* Head */}
      <circle cx="55" cy="54" r="33" fill="#F7C9A9" />

      {/* Coral headband */}
      <path d="M 25 41 Q 55 24 85 41" fill="none" stroke="#E05A47" strokeWidth="7" strokeLinecap="round" />

      {/* Cheeks */}
      <circle cx="35" cy="62" r="6" fill="#F29C85" opacity={isAngryStop ? 0.72 : 0.45} />
      <circle cx="75" cy="62" r="6" fill="#F29C85" opacity={isAngryStop ? 0.72 : 0.45} />

      {/* Eyes */}
      {isLaughing ? (
        <g stroke="#2B2520" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M 37 54 Q 42 48 47 54" />
          <path d="M 63 54 Q 68 48 73 54" />
        </g>
      ) : isTired ? (
        <g stroke="#2B2520" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M 37 56 Q 42 60 47 56" />
          <path d="M 63 56 Q 68 60 73 56" />
        </g>
      ) : (
        <g>
          <circle cx="42" cy="54" r="4.2" fill="#2B2520" />
          <circle cx="68" cy="54" r="4.2" fill="#2B2520" />
          <circle cx="43.5" cy="52.5" r="1.4" fill="#FFFFFF" />
          <circle cx="69.5" cy="52.5" r="1.4" fill="#FFFFFF" />
        </g>
      )}

      {/* Eyebrows */}
      {isAngryStop || isHandsOut ? (
        <g stroke="#3A2618" strokeWidth="3.5" strokeLinecap="round">
          <line x1="34" y1="43" x2="48" y2="48" />
          <line x1="76" y1="43" x2="62" y2="48" />
        </g>
      ) : (
        <g stroke="#3A2618" strokeWidth="2.8" strokeLinecap="round">
          <path d="M 36 45 Q 42 42 47 45" fill="none" />
          <path d="M 63 45 Q 68 42 74 45" fill="none" />
        </g>
      )}

      {/* Mouth */}
      {isLaughing && (
        <path
          d="M 42 64 Q 55 80 68 64 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {(isTired || isHandsOut || isAngryStop) && (
        <path d="M 45 72 Q 55 65 65 72" fill="none" stroke="#8C3328" strokeWidth="3.2" strokeLinecap="round" />
      )}
      {isBreathing && (
        <path d="M 46 69 Q 55 76 64 69" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
    </g>
  );
}

export function RedStopSign({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <polygon
        points="-22,-48 22,-48 48,-22 48,22 22,48 -22,48 -48,22 -48,-22"
        fill="#D93829"
        stroke="#FFFDF9"
        strokeWidth="5"
      />
      <text
        x="0"
        y="9"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="26"
        fontWeight="800"
        fontFamily="Bricolage Grotesque, sans-serif"
      >
        STOP
      </text>
    </g>
  );
}

export function RedBall({ scale = 1, spinning = false }: { scale?: number; spinning?: boolean }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="42" rx="34" ry="8" fill="#B5986B" opacity="0.35" />
      <motion.g
        animate={spinning ? { rotate: 360 } : { rotate: 0 }}
        transition={spinning ? { repeat: Infinity, duration: 1.6, ease: 'linear' } : undefined}
      >
        <circle cx="0" cy="0" r="36" fill="#D93829" stroke="#A82317" strokeWidth="3" />
        <path d="M -28 -16 Q 0 4 28 -16" fill="none" stroke="#FFFDF9" strokeWidth="4" opacity="0.85" />
        <path d="M -28 16 Q 0 -4 28 16" fill="none" stroke="#FFFDF9" strokeWidth="4" opacity="0.85" />
        <circle cx="-12" cy="-14" r="6" fill="#FFFFFF" opacity="0.35" />
      </motion.g>
    </g>
  );
}
