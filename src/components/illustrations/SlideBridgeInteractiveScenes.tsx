import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlideBridgeSceneKey } from '../../types';
import { SpeechBubble } from './StoryAssets';
import {
  BallCrate,
  NoaCharacter,
  SlidePathBackdrop,
  SmallToyCar,
  TheoCharacter,
  YellowBlueBall,
} from './SlideBridgeAssets';

interface SlideBridgeInteractiveScenesProps {
  sceneKey: SlideBridgeSceneKey;
  interacted: boolean;
  tapCount: number;
  onTrigger: () => void;
  TouchRing: React.ComponentType<{ cx: number; cy: number }>;
}

export function SlideBridgeInteractiveScenes({
  sceneKey,
  interacted,
  onTrigger,
  TouchRing,
}: SlideBridgeInteractiveScenesProps) {
  return (
    <g>
      <SlidePathBackdrop />

      {/* PAGE 1: Théo carries a heavy crate of balls; it slips from his hands */}
      {sceneKey === 'theo_heavy_crate' && (
        <g>
          <g transform="translate(175, 224)">
            <TheoCharacter mood="straining" facing="right" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={
              interacted
                ? { x: 305, y: 368, rotate: 18 }
                : { x: 288, y: 332, rotate: 0 }
            }
            transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          >
            <BallCrate ballsCount={5} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={255} y={175} text="Ouh… c’est trop lourd !" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 2: Boum! All the balls roll into the grass; Théo sits and sighs */}
      {sceneKey === 'boum_balls_grass' && (
        <g>
          <g transform="translate(265, 365)">
            <BallCrate ballsCount={0} tilt={-14} />
          </g>

          <g transform="translate(135, 255)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              whileTap={{ scale: 0.97 }}
            >
              <TheoCharacter mood={interacted ? 'sighing' : 'straining'} facing="right" sitting />
              {!interacted && <TouchRing cx={55} cy={70} />}
            </motion.g>
          </g>

          {/* Balls rolling in the grass */}
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 415 : 335, y: 428 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          >
            <YellowBlueBall color="yellow" />
          </motion.g>
          <motion.g
            animate={{ x: interacted ? 485 : 370, y: 405 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.05 }}
          >
            <YellowBlueBall color="blue" />
          </motion.g>
          <motion.g
            animate={{ x: interacted ? 545 : 395, y: 444 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.1 }}
          >
            <YellowBlueBall color="yellow" />
          </motion.g>

          {interacted && (
            <SpeechBubble x={225} y={195} text="Boum ! Je n’y arrive pas…" tone="warm" />
          )}
        </g>
      )}

      {/* PAGE 3: Noa stops, puts his own toy aside, and asks to help */}
      {sceneKey === 'noa_offers_help' && (
        <g>
          <g transform="translate(155, 255)">
            <TheoCharacter mood="sighing" facing="right" sitting />
          </g>
          <g transform="translate(290, 392)">
            <BallCrate ballsCount={0} />
          </g>
          <g transform="translate(380, 428)">
            <YellowBlueBall color="yellow" scale={0.9} />
          </g>
          <g transform="translate(425, 438)">
            <YellowBlueBall color="blue" scale={0.9} />
          </g>

          {/* Noa's toy resting gently on the side once he sets it down */}
          {interacted && (
            <g transform="translate(615, 426)">
              <SmallToyCar />
            </g>
          )}

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 450 : 540, y: 224 }}
            transition={{ type: 'spring', stiffness: 120, damping: 15 }}
            whileTap={{ scale: 0.97 }}
          >
            <NoaCharacter mood="kind" facing="left" holdingToy={!interacted} />
            {!interacted && <TouchRing cx={55} cy={75} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={445} y={165} text="Tu veux que je t’aide ?" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 4: Théo looks up and says "Oh oui, s'il te plaît !" */}
      {sceneKey === 'theo_says_yes' && (
        <g>
          <g transform="translate(450, 224)">
            <NoaCharacter mood="kind" facing="left" />
          </g>
          <g transform="translate(300, 392)">
            <BallCrate ballsCount={0} />
          </g>
          <g transform="translate(390, 432)">
            <YellowBlueBall color="yellow" scale={0.9} />
          </g>

          <g transform="translate(160, 250)">
            <motion.g
              onClick={onTrigger}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <TheoCharacter mood={interacted ? 'hopeful' : 'sighing'} facing="right" sitting />
              {!interacted && <TouchRing cx={55} cy={65} />}
            </motion.g>
          </g>

          {interacted && (
            <SpeechBubble x={245} y={182} text="Oh oui, s’il te plaît !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 5: Noa picks up the yellow and blue balls and puts them back in the crate */}
      {sceneKey === 'noa_gathers_balls' && (
        <g>
          <g transform="translate(155, 226)">
            <TheoCharacter mood="hopeful" facing="right" />
          </g>
          <g transform="translate(465, 226)">
            <NoaCharacter mood="gathering" facing="left" />
          </g>

          <g transform="translate(335, 392)">
            <BallCrate ballsCount={interacted ? 5 : 1} />
          </g>

          {/* Scattered yellow and blue balls fly into the crate on tap */}
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{
              x: interacted ? 325 : 230,
              y: interacted ? 378 : 445,
              opacity: interacted ? 0 : 1,
            }}
            transition={{ duration: 0.5 }}
          >
            <YellowBlueBall color="yellow" />
          </motion.g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{
              x: interacted ? 335 : 435,
              y: interacted ? 374 : 448,
              opacity: interacted ? 0 : 1,
            }}
            transition={{ duration: 0.55 }}
          >
            <YellowBlueBall color="blue" />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{
              x: interacted ? 345 : 485,
              y: interacted ? 378 : 426,
              opacity: interacted ? 0 : 1,
            }}
            transition={{ duration: 0.6 }}
          >
            <YellowBlueBall color="yellow" />
          </motion.g>

          {interacted && (
            <SpeechBubble x={395} y={175} text="Et hop ! Toutes dans la caisse !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 6: Together, Noa holds one side of the crate and Théo holds the other side */}
      {sceneKey === 'both_hold_crate' && (
        <g>
          <g transform="translate(200, 226)">
            <TheoCharacter mood="helping" facing="right" />
          </g>
          <g transform="translate(400, 226)">
            <NoaCharacter mood="helping" facing="left" />
          </g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: 355, y: interacted ? 346 : 368 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
          >
            <BallCrate ballsCount={5} />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>

          {interacted && (
            <SpeechBubble x={355} y={168} text="Chacun un côté !" tone="gentle" />
          )}
        </g>
      )}

      {/* PAGE 7: 1, 2, 3 lift! Light as a feather up to the slide */}
      {sceneKey === 'lift_light_feather' && (
        <g>
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={{ x: interacted ? 165 : 0, y: interacted ? -12 : 0 }}
            transition={{ type: 'spring', stiffness: 110, damping: 15 }}
          >
            <g transform="translate(155, 226)">
              <TheoCharacter mood="happy" facing="right" />
            </g>
            <g transform="translate(355, 226)">
              <NoaCharacter mood="happy" facing="left" />
            </g>
            <g transform="translate(310, 342)">
              <BallCrate ballsCount={5} />
              {!interacted && <TouchRing cx={0} cy={0} />}
            </g>
          </motion.g>

          <AnimatePresence>
            {interacted && (
              <motion.g
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <SpeechBubble x={425} y={155} text="Légère comme une plume !" tone="gentle" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      )}

      {/* PAGE 8: Throwing the yellow & blue balls down the slide together */}
      {sceneKey === 'slide_balls_together' && (
        <g>
          <g transform="translate(215, 224)">
            <TheoCharacter mood="happy" facing="right" />
          </g>
          <g transform="translate(355, 224)">
            <NoaCharacter mood="happy" facing="left" />
          </g>

          {/* Animated balls zooming down the slide when tapped */}
          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={
              interacted
                ? { x: [635, 580, 520], y: [220, 290, 365] }
                : { x: 645, y: 205 }
            }
            transition={{ duration: 0.9, ease: 'easeInOut' }}
          >
            <YellowBlueBall color="yellow" />
            {!interacted && <TouchRing cx={0} cy={0} />}
          </motion.g>

          <motion.g
            onClick={onTrigger}
            className="cursor-pointer"
            animate={
              interacted
                ? { x: [660, 605, 555], y: [215, 275, 345] }
                : { x: 675, y: 205 }
            }
            transition={{ duration: 0.9, delay: 0.12, ease: 'easeInOut' }}
          >
            <YellowBlueBall color="blue" />
          </motion.g>

          {interacted && (
            <g>
              <SpeechBubble x={340} y={162} text="Chouette ! Plus facile à deux !" tone="gentle" />
              <g transform="translate(322, 212)">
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
