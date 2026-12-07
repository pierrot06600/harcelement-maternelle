import React from 'react';
import { motion } from 'motion/react';

export type LeoMood = 'excited' | 'angry' | 'lonely' | 'kind' | 'happy';
export type MiaMood = 'curious' | 'crying' | 'comforted' | 'smiling' | 'happy';

export function ClassroomBackdrop({
  showCornerCushion = false,
  showEmptyGare = false,
  trackLoop = false,
}: {
  showCornerCushion?: boolean;
  showEmptyGare?: boolean;
  trackLoop?: boolean;
}) {
  return (
    <g>
      {/* Warm sunny classroom wall */}
      <rect x="0" y="0" width="800" height="500" fill="#FDF8EE" />
      <rect x="0" y="310" width="800" height="190" fill="#F2E4CE" />
      {/* Baseboard */}
      <rect x="0" y="302" width="800" height="12" fill="#E3CEAE" />

      {/* Sunny classroom window on left */}
      <g transform="translate(55, 42)">
        <rect x="0" y="0" width="135" height="150" rx="14" fill="#DDF0FA" stroke="#D8BA92" strokeWidth="8" />
        <line x1="67.5" y1="0" x2="67.5" y2="150" stroke="#D8BA92" strokeWidth="6" />
        <line x1="0" y1="75" x2="135" y2="75" stroke="#D8BA92" strokeWidth="6" />
        {/* Soft clouds outside */}
        <circle cx="38" cy="40" r="14" fill="#FFFFFF" opacity="0.85" />
        <circle cx="52" cy="42" r="11" fill="#FFFFFF" opacity="0.85" />
        <circle cx="96" cy="110" r="12" fill="#FFFFFF" opacity="0.75" />
        <circle cx="110" cy="112" r="9" fill="#FFFFFF" opacity="0.75" />
      </g>

      {/* Low wooden toy shelf on right */}
      <g transform="translate(565, 175)">
        <rect x="0" y="0" width="185" height="127" rx="8" fill="#DFC096" stroke="#C5A070" strokeWidth="3" />
        <rect x="10" y="12" width="165" height="48" rx="4" fill="#C9A576" />
        <rect x="10" y="70" width="165" height="48" rx="4" fill="#C9A576" />
        {/* Toy blocks & books on shelf */}
        <rect x="22" y="24" width="24" height="34" rx="4" fill="#D93829" />
        <rect x="50" y="28" width="22" height="30" rx="4" fill="#F5B82E" />
        <rect x="76" y="22" width="20" height="36" rx="4" fill="#2F855A" />
        {/* Little teddy silhouette */}
        <circle cx="138" cy="36" r="14" fill="#B7794B" />
        <circle cx="127" cy="24" r="6" fill="#B7794B" />
        <circle cx="149" cy="24" r="6" fill="#B7794B" />
        <circle cx="138" cy="39" r="6" fill="#E6C3A1" />
        {/* Lower shelf cubes */}
        <rect x="24" y="84" width="32" height="32" rx="5" fill="#4A90D9" />
        <rect x="64" y="88" width="28" height="28" rx="5" fill="#F5B82E" />
        <circle cx="135" cy="100" r="15" fill="#E05A47" />
      </g>

      {/* Cozy corner cushion for Mia when needed */}
      {showCornerCushion && (
        <g transform="translate(560, 345)">
          <ellipse cx="75" cy="52" rx="68" ry="26" fill="#E8D8EE" stroke="#CBB4D6" strokeWidth="3" />
          <ellipse cx="75" cy="46" rx="56" ry="18" fill="#F4EAF8" />
        </g>
      )}

      {/* THE ICONIC BLUE RUG (Tapis bleu) */}
      <g>
        <ellipse cx="400" cy="410" rx="335" ry="76" fill="#3B82C4" />
        <ellipse
          cx="400"
          cy="406"
          rx="322"
          ry="68"
          fill="#4A93D6"
          stroke="#FFF5DB"
          strokeWidth="4"
          strokeDasharray="12 8"
        />
        {/* Wooden track curves on the rug */}
        {trackLoop ? (
          <g opacity="0.88">
            <ellipse
              cx="400"
              cy="406"
              rx="235"
              ry="42"
              fill="none"
              stroke="#C99B63"
              strokeWidth="12"
            />
            <ellipse
              cx="400"
              cy="406"
              rx="235"
              ry="42"
              fill="none"
              stroke="#E7C697"
              strokeWidth="6"
              strokeDasharray="10 10"
            />
          </g>
        ) : (
          <g opacity="0.82">
            <path
              d="M 155 418 Q 400 385 645 418"
              fill="none"
              stroke="#C99B63"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 155 418 Q 400 385 645 418"
              fill="none"
              stroke="#E7C697"
              strokeWidth="6"
              strokeDasharray="10 10"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>

      {/* Optional Empty Station Sign */}
      {showEmptyGare && (
        <g transform="translate(135, 310)">
          <rect x="24" y="25" width="8" height="65" rx="3" fill="#B5835A" />
          <rect x="0" y="0" width="58" height="32" rx="8" fill="#FFFDF9" stroke="#C5A070" strokeWidth="3" />
          <text
            x="29"
            y="21"
            textAnchor="middle"
            fill="#6B5A4E"
            fontSize="13"
            fontWeight="700"
            fontFamily="Bricolage Grotesque, sans-serif"
          >
            GARE ?
          </text>
        </g>
      )}
    </g>
  );
}

export function WoodenRedTrain({
  wheelSpin = false,
  facing = 'right',
}: {
  wheelSpin?: boolean;
  facing?: 'right' | 'left';
}) {
  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-150, 0)' : undefined}>
      {/* Soft shadow on rug */}
      <ellipse cx="75" cy="96" rx="64" ry="10" fill="#1E4E79" opacity="0.24" />
      {/* Rear magnetic hitch */}
      <rect x="0" y="70" width="14" height="10" rx="3" fill="#4A5568" />
      <circle cx="3" cy="75" r="5" fill="#718096" />

      {/* Wooden chassis base */}
      <rect x="12" y="70" width="124" height="16" rx="6" fill="#E3B778" stroke="#B68544" strokeWidth="2.5" />

      {/* Red cabin (left/back) */}
      <rect x="18" y="22" width="52" height="50" rx="8" fill="#D93829" stroke="#A82317" strokeWidth="2.5" />
      {/* Cabin roof */}
      <rect x="12" y="14" width="64" height="12" rx="6" fill="#F5B82E" stroke="#C58B12" strokeWidth="2" />
      {/* Cabin window */}
      <rect x="30" y="32" width="28" height="22" rx="5" fill="#EBF6FC" stroke="#A82317" strokeWidth="2" />

      {/* Red boiler (front) */}
      <rect x="68" y="36" width="60" height="36" rx="10" fill="#E54334" stroke="#A82317" strokeWidth="2.5" />
      {/* Front nose bumper */}
      <path d="M 128 54 L 142 74 L 128 76 Z" fill="#F5B82E" stroke="#C58B12" strokeWidth="2" />
      {/* Wooden chimney */}
      <rect x="102" y="14" width="16" height="24" rx="4" fill="#D93829" stroke="#A82317" strokeWidth="2" />
      <rect x="98" y="10" width="24" height="8" rx="4" fill="#F5B82E" stroke="#C58B12" strokeWidth="2" />

      {/* Gold decorative stripe */}
      <rect x="74" y="50" width="48" height="6" rx="3" fill="#F5B82E" />

      {/* Spinning wooden wheels */}
      {[34, 76, 114].map((cx, idx) => (
        <g key={cx} transform={`translate(${cx}, 84)`}>
          <motion.g
            animate={wheelSpin ? { rotate: 360 } : { rotate: 0 }}
            transition={
              wheelSpin
                ? { repeat: Infinity, duration: 1.1, ease: 'linear' }
                : { duration: 0.3 }
            }
          >
            <circle cx="0" cy="0" r={idx === 0 ? 14 : 12} fill="#3B2F2F" stroke="#F5B82E" strokeWidth="3" />
            <circle cx="0" cy="0" r="4" fill="#E3B778" />
            <line x1="-8" y1="0" x2="8" y2="0" stroke="#E3B778" strokeWidth="2" />
          </motion.g>
        </g>
      ))}
    </g>
  );
}

export function WoodenYellowWagon({ wheelSpin = false }: { wheelSpin?: boolean }) {
  return (
    <g>
      {/* Shadow */}
      <ellipse cx="48" cy="78" rx="44" ry="8" fill="#1E4E79" opacity="0.22" />
      {/* Front magnetic hitch */}
      <rect x="86" y="52" width="14" height="10" rx="3" fill="#4A5568" />
      <circle cx="98" cy="57" r="5" fill="#2F855A" />

      {/* Wooden base */}
      <rect x="8" y="52" width="80" height="14" rx="5" fill="#E3B778" stroke="#B68544" strokeWidth="2.5" />
      {/* Yellow wagon box */}
      <rect x="12" y="20" width="72" height="34" rx="8" fill="#F5B82E" stroke="#C58B12" strokeWidth="2.5" />
      {/* Decorative wooden stripe & star */}
      <rect x="18" y="28" width="60" height="6" rx="3" fill="#FFF2C2" />
      <circle cx="48" cy="43" r="6" fill="#D93829" />

      {/* Wooden wheels */}
      {[28, 68].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 64)`}>
          <motion.g
            animate={wheelSpin ? { rotate: 360 } : { rotate: 0 }}
            transition={
              wheelSpin
                ? { repeat: Infinity, duration: 1.1, ease: 'linear' }
                : { duration: 0.3 }
            }
          >
            <circle cx="0" cy="0" r="11" fill="#3B2F2F" stroke="#E3B778" strokeWidth="3" />
            <circle cx="0" cy="0" r="3.5" fill="#F5B82E" />
          </motion.g>
        </g>
      ))}
    </g>
  );
}

export function LeoCharacter({
  mood = 'excited',
  holdingYellowWagon = false,
  facing = 'right',
}: {
  mood?: LeoMood;
  holdingYellowWagon?: boolean;
  facing?: 'right' | 'left';
}) {
  const isAngry = mood === 'angry';
  const isLonely = mood === 'lonely';
  const isKind = mood === 'kind';
  const isHappy = mood === 'happy' || mood === 'excited';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      {/* Shadow */}
      <ellipse cx="55" cy="182" rx="36" ry="9" fill="#1E4E79" opacity="0.2" />

      {/* Shoes & Legs */}
      <rect x="34" y="144" width="14" height="28" rx="6" fill="#2B5278" />
      <rect x="62" y="144" width="14" height="28" rx="6" fill="#2B5278" />
      <ellipse cx="41" cy="174" rx="11" ry="7" fill="#D93829" />
      <ellipse cx="69" cy="174" rx="11" ry="7" fill="#D93829" />

      {/* Striped sweater + overalls */}
      <rect x="27" y="92" width="56" height="58" rx="16" fill="#E05A47" />
      <rect x="31" y="108" width="48" height="42" rx="12" fill="#34689A" />
      <rect x="35" y="94" width="8" height="20" rx="3" fill="#34689A" />
      <rect x="67" y="94" width="8" height="20" rx="3" fill="#34689A" />
      <circle cx="39" cy="112" r="3" fill="#F5B82E" />
      <circle cx="71" cy="112" r="3" fill="#F5B82E" />

      {/* Left arm */}
      <path
        d={isAngry ? 'M 28 102 Q 10 112 16 130' : 'M 28 102 Q 14 120 22 138'}
        fill="none"
        stroke="#E05A47"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx={isAngry ? 16 : 22} cy={isAngry ? 132 : 140} r="7" fill="#F7C9A9" />

      {/* Right arm (extended if holding wagon) */}
      <path
        d={
          holdingYellowWagon
            ? 'M 82 102 Q 104 108 112 114'
            : isAngry
            ? 'M 82 102 Q 100 105 94 126'
            : 'M 82 102 Q 96 120 88 138'
        }
        fill="none"
        stroke="#E05A47"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle
        cx={holdingYellowWagon ? 114 : isAngry ? 94 : 88}
        cy={holdingYellowWagon ? 115 : isAngry ? 128 : 140}
        r="7"
        fill="#F7C9A9"
      />

      {/* Little yellow wagon in Leo's hand */}
      {holdingYellowWagon && (
        <g transform="translate(96, 86) scale(0.55)">
          <WoodenYellowWagon />
        </g>
      )}

      {/* Head */}
      <circle cx="55" cy="56" r="34" fill="#F7C9A9" />
      {/* Rosy cheeks */}
      <circle cx="35" cy="64" r="6" fill="#F29C85" opacity={isAngry ? 0.75 : 0.45} />
      <circle cx="75" cy="64" r="6" fill="#F29C85" opacity={isAngry ? 0.75 : 0.45} />

      {/* Curly chestnut hair */}
      <path
        d="M 21 50 C 20 22, 46 14, 58 18 C 72 14, 90 26, 89 50 C 82 38, 70 36, 56 38 C 40 36, 28 40, 21 50 Z"
        fill="#6B4226"
      />
      <circle cx="42" cy="24" r="10" fill="#6B4226" />
      <circle cx="62" cy="22" r="11" fill="#6B4226" />
      <circle cx="77" cy="31" r="9" fill="#6B4226" />

      {/* Eyes */}
      <circle cx="42" cy="56" r="4.2" fill="#2B2520" />
      <circle cx="68" cy="56" r="4.2" fill="#2B2520" />
      <circle cx="43.5" cy="54.5" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="54.5" r="1.4" fill="#FFFFFF" />

      {/* Eyebrows */}
      {isAngry ? (
        <g stroke="#54331D" strokeWidth="3.5" strokeLinecap="round">
          <line x1="34" y1="45" x2="48" y2="50" />
          <line x1="76" y1="45" x2="62" y2="50" />
        </g>
      ) : isLonely || isKind ? (
        <g stroke="#54331D" strokeWidth="3" strokeLinecap="round">
          <path d="M 35 48 Q 42 44 48 47" fill="none" />
          <path d="M 62 47 Q 68 44 75 48" fill="none" />
        </g>
      ) : (
        <g stroke="#54331D" strokeWidth="3" strokeLinecap="round">
          <path d="M 35 46 Q 42 42 48 46" fill="none" />
          <path d="M 62 46 Q 68 42 75 46" fill="none" />
        </g>
      )}

      {/* Mouth */}
      {isAngry && (
        <path d="M 45 73 Q 55 66 65 73" fill="none" stroke="#8C3328" strokeWidth="3.5" strokeLinecap="round" />
      )}
      {isLonely && (
        <path d="M 46 72 Q 55 68 64 72" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {isKind && (
        <path d="M 46 69 Q 55 75 64 69" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {isHappy && (
        <path
          d="M 43 67 Q 55 80 67 67 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

export function MiaCharacter({
  mood = 'curious',
  facing = 'right',
  tearVisible = true,
}: {
  mood?: MiaMood;
  facing?: 'right' | 'left';
  tearVisible?: boolean;
}) {
  const isCrying = mood === 'crying';
  const isComforted = mood === 'comforted';
  const isSmiling = mood === 'smiling' || mood === 'happy';

  return (
    <g transform={facing === 'left' ? 'scale(-1, 1) translate(-110, 0)' : undefined}>
      {/* Shadow */}
      <ellipse cx="55" cy="182" rx="34" ry="9" fill="#1E4E79" opacity="0.2" />

      {/* Shoes & Legs */}
      <rect x="37" y="144" width="12" height="28" rx="6" fill="#F7C9A9" />
      <rect x="61" y="144" width="12" height="28" rx="6" fill="#F7C9A9" />
      <ellipse cx="43" cy="174" rx="10" ry="6.5" fill="#F5B82E" />
      <ellipse cx="67" cy="174" rx="10" ry="6.5" fill="#F5B82E" />

      {/* Cozy teal-and-mustard pinafore dress */}
      <path d="M 32 95 L 78 95 L 88 152 L 22 152 Z" fill="#2F855A" stroke="#236644" strokeWidth="2" />
      <rect x="34" y="92" width="42" height="20" rx="8" fill="#F5B82E" />
      <circle cx="55" cy="128" r="7" fill="#FFF2C2" opacity="0.7" />

      {/* Arms */}
      <path
        d={isCrying ? 'M 33 102 Q 20 116 32 128' : 'M 33 102 Q 18 118 24 136'}
        fill="none"
        stroke="#F5B82E"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={isCrying ? 33 : 24} cy={isCrying ? 129 : 138} r="6.5" fill="#F7C9A9" />

      <path
        d={isSmiling ? 'M 77 102 Q 98 90 98 76' : 'M 77 102 Q 92 118 86 136'}
        fill="none"
        stroke="#F5B82E"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle cx={isSmiling ? 98 : 86} cy={isSmiling ? 74 : 138} r="6.5" fill="#F7C9A9" />

      {/* Twin Hair Buns */}
      <circle cx="24" cy="32" r="14" fill="#3A2618" />
      <circle cx="86" cy="32" r="14" fill="#3A2618" />
      <circle cx="29" cy="36" r="5" fill="#F5B82E" />
      <circle cx="81" cy="36" r="5" fill="#F5B82E" />

      {/* Head */}
      <circle cx="55" cy="56" r="33" fill="#F7C9A9" />
      {/* Hair bangs */}
      <path
        d="M 22 52 C 22 24, 88 24, 88 52 C 76 38, 64 36, 55 40 C 44 36, 32 38, 22 52 Z"
        fill="#3A2618"
      />

      {/* Cheeks */}
      <circle cx="35" cy="64" r="6" fill="#F29C85" opacity={isCrying ? 0.35 : 0.55} />
      <circle cx="75" cy="64" r="6" fill="#F29C85" opacity={isCrying ? 0.35 : 0.55} />

      {/* Eyes */}
      {isCrying ? (
        <g stroke="#2B2520" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M 37 57 Q 42 53 47 57" />
          <path d="M 63 57 Q 68 53 73 57" />
        </g>
      ) : (
        <g>
          <circle cx="42" cy="56" r="4.2" fill="#2B2520" />
          <circle cx="68" cy="56" r="4.2" fill="#2B2520" />
          <circle cx="43.5" cy="54.5" r="1.4" fill="#FFFFFF" />
          <circle cx="69.5" cy="54.5" r="1.4" fill="#FFFFFF" />
        </g>
      )}

      {/* Big Glistening Tear */}
      {isCrying && tearVisible && (
        <motion.path
          d="M 70 61 C 70 61, 76 70, 70 74 C 64 70, 70 61, 70 61 Z"
          fill="#63B3ED"
          stroke="#3182CE"
          strokeWidth="1.2"
          animate={{ y: [0, 5, 0], opacity: [0.95, 1, 0.85] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        />
      )}

      {/* Eyebrows */}
      {isCrying ? (
        <g stroke="#3A2618" strokeWidth="2.8" strokeLinecap="round">
          <line x1="36" y1="49" x2="47" y2="46" />
          <line x1="74" y1="49" x2="63" y2="46" />
        </g>
      ) : (
        <g stroke="#3A2618" strokeWidth="2.8" strokeLinecap="round">
          <path d="M 36 46 Q 42 43 47 46" fill="none" />
          <path d="M 63 46 Q 68 43 74 46" fill="none" />
        </g>
      )}

      {/* Mouth */}
      {isCrying && (
        <path d="M 46 73 Q 55 66 64 73" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {(mood === 'curious' || isComforted) && (
        <path d="M 47 70 Q 55 76 63 70" fill="none" stroke="#8C3328" strokeWidth="3" strokeLinecap="round" />
      )}
      {isSmiling && (
        <path
          d="M 43 66 Q 55 81 67 66 Z"
          fill="#C53030"
          stroke="#8C3328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

export function SpeechBubble({
  x,
  y,
  text,
  tone = 'warm',
}: {
  x: number;
  y: number;
  text: string;
  tone?: 'loud' | 'gentle' | 'warm';
}) {
  const stroke = tone === 'loud' ? '#D93829' : tone === 'gentle' ? '#2F855A' : '#3182CE';
  const fill = tone === 'loud' ? '#FFF5F5' : tone === 'gentle' ? '#F0FFF4' : '#FFFDF9';
  const width = Math.max(150, text.length * 9.5 + 32);

  return (
    <g transform={`translate(${x}, ${y})`}>
      <motion.g
        initial={{ scale: 0.7, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      >
        <rect
          x={-width / 2}
          y="-28"
          width={width}
          height="52"
          rx="22"
          fill={fill}
          stroke={stroke}
          strokeWidth="3.5"
        />
        <polygon points="-10,24 10,24 0,38" fill={fill} stroke={stroke} strokeWidth="3.5" />
        <rect x="-12" y="18" width="24" height="9" fill={fill} />
        <text
          x="0"
          y="4"
          textAnchor="middle"
          fill="#2B2520"
          fontSize={tone === 'loud' ? '17' : '16'}
          fontWeight="700"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          {text}
        </text>
      </motion.g>
    </g>
  );
}
