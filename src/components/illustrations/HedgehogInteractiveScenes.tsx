import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HedgehogSceneKey } from '../../types';
import { SpeechBubble } from './StoryAssets';
import {
  GoldenTreasureChest,
  GreenFrog,
  PaperCrown,
  PipouHedgehog,
  TreasureForestBackdrop,
} from './HedgehogAssets';

interface HedgehogInteractiveScenesProps {
  sceneKey: HedgehogSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function HedgehogInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: HedgehogInteractiveScenesProps) {
  return (
    <g>
      <TreasureForestBackdrop
        showDarkHole={sceneKey === 'treasure_path_intro'}
        showMud={sceneKey === 'mud_crown_oops'}
        showPuddle={sceneKey === 'puddle_rinse_clean'}
      />

      {/* PAGE 1: Pipou wants to find the chest but feels scared near the dark hole */}
      {sceneKey === 'treasure_path_intro' && (
        <g>
          <g transform="translate(650, 348) scale(0.85)">
            <GoldenTreasureChest isOpen={false} />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 255 : 210, y: 295 }}
            transition={{ type: 'spring', stiffness: 120, damping: 15 }}
            whileTap={{ scale: 0.96 }}
          >
            <PipouHedgehog mood="scared" facing="right" />
            {!interacted && <TouchRing cx={65} cy={72} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={315} y={215} text="Ouh… un grand trou sombre…" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 2: Ploc! Frog jumps out with a big smile; Pipou hops back in surprise */}
      {sceneKey === 'frog_ploc_surprise' && (
        <g>
          {/* Leafy bush in back */}
          <g transform="translate(555, 326)">
            <circle cx="0" cy="24" r="34" fill="#38A169" stroke="#1E5C3D" strokeWidth="2.5" />
            <circle cx="38" cy="26" r="28" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2.5" />
          </g>

          <motion.g
            animate={{ x: interacted ? 185 : 235, y: 298 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14 }}
          >
            <PipouHedgehog mood={interacted ? 'surprised' : 'scared'} facing="right" />
          </motion.g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={
              interacted
                ? { x: 435, y: [298, 232, 298] }
                : { x: 515, y: 310 }
            }
            transition={{ duration: 0.65, ease: 'easeOut' }}
            whileTap={{ scale: 0.95 }}
          >
            <GreenFrog mood={interacted ? 'jumping' : 'smiling'} facing="left" />
            {!interacted && <TouchRing cx={55} cy={70} />}
          </motion.g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <SpeechBubble x={445} y={195} text="Ploc ! Tu cherches le coffre ?" tone="gentle" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {/* PAGE 3: Breathing calmly, Pipou and the frog lift the chest lid together — Crac! */}
      {sceneKey === 'open_chest_crac' && (
        <g>
          <g transform="translate(215, 300)">
            <PipouHedgehog mood={interacted ? 'happy' : 'breathing'} facing="right" />
          </g>
          <g transform="translate(340, 302)">
            <GreenFrog mood="helping" facing="right" />
          </g>

          <g transform="translate(555, 360)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [1, 1.07, 1] } : { scale: 1 }}
              transition={{ duration: 0.45 }}
              whileTap={{ scale: 0.96 }}
            >
              <GoldenTreasureChest isOpen={interacted} />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={545} y={225} text="Crac ! Le coffre est ouvert !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 4: Inside are sparkling paper crowns! Pipou jumps with great joy */}
      {sceneKey === 'crowns_joy' && (
        <g>
          <g transform="translate(560, 360)">
            <GoldenTreasureChest isOpen />
          </g>
          <g transform="translate(370, 304)">
            <GreenFrog mood="smiling" facing="left" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={
              interacted
                ? { x: 205, y: [298, 242, 298, 255, 298] }
                : { x: 205, y: 298 }
            }
            transition={{ duration: 0.9 }}
            whileTap={{ scale: 0.96 }}
          >
            <PipouHedgehog mood="joyful" facing="right" />
            {!interacted && <TouchRing cx={65} cy={70} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={315} y={195} text="Youpi ! Des couronnes qui brillent !" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 5: Pipou puts the crown on his head and stands tall with gentle pride */}
      {sceneKey === 'crown_pride' && (
        <g>
          <g transform="translate(585, 364) scale(0.88)">
            <GoldenTreasureChest isOpen />
          </g>
          <g transform="translate(425, 306)">
            <GreenFrog mood="smiling" facing="left" />
          </g>

          <g transform="translate(220, 296)">
            <PipouHedgehog mood={interacted ? 'proud' : 'happy'} facing="right" wearingCrown={interacted} />
          </g>

          {!interacted && (
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              initial={{ x: 350, y: 230 }}
              animate={{ x: 350, y: [230, 218, 230] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <PaperCrown scale={0.95} />
              <TouchRing cx={0} cy={0} />
            </motion.g>
          )}

          {interacted && (
            <SpeechBubble x={310} y={200} text="J’ai réussi ! Je suis fier !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 6: The frog gives Pipou a big warm hug — calm and tenderness */}
      {sceneKey === 'frog_hug_calm' && (
        <g>
          <g transform="translate(615, 368) scale(0.85)">
            <GoldenTreasureChest isOpen />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 285 : 230, y: 298 }}
            transition={{ type: 'spring', stiffness: 120, damping: 15 }}
          >
            <PipouHedgehog mood="calm" facing="right" wearingCrown />
          </motion.g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 372 : 435, y: 300 }}
            transition={{ type: 'spring', stiffness: 120, damping: 15 }}
          >
            <GreenFrog mood={interacted ? 'hugging' : 'smiling'} facing="left" />
            {!interacted && <TouchRing cx={20} cy={65} />}
          </motion.g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 265, x: 368 }}
                animate={{ opacity: [0, 1, 1, 0], y: 195, x: 368 }}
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

      {/* PAGE 7: On the way back, Pipou stumbles and the crown falls in the mud */}
      {sceneKey === 'mud_crown_oops' && (
        <g>
          <g transform="translate(575, 304)">
            <GreenFrog mood="helping" facing="left" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={interacted ? { x: 255, y: 298, rotate: -6 } : { x: 235, y: 298, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          >
            <PipouHedgehog mood={interacted ? 'mud_sad' : 'happy'} facing="right" wearingCrown={!interacted} />
            {!interacted && <TouchRing cx={70} cy={65} />}
          </motion.g>

          {interacted && (
            <g>
              <g transform="translate(465, 412)">
                <motion.g initial={{ y: -110, x: -90 }} animate={{ y: 0, x: 0 }} transition={{ duration: 0.45 }}>
                  <PaperCrown muddy scale={0.85} />
                </motion.g>
              </g>
              <SpeechBubble x={345} y={205} text="Zut, elle est toute sale !" tone="loud" />
            </g>
          )}
        </g>
      )}

      {/* PAGE 8: The frog rinses the crown in the clear puddle */}
      {sceneKey === 'puddle_rinse_clean' && (
        <g>
          <g transform="translate(215, 298)">
            <PipouHedgehog mood={interacted ? 'happy' : 'mud_sad'} facing="right" />
          </g>

          <g transform="translate(550, 302)">
            <GreenFrog mood="helping" facing="left" />
          </g>

          <g transform="translate(465, 412)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -24, 0], rotate: [0, -8, 8, 0] } : { y: 0 }}
              transition={{ duration: 0.65 }}
              whileTap={{ scale: 0.94 }}
            >
              <PaperCrown muddy={!interacted} scale={0.95} />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={515} y={210} text="Regarde, elle brille encore !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 9: Pipou smiles again — every emotion has its place in the day */}
      {sceneKey === 'all_emotions_finale' && (
        <g>
          <g transform="translate(595, 360) scale(0.9)">
            <GoldenTreasureChest isOpen />
          </g>

          <g transform="translate(210, 296)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PipouHedgehog mood="happy" facing="right" wearingCrown />
              {!interacted && <TouchRing cx={65} cy={70} />}
            </motion.g>
          </g>

          <g transform="translate(395, 300)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <GreenFrog mood="smiling" facing="left" />
            </motion.g>
          </g>

          {interacted && (
            <g>
              <SpeechBubble x={360} y={195} text="Bravo Pipou ! Quelle belle journée !" tone="gentle" />
              <g transform="translate(342, 245)">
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
