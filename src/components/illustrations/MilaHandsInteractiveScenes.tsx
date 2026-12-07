import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MilaHandsSceneKey } from '../../types';
import { SpeechBubble } from './StoryAssets';
import { TeacherCharacter } from './SamiAssets';
import {
  DinoCornerBackdrop,
  GreenTriceratops,
  JulesCharacter,
  MilaHandsCharacter,
} from './MilaHandsAssets';

interface MilaHandsInteractiveScenesProps {
  sceneKey: MilaHandsSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function MilaHandsInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: MilaHandsInteractiveScenesProps) {
  return (
    <g>
      <DinoCornerBackdrop />

      {/* PAGE 1: Both Jules and Mila want the green triceratops */}
      {sceneKey === 'dino_corner_intro' && (
        <g>
          <g transform="translate(185, 224)">
            <JulesCharacter mood="grabbing" facing="right" />
          </g>
          <g transform="translate(505, 224)">
            <MilaHandsCharacter mood="happy" facing="left" />
          </g>

          <g transform="translate(400, 368)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <GreenTriceratops scale={1.05} />
              {!interacted && <TouchRing cx={0} cy={-10} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={400} y={165} text="Oh, le grand tricératops !" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 2: Jules is in a rush and taps Mila's hand - Paf! */}
      {sceneKey === 'jules_taps_paf' && (
        <g>
          <g transform="translate(480, 224)">
            <MilaHandsCharacter mood={interacted ? 'hurt_hand' : 'happy'} facing="left" redHand={interacted} />
          </g>

          <g transform="translate(405, 365)">
            <GreenTriceratops />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 305 : 225, y: 224 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          >
            <JulesCharacter mood="grabbing" facing="right" />
            {!interacted && <TouchRing cx={90} cy={100} />}
          </motion.g>

          <AnimatePresence>
            {interacted && (
              <g transform="translate(415, 315)">
                <motion.g
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{ scale: [0.6, 1.15, 1], opacity: 1 }}
                  transition={{ duration: 0.35 }}
                >
                  <polygon
                    points="0,-32 10,-10 34,-10 14,6 22,28 0,14 -22,28 -14,6 -34,-10 -10,-10"
                    fill="#FFF5F5"
                    stroke="#D93829"
                    strokeWidth="3"
                  />
                  <text
                    x="0"
                    y="6"
                    textAnchor="middle"
                    fill="#D93829"
                    fontSize="18"
                    fontWeight="800"
                    fontFamily="Bricolage Grotesque, sans-serif"
                  >
                    Paf !
                  </text>
                </motion.g>
              </g>
            )}
          </AnimatePresence>
        </g>
      )}

      {/* PAGE 3: Mila pulls back her red hand: "Aïe ! Tu m'as fait mal !" */}
      {sceneKey === 'mila_red_hand' && (
        <g>
          <g transform="translate(215, 224)">
            <JulesCharacter mood="uneasy" facing="right" />
          </g>
          <g transform="translate(340, 372)">
            <GreenTriceratops scale={0.92} />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 505 : 465, y: 224 }}
            transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          >
            <MilaHandsCharacter mood="hurt_hand" facing="left" redHand />
            {!interacted && <TouchRing cx={5} cy={108} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={495} y={162} text="Aïe ! Tu m’as fait mal !" tone="loud" />
          )}
        </g>
      )}

      {/* PAGE 4: Jules uneasy, Mila rubs her hand */}
      {sceneKey === 'jules_uneasy_mila_sad' && (
        <g>
          <g transform="translate(210, 224)">
            <JulesCharacter mood="uneasy" facing="right" />
          </g>
          <g transform="translate(265, 372)">
            <GreenTriceratops scale={0.9} />
          </g>

          <g transform="translate(480, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              whileTap={{ scale: 0.97 }}
            >
              <MilaHandsCharacter mood="rubbing_hand" facing="left" redHand={!interacted} />
              {!interacted && <TouchRing cx={45} cy={120} />}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 250, x: 515 }}
                animate={{ opacity: [0, 1, 0], y: 170, x: 515 }}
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

      {/* PAGE 5: Teacher places a gentle hand on Jules's shoulder */}
      {sceneKey === 'teacher_gentle_hand' && (
        <g>
          <g transform="translate(515, 224)">
            <MilaHandsCharacter mood="rubbing_hand" facing="left" />
          </g>
          <g transform="translate(330, 224)">
            <JulesCharacter mood="thinking" facing="right" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 215 : 130, y: 172 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          >
            <TeacherCharacter facing="right" />
            {!interacted && <TouchRing cx={85} cy={110} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={355} y={118} text="Comment demander le jouet ?" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 6: Jules lowers arm and asks politely */}
      {sceneKey === 'jules_asks_politely' && (
        <g>
          <g transform="translate(500, 224)">
            <MilaHandsCharacter mood="rubbing_hand" facing="left" />
          </g>

          <g transform="translate(230, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              whileTap={{ scale: 0.97 }}
            >
              <JulesCharacter mood={interacted ? 'patient' : 'thinking'} facing="right" />
              {!interacted && <TouchRing cx={55} cy={80} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={345} y={162} text="Pardon, je peux jouer après toi ?" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 7: Mila rubs her hand once more, then smiles */}
      {sceneKey === 'mila_smiles_turn' && (
        <g>
          <g transform="translate(215, 224)">
            <JulesCharacter mood="patient" facing="right" />
          </g>

          <g transform="translate(480, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <MilaHandsCharacter mood={interacted ? 'smiling' : 'rubbing_hand'} facing="left" />
              {!interacted && <TouchRing cx={55} cy={75} />}
            </motion.g>
          </g>

          <g transform="translate(415, 372)">
            <GreenTriceratops scale={0.92} />
          </g>

          {interacted && (
            <SpeechBubble x={495} y={162} text="D’accord ! Un petit tour !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 8: Gentle hands playing together */}
      {sceneKey === 'gentle_hands_finale' && (
        <g>
          <g transform="translate(205, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <JulesCharacter mood="happy" facing="right" />
            </motion.g>
          </g>

          <g transform="translate(485, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <MilaHandsCharacter mood="happy" facing="left" />
            </motion.g>
          </g>

          <g transform="translate(400, 368)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -12, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
            >
              <GreenTriceratops scale={1.05} />
              {!interacted && <TouchRing cx={0} cy={-10} />}
            </motion.g>
          </g>

          {interacted && (
            <g>
              <SpeechBubble x={400} y={150} text="Des mains toutes douces !" tone="gentle" />
              <g transform="translate(382, 198)">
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
