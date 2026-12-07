import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TickleSceneKey } from '../../types';
import { SpeechBubble } from './StoryAssets';
import {
  NoeCharacter,
  PlaygroundBackdrop,
  RedBall,
  RedStopSign,
  ZoeCharacter,
} from './PlaygroundAssets';

interface TickleInteractiveScenesProps {
  sceneKey: TickleSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function TickleInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: TickleInteractiveScenesProps) {
  return (
    <g>
      <PlaygroundBackdrop showRedBall={sceneKey === 'zoe_breathes_ball' || sceneKey === 'playground_intro'} />

      {/* PAGE 1: Playground intro */}
      {sceneKey === 'playground_intro' && (
        <g>
          <g transform="translate(220, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <NoeCharacter mood="playful" />
              {!interacted && <TouchRing cx={55} cy={90} />}
            </motion.g>
          </g>

          <g transform="translate(450, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <ZoeCharacter mood="laughing" facing="left" />
            </motion.g>
          </g>

          {interacted && <SpeechBubble x={390} y={165} text="Hi hi hi ! On joue !" tone="warm" />}
        </g>
      )}

      {/* PAGE 2: Guili, guili, guili! Zoé laughs */}
      {sceneKey === 'tickle_laugh' && (
        <g>
          <motion.g
            animate={{ x: interacted ? 295 : 275, y: 222 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14 }}
          >
            <NoeCharacter mood="tickling" />
          </motion.g>

          <g transform="translate(415, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { rotate: [-3, 3, -3, 0] } : { rotate: 0 }}
              transition={{ duration: 0.45 }}
            >
              <ZoeCharacter mood="laughing" facing="left" />
              {!interacted && <TouchRing cx={55} cy={108} />}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 210 }}
                animate={{ opacity: 1, y: 165 }}
              >
                <SpeechBubble x={400} y={0} text="Guili, guili, guili !" tone="warm" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {/* PAGE 3: Noé keeps tickling more and more */}
      {sceneKey === 'tickle_more' && (
        <g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? [305, 318, 305] : 295, y: 222 }}
            transition={{ duration: 0.4, repeat: interacted ? 2 : 0 }}
          >
            <NoeCharacter mood="tickling" />
            {!interacted && <TouchRing cx={65} cy={90} />}
          </motion.g>

          <g transform="translate(425, 222)">
            <ZoeCharacter mood={interacted ? 'tired' : 'laughing'} facing="left" />
          </g>

          {interacted && <SpeechBubble x={360} y={165} text="Guili, guili, guili !" tone="warm" />}
        </g>
      )}

      {/* PAGE 4: Zoé puts her hands out and says Stop Noé ! Arrête ! */}
      {sceneKey === 'zoe_asks_stop' && (
        <g>
          <g transform="translate(225, 222)">
            <NoeCharacter mood="tickling" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 410 : 445, y: 222 }}
            transition={{ type: 'spring', stiffness: 200, damping: 16 }}
          >
            <ZoeCharacter mood={interacted ? 'hands_out' : 'tired'} facing="left" />
            {!interacted && <TouchRing cx={45} cy={92} />}
          </motion.g>

          {interacted && <SpeechBubble x={465} y={165} text="Stop Noé ! Arrête !" tone="loud" />}
        </g>
      )}

      {/* PAGE 5: Noé doesn't listen and keeps tickling */}
      {sceneKey === 'noe_ignores' && (
        <g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 330 : 255, y: 222 }}
            transition={{ type: 'spring', stiffness: 240, damping: 16 }}
          >
            <NoeCharacter mood="tickling" />
            {!interacted && <TouchRing cx={65} cy={92} />}
          </motion.g>

          <motion.g
            animate={{ x: interacted ? 485 : 455, y: 222 }}
            transition={{ type: 'spring', stiffness: 180, damping: 15 }}
          >
            <ZoeCharacter mood="hands_out" facing="left" />
          </motion.g>

          {interacted && <SpeechBubble x={355} y={165} text="Guili, guili !" tone="warm" />}
        </g>
      )}

      {/* PAGE 6: Zoé stomps and holds out her hand like a red STOP sign */}
      {sceneKey === 'zoe_red_stop' && (
        <g>
          <g transform="translate(195, 222)">
            <NoeCharacter mood={interacted ? 'stopped' : 'playful'} />
          </g>

          <g transform="translate(465, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <ZoeCharacter mood="angry_stop" facing="left" />
              {!interacted && <TouchRing cx={-12} cy={92} />}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <g transform="translate(388, 290)">
                <motion.g
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                >
                  <RedStopSign scale={0.95} />
                </motion.g>
              </g>
            )}
          </AnimatePresence>

          {interacted && <SpeechBubble x={490} y={162} text="NON ! C’est STOP !" tone="loud" />}
        </g>
      )}

      {/* PAGE 7: Noé stops immediately and sees Zoé is angry and tired */}
      {sceneKey === 'noe_stops_looks' && (
        <g>
          <g transform="translate(225, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              whileTap={{ scale: 0.97 }}
            >
              <NoeCharacter mood={interacted ? 'sorry' : 'stopped'} />
              {!interacted && <TouchRing cx={55} cy={70} />}
            </motion.g>
          </g>

          <g transform="translate(460, 222)">
            <ZoeCharacter mood="tired" facing="left" />
          </g>

          {interacted && <SpeechBubble x={295} y={165} text="Oh... le jeu est fini." tone="warm" />}
        </g>
      )}

      {/* PAGE 8: Noé apologizes and steps back */}
      {sceneKey === 'noe_apologizes' && (
        <g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 165 : 245, y: 222 }}
            transition={{ type: 'spring', stiffness: 150, damping: 16 }}
          >
            <NoeCharacter mood="sorry" />
            {!interacted && <TouchRing cx={55} cy={95} />}
          </motion.g>

          <g transform="translate(465, 222)">
            <ZoeCharacter mood={interacted ? 'breathing' : 'tired'} facing="left" />
          </g>

          {interacted && <SpeechBubble x={275} y={165} text="Pardon Zoé !" tone="gentle" />}
        </g>
      )}

      {/* PAGE 9: Zoé takes a big breath, smiles, and asks to play ball */}
      {sceneKey === 'zoe_breathes_ball' && (
        <g>
          <g transform="translate(185, 222)">
            <NoeCharacter mood="happy" />
          </g>

          <g transform="translate(445, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [1, 1.04, 1] } : { scale: 1 }}
              transition={{ duration: 0.7 }}
            >
              <ZoeCharacter mood={interacted ? 'happy' : 'breathing'} facing="left" />
              {!interacted && <TouchRing cx={55} cy={65} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={470} y={162} text="On joue au ballon ?" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 10: Running together toward the red ball */}
      {sceneKey === 'ball_together' && (
        <g>
          <motion.g
            animate={{ x: interacted ? 245 : 145, y: 220 }}
            transition={{ type: 'spring', stiffness: 130, damping: 15 }}
          >
            <NoeCharacter mood="happy" />
          </motion.g>

          <motion.g
            animate={{ x: interacted ? 375 : 285, y: 220 }}
            transition={{ type: 'spring', stiffness: 130, damping: 15 }}
          >
            <ZoeCharacter mood="happy" facing="right" />
          </motion.g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={
              interacted
                ? { x: [590, 625, 590], y: [365, 315, 365] }
                : { x: 590, y: 365 }
            }
            transition={{ duration: 0.9, repeat: interacted ? 1 : 0 }}
            whileTap={{ scale: 0.95 }}
          >
            <RedBall spinning={interacted} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={380} y={155} text="Chouette ! On s’écoute !" tone="gentle" />
          )}
        </g>
      )}
    </g>
  );
}
