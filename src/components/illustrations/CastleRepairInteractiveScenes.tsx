import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CastleRepairSceneKey } from '../../types';
import { SpeechBubble } from './StoryAssets';
import {
  ChloeCharacter,
  ConstructionCornerBackdrop,
  GastonCharacter,
  WoodenBrick,
  WoodenCastle,
} from './CastleRepairAssets';

interface CastleRepairInteractiveScenesProps {
  sceneKey: CastleRepairSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function CastleRepairInteractiveScenes({
  sceneKey,
  interacted,
  tapCount,
  onTrigger,
  TouchRing,
}: CastleRepairInteractiveScenesProps) {
  return (
    <g>
      <ConstructionCornerBackdrop showCushion={sceneKey === 'both_angry_apart'} />

      {/* PAGE 1: Gaston places the red brick... Crac! The wooden castle collapses */}
      {sceneKey === 'castle_blocks_crash' && (
        <g>
          <g transform="translate(175, 226)">
            <GastonCharacter mood={interacted ? 'angry' : 'happy'} facing="right" />
          </g>
          <g transform="translate(515, 226)">
            <ChloeCharacter mood={interacted ? 'sad' : 'happy'} facing="left" />
          </g>

          <g transform="translate(400, 290)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, 6, 0] } : { y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <WoodenCastle variant={interacted ? 'fallen' : 'built'} />
              {!interacted && (
                <g transform="translate(0, 12)">
                  <WoodenBrick color="red" scale={1.1} />
                  <TouchRing cx={0} cy={0} />
                </g>
              )}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <g transform="translate(400, 245)">
                  <polygon
                    points="0,-42 13,-14 44,-14 19,5 28,35 0,17 -28,35 -19,5 -44,-14 -13,-14"
                    fill="#FEF2F2"
                    stroke="#DC2626"
                    strokeWidth="3"
                  />
                  <text
                    x="0"
                    y="6"
                    textAnchor="middle"
                    fill="#B91C1C"
                    fontSize="21"
                    fontWeight="800"
                    fontFamily="Bricolage Grotesque, sans-serif"
                  >
                    Crac !
                  </text>
                </g>
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {/* PAGE 2: Gaston blames Chloé loudly */}
      {sceneKey === 'gaston_blames_chloe' && (
        <g>
          <g transform="translate(400, 290)">
            <WoodenCastle variant="fallen" />
          </g>

          <g transform="translate(525, 226)">
            <ChloeCharacter mood="sad" facing="left" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            initial={{ x: 165, y: 226 }}
            animate={interacted ? { x: [165, 190, 180], y: 226 } : { x: 165, y: 226 }}
            transition={{ duration: 0.45 }}
            whileTap={{ scale: 0.97 }}
          >
            <GastonCharacter mood="angry" facing="right" />
            {!interacted && <TouchRing cx={55} cy={75} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={255} y={162} text="C’est de ta faute, Chloé !" tone="loud" />
          )}
        </g>
      )}

      {/* PAGE 3: Chloé frowns and answers just as loudly */}
      {sceneKey === 'chloe_blames_gaston' && (
        <g>
          <g transform="translate(400, 290)">
            <WoodenCastle variant="fallen" />
          </g>

          <g transform="translate(175, 226)">
            <GastonCharacter mood="angry" facing="right" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            initial={{ x: 525, y: 226 }}
            animate={interacted ? { x: [525, 495, 505], y: 226 } : { x: 525, y: 226 }}
            transition={{ duration: 0.45 }}
            whileTap={{ scale: 0.97 }}
          >
            <ChloeCharacter mood="angry" facing="left" />
            {!interacted && <TouchRing cx={55} cy={75} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={535} y={162} text="Mais non, c’est toi !" tone="loud" />
          )}
        </g>
      )}

      {/* PAGE 4: Both angry in opposite corners */}
      {sceneKey === 'both_angry_apart' && (
        <g>
          <g transform="translate(400, 292)">
            <WoodenCastle variant="fallen" />
          </g>

          <g transform="translate(125, 222)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -6, 0] } : { y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <GastonCharacter mood={interacted ? 'calm' : 'sulking'} facing="left" />
              {!interacted && <TouchRing cx={55} cy={80} />}
            </motion.g>
          </g>

          <g transform="translate(540, 232)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -6, 0] } : { y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <ChloeCharacter mood={interacted ? 'kind' : 'sad'} facing="right" sitting />
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, y: 210, x: 375 }}
                animate={{ opacity: [0, 1, 1, 0], y: 155, x: 375 }}
                transition={{ duration: 1.5 }}
              >
                <path
                  d="M 20 34 C 20 34, 4 23, 4 13 C 4 7, 9 3, 14 3 C 17 3, 19.5 5, 20 7 C 20.5 5, 23 3, 26 3 C 31 3, 36 7, 36 13 C 36 23, 20 34, 20 34 Z"
                  fill="#F472B6"
                />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {/* PAGE 5: Gaston breathes gently and remembers they can repair together */}
      {sceneKey === 'gaston_breathes_calm' && (
        <g>
          <g transform="translate(400, 292)">
            <WoodenCastle variant="fallen" />
          </g>

          <g transform="translate(545, 228)">
            <ChloeCharacter mood="sad" facing="left" />
          </g>

          <g transform="translate(220, 224)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [1, 1.05, 1] } : { scale: 1 }}
              transition={{ duration: 1.1, repeat: interacted ? 1 : 0 }}
            >
              <GastonCharacter mood={interacted ? 'calm' : 'sulking'} facing="right" />
              {!interacted && <TouchRing cx={55} cy={70} />}
            </motion.g>
          </g>

          {interacted && (
            <g>
              <motion.circle
                cx="340"
                cy="245"
                r="24"
                fill="#E0F2FE"
                stroke="#38BDF8"
                strokeWidth="3"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [0.8, 1.15, 0.9], opacity: 1 }}
                transition={{ duration: 1.4 }}
              />
              <SpeechBubble x={295} y={162} text="On peut réparer ensemble !" tone="warm" />
            </g>
          )}
        </g>
      )}

      {/* PAGE 6: Gaston approaches Chloé holding out a yellow brick */}
      {sceneKey === 'gaston_yellow_brick' && (
        <g>
          <g transform="translate(400, 294)">
            <WoodenCastle variant="fallen" />
          </g>

          <g transform="translate(510, 226)">
            <ChloeCharacter mood={interacted ? 'happy' : 'sad'} facing="left" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            initial={{ x: 205, y: 226 }}
            animate={{ x: interacted ? 340 : 205, y: 226 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
            whileTap={{ scale: 0.97 }}
          >
            <GastonCharacter mood="kind" facing="right" holdingBrick="yellow" />
            {!interacted && <TouchRing cx={112} cy={104} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={360} y={162} text="Pardon Chloé, on répare ?" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 7: Chloé smiles gently, takes the yellow brick, and apologizes too */}
      {sceneKey === 'chloe_accepts_apology' && (
        <g>
          <g transform="translate(400, 294)">
            <WoodenCastle variant="fallen" />
          </g>

          <g transform="translate(260, 226)">
            <GastonCharacter mood="kind" facing="right" holdingBrick={interacted ? null : 'yellow'} />
          </g>

          <g transform="translate(475, 226)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
              whileTap={{ scale: 0.97 }}
            >
              <ChloeCharacter
                mood={interacted ? 'happy' : 'kind'}
                facing="left"
                holdingBrick={interacted ? 'yellow' : null}
              />
              {!interacted && <TouchRing cx={55} cy={80} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={515} y={162} text="Pardon Gaston !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 8: Together they rebuild an even stronger castle! */}
      {sceneKey === 'strong_castle_together' && (
        <g>
          <g transform="translate(170, 224)">
            <motion.g
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ repeat: interacted ? 2 : 0, duration: 0.45 }}
            >
              <GastonCharacter mood="happy" facing="right" />
            </motion.g>
          </g>

          <g transform="translate(520, 224)">
            <motion.g
              animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ repeat: interacted ? 2 : 0, duration: 0.45, delay: 0.1 }}
            >
              <ChloeCharacter mood="happy" facing="left" />
            </motion.g>
          </g>

          <g transform="translate(400, 288)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { scale: [0.92, 1.06, 1] } : { scale: 1 }}
              transition={{ duration: 0.5 }}
              whileTap={{ scale: 0.96 }}
            >
              <WoodenCastle variant={interacted ? 'rebuilt_strong' : 'built'} />
              {!interacted && <TouchRing cx={0} cy={45} />}
            </motion.g>
          </g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                key={tapCount}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <SpeechBubble x={400} y={145} text="Encore plus solide ensemble !" tone="gentle" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}
    </g>
  );
}
