import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TalkingStickSceneKey } from '../../types';
import { SpeechBubble } from './StoryAssets';
import { TeacherCharacter } from './SamiAssets';
import {
  AnaisCharacter,
  CircleRugBackdrop,
  LucasCharacter,
  MoleTalkingStick,
  PaulCharacter,
} from './TalkingStickAssets';

interface TalkingStickInteractiveScenesProps {
  sceneKey: TalkingStickSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function TalkingStickInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: TalkingStickInteractiveScenesProps) {
  return (
    <g>
      <CircleRugBackdrop />

      {/* PAGE 1: Children sitting in a circle on the rug, each holding a golden star */}
      {sceneKey === 'circle_stars_rug' && (
        <g>
          <g transform="translate(155, 255)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <PaulCharacter mood="happy" facing="right" holdingStar />
            </motion.g>
          </g>

          <g transform="translate(345, 270)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <LucasCharacter mood="happy" facing="right" holdingStar />
              {!interacted && <TouchRing cx={95} cy={112} />}
            </motion.g>
          </g>

          <g transform="translate(535, 255)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
            >
              <AnaisCharacter mood="happy" facing="left" holdingStar />
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={400} y={190} text="Chacun a sa petite étoile !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 2: Everyone talks at the same time */}
      {sceneKey === 'everyone_talks_once' && (
        <g>
          <g transform="translate(345, 275)">
            <LucasCharacter mood="sad_lost" facing="right" holdingStar />
          </g>

          <g transform="translate(150, 252)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { x: [0, -4, 4, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <PaulCharacter mood="shouting" facing="right" holdingStar />
              {!interacted && <TouchRing cx={55} cy={65} />}
            </motion.g>
          </g>

          <g transform="translate(540, 252)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { x: [0, 4, -4, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <AnaisCharacter mood="shouting" facing="left" holdingStar />
            </motion.g>
          </g>

          {interacted && (
            <g>
              <SpeechBubble x={205} y={185} text="Moi j’ai vu un chien !" tone="loud" />
              <SpeechBubble x={585} y={185} text="Moi une glace !" tone="loud" />
            </g>
          )}
        </g>
      )}

      {/* PAGE 3: Lucas lowers his head, his small voice lost in the noise */}
      {sceneKey === 'lucas_lowers_head' && (
        <g>
          <g transform="translate(150, 255)">
            <PaulCharacter mood="shouting" facing="right" holdingStar />
          </g>
          <g transform="translate(540, 255)">
            <AnaisCharacter mood="shouting" facing="left" holdingStar />
          </g>

          <g transform="translate(345, 272)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              whileTap={{ scale: 0.97 }}
            >
              <LucasCharacter mood={interacted ? 'listening' : 'sad_lost'} facing="right" holdingStar />
              {!interacted && <TouchRing cx={55} cy={65} />}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 245, x: 382 }}
                animate={{ opacity: [0, 1, 0], y: 180, x: 382 }}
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

      {/* PAGE 4: Teacher brings out the wooden talking stick with a little mole */}
      {sceneKey === 'mole_talking_stick' && (
        <g>
          <g transform="translate(150, 265)">
            <PaulCharacter mood="listening" facing="right" holdingStar />
          </g>
          <g transform="translate(540, 265)">
            <AnaisCharacter mood="listening" facing="left" holdingStar />
          </g>

          <g transform="translate(335, 168)">
            <TeacherCharacter facing="right" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            initial={{ x: 465, y: 270 }}
            animate={interacted ? { x: 465, y: [270, 242, 260], scale: 1.18 } : { x: 465, y: 270, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <MoleTalkingStick scale={1.1} />
            {!interacted && <TouchRing cx={0} cy={-12} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={400} y={115} text="Voici le bâton de parole !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 5: Teacher explains the listening rule */}
      {sceneKey === 'talking_stick_rule' && (
        <g>
          <g transform="translate(150, 265)">
            <PaulCharacter mood="listening" facing="right" holdingStar />
          </g>
          <g transform="translate(540, 265)">
            <AnaisCharacter mood="listening" facing="left" holdingStar />
          </g>

          <g transform="translate(335, 168)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              whileTap={{ scale: 0.97 }}
            >
              <TeacherCharacter facing="right" />
              {!interacted && <TouchRing cx={65} cy={80} />}
            </motion.g>
          </g>

          <g transform="translate(455, 255) rotate(10)">
            <MoleTalkingStick scale={1.05} />
          </g>

          {interacted && (
            <SpeechBubble x={400} y={115} text="On écoute sans couper la parole !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 6: Lucas holds the talking stick and talks about riding his bike with dad */}
      {sceneKey === 'lucas_bike_dad' && (
        <g>
          <g transform="translate(150, 260)">
            <PaulCharacter mood="listening" facing="right" holdingStar />
          </g>
          <g transform="translate(540, 260)">
            <AnaisCharacter mood="listening" facing="left" holdingStar />
          </g>

          <g transform="translate(345, 270)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <LucasCharacter mood={interacted ? 'talking' : 'happy'} facing="right" holdingStick />
              {!interacted && <TouchRing cx={102} cy={78} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={400} y={185} text="J’ai fait du vélo avec papa !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 7: Lucas passes the stick to Anaïs */}
      {sceneKey === 'anais_strawberry_ice' && (
        <g>
          <g transform="translate(150, 260)">
            <PaulCharacter mood="listening" facing="right" holdingStar />
          </g>
          <g transform="translate(345, 270)">
            <LucasCharacter mood="listening" facing="right" holdingStar={!interacted} holdingStick={!interacted} />
          </g>

          <g transform="translate(535, 255)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <AnaisCharacter mood={interacted ? 'talking' : 'listening'} facing="left" holdingStick={interacted} />
              {!interacted && <TouchRing cx={45} cy={80} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={535} y={182} text="Une glace à la fraise !" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 8: Paul and everyone take turns — nobody is forgotten */}
      {sceneKey === 'everyone_has_turn' && (
        <g>
          <g transform="translate(155, 255)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PaulCharacter mood="happy" facing="right" holdingStick />
              {!interacted && <TouchRing cx={102} cy={78} />}
            </motion.g>
          </g>

          <g transform="translate(345, 270)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <LucasCharacter mood="happy" facing="right" holdingStar />
            </motion.g>
          </g>

          <g transform="translate(535, 255)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              <AnaisCharacter mood="happy" facing="left" holdingStar />
            </motion.g>
          </g>

          {interacted && (
            <g>
              <SpeechBubble x={400} y={182} text="Chacun a sa place dans le cercle !" tone="gentle" />
              <g transform="translate(382, 230)">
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
