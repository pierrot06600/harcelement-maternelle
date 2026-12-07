import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SamiSceneKey } from '../../types';
import { SpeechBubble } from './StoryAssets';
import {
  MotricityBackdrop,
  SamiCharacter,
  TeacherCharacter,
  TomCharacter,
} from './SamiAssets';

interface SamiInteractiveScenesProps {
  sceneKey: SamiSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function SamiInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: SamiInteractiveScenesProps) {
  return (
    <g>
      <MotricityBackdrop showSunSky={sceneKey === 'sun_and_sky' && interacted} />

      {/* PAGE 1: Sami arrives happy with his blue & yellow shoes */}
      {sceneKey === 'sami_arrives' && (
        <g>
          <g transform="translate(340, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <SamiCharacter mood="happy" sparkleShoes={interacted} />
              {!interacted && <TouchRing cx={55} cy={165} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={400} y={165} text="Une bleue et une jaune !" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 2: Tom points at Sami's feet and laughs */}
      {sceneKey === 'tom_points_laughs' && (
        <g>
          <g transform="translate(475, 226)">
            <SamiCharacter mood={interacted ? 'surprised' : 'happy'} facing="left" />
          </g>

          <g transform="translate(205, 226)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { x: [0, 12, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <TomCharacter mood="laughing" facing="right" />
              {!interacted && <TouchRing cx={55} cy={90} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={295} y={165} text="Des chaussures bizarres !" tone="loud" />
          )}
        </g>
      )}

      {/* PAGE 3: Sami lowers head, hides feet, blushes red */}
      {sceneKey === 'sami_embarrassed' && (
        <g>
          <g transform="translate(185, 226)">
            <TomCharacter mood="laughing" facing="right" />
          </g>

          <g transform="translate(455, 232)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              whileTap={{ scale: 0.97 }}
            >
              <SamiCharacter mood="shy_red" hideFeet facing="left" />
              {!interacted && <TouchRing cx={55} cy={80} />}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 220, x: 495 }}
                animate={{ opacity: [0, 1, 0], y: 145, x: 495 }}
                transition={{ duration: 1.5 }}
              >
                <path
                  d="M 18 32 C 18 32, 2 21, 2 11 C 2 5, 7 1, 12 1 C 15 1, 17.5 3, 18 5 C 18.5 3, 21 1, 24 1 C 29 1, 34 5, 34 11 C 34 21, 18 32, 18 32 Z"
                  fill="#E05A47"
                />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {/* PAGE 4: Teacher approaches calmly */}
      {sceneKey === 'teacher_asks' && (
        <g>
          <g transform="translate(475, 230)">
            <SamiCharacter mood="shy_red" hideFeet facing="left" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 310 : 185, y: 174 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          >
            <TeacherCharacter facing="right" />
            {!interacted && <TouchRing cx={65} cy={100} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={385} y={120} text="Pourquoi ces chaussures ?" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 5: Sami lifts head gently and explains */}
      {sceneKey === 'sami_explains' && (
        <g>
          <g transform="translate(260, 174)">
            <TeacherCharacter facing="right" />
          </g>

          <g transform="translate(465, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <SamiCharacter
                mood={interacted ? 'proud' : 'shy_red'}
                hideFeet={!interacted}
                facing="left"
                sparkleShoes={interacted}
              />
              {!interacted && <TouchRing cx={55} cy={70} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={490} y={162} text="Ce sont mes préférées !" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 6: Tom looks at Sami's shoes shining like sun in sky */}
      {sceneKey === 'sun_and_sky' && (
        <g>
          <g transform="translate(215, 224)">
            <TomCharacter mood={interacted ? 'curious' : 'laughing'} facing="right" />
          </g>

          <g transform="translate(465, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              whileTap={{ scale: 0.96 }}
            >
              <SamiCharacter mood="proud" facing="left" sparkleShoes={interacted} />
              {!interacted && <TouchRing cx={55} cy={165} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={400} y={165} text="Comme le soleil dans le ciel !" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 7: Tom apologizes and shows his dinosaur socks! */}
      {sceneKey === 'tom_dino_socks' && (
        <g>
          <g transform="translate(465, 224)">
            <SamiCharacter mood={interacted ? 'smiling' : 'proud'} facing="left" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 310 : 210, y: 224 }}
            transition={{ type: 'spring', stiffness: 130, damping: 16 }}
          >
            <TomCharacter
              mood={interacted ? 'happy' : 'sorry'}
              facing="right"
              showDinoSocks={interacted}
            />
            {!interacted && <TouchRing cx={55} cy={110} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={340} y={162} text="Pardon ! Regarde mes dinos !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 8: Everyone shows their sweaters, hairclips, and teddies! */}
      {sceneKey === 'class_differences' && (
        <g>
          {/* Left friend with teddy bear */}
          <g transform="translate(120, 240)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <circle cx="45" cy="120" r="24" fill="#9B2C2C" />
              <circle cx="45" cy="54" r="28" fill="#F7C9A9" />
              <path d="M 19 48 Q 45 20 71 48" fill="#4A2E1B" />
              <circle cx="36" cy="54" r="3.5" fill="#2B2520" />
              <circle cx="54" cy="54" r="3.5" fill="#2B2520" />
              <path d="M 36 66 Q 45 74 54 66" fill="none" stroke="#8C3328" strokeWidth="2.8" strokeLinecap="round" />
              {/* Cute Teddy (Doudou) */}
              <circle cx="82" cy="112" r="16" fill="#C98A5B" />
              <circle cx="72" cy="98" r="6" fill="#C98A5B" />
              <circle cx="92" cy="98" r="6" fill="#C98A5B" />
              <circle cx="82" cy="115" r="7" fill="#F2D7BD" />
            </motion.g>
          </g>

          {/* Sami smiling in center */}
          <g transform="translate(285, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -12, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <SamiCharacter mood="smiling" sparkleShoes={interacted} />
              {!interacted && <TouchRing cx={55} cy={95} />}
            </motion.g>
          </g>

          {/* Tom showing dino socks */}
          <g transform="translate(420, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -12, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
            >
              <TomCharacter mood="happy" facing="left" showDinoSocks />
            </motion.g>
          </g>

          {/* Right friend with star hairclip (barrette) */}
          <g transform="translate(575, 240)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <rect x="20" y="92" width="50" height="54" rx="14" fill="#805AD5" />
              <circle cx="45" cy="54" r="28" fill="#E8B28D" />
              <circle cx="22" cy="40" r="12" fill="#2D221E" />
              <circle cx="68" cy="40" r="12" fill="#2D221E" />
              {/* Star hairclip (barrette) */}
              <polygon
                points="66,28 69,34 75,34 70,38 72,44 66,40 60,44 62,38 57,34 63,34"
                fill="#F5B82E"
              />
              <circle cx="36" cy="54" r="3.5" fill="#2B2520" />
              <circle cx="54" cy="54" r="3.5" fill="#2B2520" />
              <path d="M 36 66 Q 45 74 54 66" fill="none" stroke="#7B341E" strokeWidth="2.8" strokeLinecap="round" />
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={400} y={150} text="Tous différents, tous jolis !" tone="gentle" />
          )}
        </g>
      )}
    </g>
  );
}
