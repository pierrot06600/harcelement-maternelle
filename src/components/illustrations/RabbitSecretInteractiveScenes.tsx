import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RabbitSecretSceneKey } from '../../types';
import { SpeechBubble } from './StoryAssets';
import {
  BigDog,
  ClassGardenBackdrop,
  GardenTeacher,
  PetitLapin,
  PuzzlePiece,
  WoodenPuzzleFrame,
} from './RabbitSecretAssets';

interface RabbitSecretInteractiveScenesProps {
  sceneKey: RabbitSecretSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function RabbitSecretInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: RabbitSecretInteractiveScenesProps) {
  return (
    <g>
      <ClassGardenBackdrop
        showBench={
          sceneKey === 'rabbit_trots_bench' ||
          sceneKey === 'rabbit_asks_help' ||
          sceneKey === 'teacher_kneels_smiles' ||
          sceneKey === 'rabbit_breathes_safe'
        }
      />

      {/* PAGE 1: Petit Lapin plays with puzzle; big dog messes up the pieces */}
      {sceneKey === 'rabbit_puzzle_dog' && (
        <g>
          <g transform="translate(210, 290)">
            <PetitLapin mood={interacted ? 'scared' : 'happy'} facing="right" earsUp={!interacted} />
          </g>

          <g transform="translate(365, 392)">
            <WoodenPuzzleFrame assembled={!interacted} />
          </g>

          {/* Scattered puzzle pieces appear when interacted */}
          {interacted && (
            <g>
              <g transform="translate(295, 446) rotate(-18)">
                <PuzzlePiece color="#D93829" scale={0.7} />
              </g>
              <g transform="translate(455, 438) rotate(22)">
                <PuzzlePiece color="#F5B82E" scale={0.7} />
              </g>
              <g transform="translate(385, 456) rotate(12)">
                <PuzzlePiece color="#3B82C4" scale={0.7} />
              </g>
              <g transform="translate(495, 398) rotate(-12)">
                <PuzzlePiece color="#2F855A" scale={0.7} />
              </g>
            </g>
          )}

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 415 : 515, y: 245 }}
            transition={{ type: 'spring', stiffness: 180, damping: 15 }}
          >
            <BigDog mood="mean" facing="left" />
            {!interacted && <TouchRing cx={65} cy={70} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={445} y={185} text="Tu n’y arriveras jamais !" tone="loud" />
          )}
        </g>
      )}

      {/* PAGE 2: Scattered pieces, trembling little voice */}
      {sceneKey === 'rabbit_trembling_voice' && (
        <g>
          <g transform="translate(365, 395)">
            <WoodenPuzzleFrame assembled={false} />
          </g>
          <g transform="translate(290, 446) rotate(-14)">
            <PuzzlePiece color="#D93829" scale={0.7} />
          </g>
          <g transform="translate(445, 444) rotate(16)">
            <PuzzlePiece color="#F5B82E" scale={0.7} />
          </g>
          <g transform="translate(495, 405) rotate(-10)">
            <PuzzlePiece color="#3B82C4" scale={0.7} />
          </g>

          <g transform="translate(195, 290)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -6, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <PetitLapin mood="worried" facing="right" earsUp={false} />
              {!interacted && <TouchRing cx={55} cy={65} />}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 265, x: 235 }}
                animate={{ opacity: [0, 1, 0], y: 200, x: 235 }}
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

      {/* PAGE 3: Petit Lapin remembers what the teacher says: ask an adult */}
      {sceneKey === 'rabbit_remembers_teacher' && (
        <g>
          <g transform="translate(360, 405)">
            <WoodenPuzzleFrame assembled={false} />
          </g>

          <g transform="translate(175, 290)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              whileTap={{ scale: 0.97 }}
            >
              <PetitLapin mood={interacted ? 'brave' : 'scared'} facing="right" earsUp={interacted} />
              {!interacted && <TouchRing cx={55} cy={65} />}
            </motion.g>
          </g>

          {/* Thought cloud showing the teacher */}
          <AnimatePresence>
            {interacted && (
              <motion.g
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <circle cx="295" cy="280" r="10" fill="#FFFDF9" stroke="#BE185D" strokeWidth="2.5" />
                <circle cx="325" cy="252" r="14" fill="#FFFDF9" stroke="#BE185D" strokeWidth="2.5" />
                <ellipse cx="430" cy="185" rx="95" ry="62" fill="#FFFDF9" stroke="#BE185D" strokeWidth="3" />
                <g transform="translate(396, 134) scale(0.55)">
                  <GardenTeacher pose="standing" facing="left" />
                </g>
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {/* PAGE 4: Petit Lapin perks up his ears and trots to the teacher on the bench */}
      {sceneKey === 'rabbit_trots_bench' && (
        <g>
          <g transform="translate(505, 160)">
            <GardenTeacher pose="bench" facing="left" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 375 : 155, y: 290 }}
            transition={{ type: 'spring', stiffness: 115, damping: 15 }}
            whileTap={{ scale: 0.97 }}
          >
            <PetitLapin mood="brave" facing="right" earsUp />
            {!interacted && <TouchRing cx={55} cy={65} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={430} y={220} text="J’arrive, Maîtresse !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 5: Petit Lapin asks the teacher for help */}
      {sceneKey === 'rabbit_asks_help' && (
        <g>
          <g transform="translate(505, 160)">
            <GardenTeacher pose="bench" facing="left" />
          </g>

          <g transform="translate(375, 290)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <PetitLapin mood="brave" facing="right" earsUp />
              {!interacted && <TouchRing cx={55} cy={65} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={380} y={205} text="Maîtresse… j’ai besoin d’aide." tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 6: Teacher kneels down to his height and smiles gently */}
      {sceneKey === 'teacher_kneels_smiles' && (
        <g>
          <g transform="translate(275, 290)">
            <PetitLapin mood={interacted ? 'safe' : 'brave'} facing="right" earsUp />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: 400, y: interacted ? 235 : 175 }}
            transition={{ type: 'spring', stiffness: 130, damping: 16 }}
          >
            <GardenTeacher pose={interacted ? 'kneeling' : 'standing'} facing="left" />
            {!interacted && <TouchRing cx={60} cy={80} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={410} y={165} text="C’est très courageux !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 7: Teacher talks to the big dog and helps put the puzzle pieces together */}
      {sceneKey === 'teacher_helps_puzzle' && (
        <g>
          <g transform="translate(545, 240)">
            <BigDog mood={interacted ? 'listening' : 'mean'} facing="left" />
          </g>
          <g transform="translate(425, 200)">
            <GardenTeacher pose="standing" facing="right" />
          </g>
          <g transform="translate(145, 290)">
            <PetitLapin mood="happy" facing="right" earsUp />
          </g>

          <g transform="translate(310, 395)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [1, 1.07, 1] } : { scale: 1 }}
              transition={{ duration: 0.45 }}
            >
              <WoodenPuzzleFrame assembled={interacted} />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </motion.g>
          </g>

          {!interacted && (
            <g>
              <g transform="translate(225, 448)">
                <PuzzlePiece color="#D93829" scale={0.7} />
              </g>
              <g transform="translate(395, 448)">
                <PuzzlePiece color="#F5B82E" scale={0.7} />
              </g>
            </g>
          )}

          {interacted && (
            <SpeechBubble x={345} y={150} text="On remet les pièces ensemble !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 8: Petit Lapin breathes calmly and feels safe */}
      {sceneKey === 'rabbit_breathes_safe' && (
        <g>
          <g transform="translate(495, 160)">
            <GardenTeacher pose="bench" facing="left" />
          </g>

          <g transform="translate(340, 395)">
            <WoodenPuzzleFrame assembled />
          </g>

          <g transform="translate(175, 290)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <PetitLapin mood="safe" facing="right" earsUp />
              {!interacted && <TouchRing cx={55} cy={65} />}
            </motion.g>
          </g>

          {interacted && (
            <g>
              <SpeechBubble x={295} y={185} text="Je suis en sécurité !" tone="gentle" />
              <g transform="translate(277, 235)">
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
