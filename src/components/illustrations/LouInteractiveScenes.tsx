import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LouSceneKey } from '../../types';
import { LeoCharacter, SpeechBubble } from './StoryAssets';
import {
  CourtyardPathBackdrop,
  FoamCubeTower,
  HeavyPebble,
  LouCharacter,
  NinaCharacter,
  PurpleFoamCube,
  SoftFeather,
} from './LouAssets';

interface LouInteractiveScenesProps {
  sceneKey: LouSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function LouInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: LouInteractiveScenesProps) {
  return (
    <g>
      <CourtyardPathBackdrop />

      {/* PAGE 1: Lou builds a tall foam cube tower */}
      {sceneKey === 'lou_builds_tower' && (
        <g>
          <g transform="translate(230, 224)">
            <LouCharacter mood="building" />
          </g>

          <g transform="translate(420, 178)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [1, 1.05, 1] } : { scale: 1 }}
              transition={{ duration: 0.45 }}
            >
              <FoamCubeTower />
              {!interacted && <TouchRing cx={28} cy={120} />}
            </motion.g>
          </g>

          {/* Purple cube waiting beside the tower */}
          <g transform="translate(525, 378)">
            <PurpleFoamCube scale={0.95} />
          </g>

          {interacted && (
            <SpeechBubble x={380} y={142} text="Presque finie ma tour !" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 2: Léo passes by and says mean words */}
      {sceneKey === 'leo_mean_words' && (
        <g>
          <g transform="translate(450, 178)">
            <FoamCubeTower />
          </g>
          <g transform="translate(320, 224)">
            <LouCharacter mood={interacted ? 'hurt' : 'building'} />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 195 : 135, y: 224 }}
            transition={{ type: 'spring', stiffness: 150, damping: 16 }}
          >
            <LeoCharacter mood="angry" />
            {!interacted && <TouchRing cx={55} cy={80} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={275} y={162} text="Ta tour est nulle !" tone="loud" />
          )}
        </g>
      )}

      {/* PAGE 3: Words feel like a heavy stone */}
      {sceneKey === 'heavy_pebble' && (
        <g>
          <g transform="translate(510, 178)">
            <FoamCubeTower />
          </g>
          <g transform="translate(610, 378)">
            <PurpleFoamCube scale={0.95} />
          </g>

          <g transform="translate(220, 224)">
            <LouCharacter mood="hurt" />
          </g>

          {/* Heavy grey pebble visual */}
          <g transform="translate(395, 295)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, 18, 12], scale: [1, 1.12, 1.05] } : { y: 0, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <HeavyPebble scale={1.15} />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={385} y={168} text="Un gros caillou tout lourd..." tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 4: Lou sits sad on the ground with head on knees */}
      {sceneKey === 'lou_sits_sad' && (
        <g>
          <g transform="translate(515, 178)">
            <FoamCubeTower />
          </g>

          <g transform="translate(260, 232)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              whileTap={{ scale: 0.97 }}
            >
              <LouCharacter mood="sitting_sad" />
              {!interacted && <TouchRing cx={55} cy={128} />}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 270, x: 310 }}
                animate={{ opacity: [0, 1, 0], y: 185, x: 310 }}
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

      {/* PAGE 5: Nina approaches and encourages Lou */}
      {sceneKey === 'nina_encourages' && (
        <g>
          <g transform="translate(530, 178)">
            <FoamCubeTower />
          </g>

          <g transform="translate(210, 232)">
            <LouCharacter mood={interacted ? 'hurt' : 'sitting_sad'} />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 340 : 420, y: 224 }}
            transition={{ type: 'spring', stiffness: 130, damping: 16 }}
          >
            <NinaCharacter facing="left" />
            {!interacted && <TouchRing cx={55} cy={90} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={380} y={160} text="Elle est super ta tour !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 6: Kind words feel like a soft feather */}
      {sceneKey === 'gentle_feather' && (
        <g>
          <g transform="translate(530, 178)">
            <FoamCubeTower />
          </g>
          <g transform="translate(210, 224)">
            <LouCharacter mood={interacted ? 'relieved' : 'hurt'} />
          </g>
          <g transform="translate(370, 224)">
            <NinaCharacter facing="left" />
          </g>

          <g transform="translate(320, 175)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={
                interacted
                  ? { y: [0, 35, 25], x: [0, -18, 0], rotate: [-8, 8, 0] }
                  : { y: [0, -6, 0] }
              }
              transition={{ duration: 1.4, repeat: interacted ? 0 : Infinity }}
            >
              <SoftFeather scale={1.3} />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={295} y={118} text="Comme une petite plume douce !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 7: Nina sits beside Lou and holds out the purple cube */}
      {sceneKey === 'nina_purple_cube' && (
        <g>
          <g transform="translate(535, 178)">
            <FoamCubeTower />
          </g>
          <g transform="translate(205, 224)">
            <LouCharacter mood="relieved" />
          </g>

          <g transform="translate(345, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [1, 1.04, 1] } : { scale: 1 }}
              transition={{ duration: 0.45 }}
            >
              <NinaCharacter facing="right" holdingPurpleCube />
              {!interacted && <TouchRing cx={120} cy={92} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={400} y={160} text="On le met tout en haut ?" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 8: Lou smiles and places the purple cube at the top of the tower! */}
      {sceneKey === 'tower_complete' && (
        <g>
          <g transform="translate(185, 224)">
            <LouCharacter mood="happy" />
          </g>
          <g transform="translate(300, 224)">
            <NinaCharacter facing="left" />
          </g>

          {/* Complete tower with interactive purple cube snap */}
          <g transform="translate(495, 178)">
            <FoamCubeTower includeTopPurple={interacted} highlightTop={interacted} />
          </g>

          {!interacted && (
            <g transform="translate(615, 365)">
              <motion.g
                onClick={onTrigger}
                className="cursor-pointer"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
              >
                <PurpleFoamCube />
                <TouchRing cx={0} cy={0} />
              </motion.g>
            </g>
          )}

          {interacted && (
            <g>
              <SpeechBubble x={385} y={145} text="Bravo ! Elle tient bien droit !" tone="gentle" />
              <g transform="translate(278, 195)">
                <motion.path
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1.1, opacity: 1 }}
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
