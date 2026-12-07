import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ForestSceneKey } from '../../types';
import { SpeechBubble } from './StoryAssets';
import {
  ForestRock,
  GaspardFox,
  LilaDoe,
  SoftForestBackdrop,
  YellowBush,
} from './ForestAssets';

interface ForestInteractiveScenesProps {
  sceneKey: ForestSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function ForestInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: ForestInteractiveScenesProps) {
  return (
    <g>
      <SoftForestBackdrop
        showSlope={sceneKey === 'lila_hides_slope'}
        showDistantFriends={sceneKey === 'lila_alone_tree'}
      />

      {/* PAGE 1: Gaspard jumps from one stone/rock to the next */}
      {sceneKey === 'forest_rocks' && (
        <g>
          <g transform="translate(290, 412)">
            <ForestRock scale={0.95} variant="round" />
          </g>
          <g transform="translate(455, 396)">
            <ForestRock scale={1.15} variant="tall" />
          </g>
          <g transform="translate(625, 412)">
            <ForestRock scale={1} variant="round" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={
              interacted
                ? { x: [230, 395, 560], y: [252, 200, 252] }
                : { x: 230, y: 258 }
            }
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            whileTap={{ scale: 0.96 }}
          >
            <GaspardFox mood="jumping" facing="right" />
            {!interacted && <TouchRing cx={60} cy={70} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={455} y={145} text="Hop ! Sur les gros rochers !" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 2: Near the big tree, Lila sits all alone with lowered ears */}
      {sceneKey === 'lila_alone_tree' && (
        <g>
          {/* Gaspard watching gently from the right */}
          <g transform="translate(555, 275)">
            <GaspardFox mood="gentle" facing="left" />
          </g>

          {/* Lila sitting alone near the big tree */}
          <g transform="translate(185, 290)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -6, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <LilaDoe mood={interacted ? 'shy' : 'lonely'} facing="right" sitting />
              {!interacted && <TouchRing cx={60} cy={55} />}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 265, x: 225 }}
                animate={{ opacity: [0, 1, 0], y: 205, x: 225 }}
                transition={{ duration: 1.4 }}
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

      {/* PAGE 3: Gaspard stops, approaches gently and asks Lila to play */}
      {sceneKey === 'gaspard_asks' && (
        <g>
          <g transform="translate(185, 286)">
            <LilaDoe mood={interacted ? 'shy' : 'lonely'} facing="right" sitting />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 345 : 495, y: 274 }}
            transition={{ type: 'spring', stiffness: 110, damping: 16 }}
            whileTap={{ scale: 0.97 }}
          >
            <GaspardFox mood="gentle" facing="left" />
            {!interacted && <TouchRing cx={55} cy={70} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={400} y={195} text="Tu veux jouer avec moi ?" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 4: Lila lifts her head, eyes shining */}
      {sceneKey === 'lila_not_fast' && (
        <g>
          <g transform="translate(465, 274)">
            <GaspardFox mood="smiling" facing="left" />
          </g>

          <g transform="translate(205, 276)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <LilaDoe mood="shy" facing="right" />
              {!interacted && <TouchRing cx={60} cy={52} />}
            </motion.g>
          </g>

          {interacted && (
            <g>
              <SpeechBubble x={295} y={190} text="Je ne cours pas aussi vite…" tone="warm" />
              <g transform="translate(245, 240)">
                <motion.polygon
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: [0.8, 1.2, 1], opacity: 1 }}
                  points="0,-14 4,-4 14,0 4,4 0,14 -4,4 -14,0 -4,-4"
                  fill="#FACC15"
                  stroke="#B45309"
                  strokeWidth="1.5"
                />
              </g>
              <g transform="translate(295, 246)">
                <motion.polygon
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: [0.8, 1.2, 1], opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  points="0,-11 3,-3 11,0 3,3 0,11 -3,3 -11,0 -3,-3"
                  fill="#FACC15"
                  stroke="#B45309"
                  strokeWidth="1.5"
                />
              </g>
            </g>
          )}
        </g>
      )}

      {/* PAGE 5: Gaspard proposes hide-and-seek up to 3 */}
      {sceneKey === 'gaspard_hide_seek' && (
        <g>
          <g transform="translate(195, 276)">
            <LilaDoe mood="laughing" facing="right" />
          </g>

          {/* Gaspard runs behind the big yellow bush */}
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 525 : 375, y: interacted ? 250 : 272 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          >
            <GaspardFox mood="happy" facing={interacted ? 'left' : 'right'} />
            {!interacted && <TouchRing cx={60} cy={70} />}
          </motion.g>

          {/* Yellow bush in front of Gaspard's hiding spot */}
          <g transform="translate(595, 366)">
            <YellowBush scale={1.15} />
          </g>

          {interacted && (
            <SpeechBubble x={430} y={175} text="Tu comptes jusqu’à trois !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 6: Lila counts 1, 2, 3 and finds Gaspard behind the yellow bush */}
      {sceneKey === 'yellow_bush_found' && (
        <g>
          <g transform="translate(210, 276)">
            <LilaDoe mood="laughing" facing="right" />
          </g>

          {/* Gaspard peeks out behind the yellow bush when tapped */}
          <motion.g
            animate={{ x: interacted ? 555 : 535, y: interacted ? 228 : 270 }}
            transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          >
            <GaspardFox mood="happy" facing="left" />
          </motion.g>

          <g transform="translate(585, 364)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [1, 1.07, 1], y: [0, 8, 0] } : { scale: 1 }}
              transition={{ duration: 0.45 }}
              whileTap={{ scale: 0.95 }}
            >
              <YellowBush scale={1.18} />
              {!interacted && <TouchRing cx={0} cy={-5} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={385} y={170} text="Un, deux, trois ! Trouvé !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 7: Gaspard helps Lila climb up the little slope */}
      {sceneKey === 'lila_hides_slope' && (
        <g>
          {/* Gaspard reaching out a helping paw */}
          <g transform="translate(415, 268)">
            <GaspardFox mood="helping" facing="right" />
          </g>

          {/* Lila climbing smoothly up the little slope when tapped */}
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{
              x: interacted ? 530 : 575,
              y: interacted ? 216 : 265,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 15 }}
            whileTap={{ scale: 0.97 }}
          >
            <LilaDoe mood={interacted ? 'happy' : 'slipping'} facing="left" />
            {!interacted && <TouchRing cx={55} cy={70} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={490} y={155} text="Hop ! Je t’aide à monter !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 8: Side by side under the big tree */}
      {sceneKey === 'friends_under_tree' && (
        <g>
          <g transform="translate(585, 372)">
            <YellowBush scale={0.95} />
          </g>

          <g transform="translate(215, 286)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GaspardFox mood="happy" facing="right" sitting />
            </motion.g>
          </g>

          <g transform="translate(325, 282)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <LilaDoe mood="happy" facing="left" sitting />
              {!interacted && <TouchRing cx={20} cy={65} />}
            </motion.g>
          </g>

          {interacted && (
            <g>
              <SpeechBubble x={345} y={195} text="C’est doux d’être amis !" tone="gentle" />
              <g transform="translate(316, 245)">
                <motion.path
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1.15, opacity: 1 }}
                  d="M 18 32 C 18 32, 2 21, 2 11 C 2 5, 7 1, 12 1 C 15 1, 17.5 3, 18 5 C 18.5 3, 21 1, 24 1 C 29 1, 34 5, 34 11 C 34 21, 18 32, 18 32 Z"
                  fill="#E05A47"
                />
              </g>
            </g>
          )}
        </g>
      )}
    </g>
  );
}
