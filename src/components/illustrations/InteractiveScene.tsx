import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CastleRepairSceneKey,
  ForestSceneKey,
  HedgehogSceneKey,
  LouSceneKey,
  MilaHandsSceneKey,
  RabbitSecretSceneKey,
  SamiSceneKey,
  SlideBridgeSceneKey,
  StoryPageData,
  TalkingStickSceneKey,
  TickleSceneKey,
} from '../../types';
import {
  ClassroomBackdrop,
  LeoCharacter,
  MiaCharacter,
  SpeechBubble,
  WoodenRedTrain,
  WoodenYellowWagon,
} from './StoryAssets';
import { TickleInteractiveScenes } from './TickleInteractiveScenes';
import { SamiInteractiveScenes } from './SamiInteractiveScenes';
import { LouInteractiveScenes } from './LouInteractiveScenes';
import { MilaHandsInteractiveScenes } from './MilaHandsInteractiveScenes';
import { ForestInteractiveScenes } from './ForestInteractiveScenes';
import { HedgehogInteractiveScenes } from './HedgehogInteractiveScenes';
import { SlideBridgeInteractiveScenes } from './SlideBridgeInteractiveScenes';
import { RabbitSecretInteractiveScenes } from './RabbitSecretInteractiveScenes';
import { TalkingStickInteractiveScenes } from './TalkingStickInteractiveScenes';
import { CastleRepairInteractiveScenes } from './CastleRepairInteractiveScenes';

interface InteractiveSceneProps {
  page: StoryPageData;
}

const TICKLE_KEYS: Set<string> = new Set([
  'playground_intro',
  'tickle_laugh',
  'tickle_more',
  'zoe_asks_stop',
  'noe_ignores',
  'zoe_red_stop',
  'noe_stops_looks',
  'noe_apologizes',
  'zoe_breathes_ball',
  'ball_together',
]);

const SAMI_KEYS: Set<string> = new Set([
  'sami_arrives',
  'tom_points_laughs',
  'sami_embarrassed',
  'teacher_asks',
  'sami_explains',
  'sun_and_sky',
  'tom_dino_socks',
  'class_differences',
]);

const LOU_KEYS: Set<string> = new Set([
  'lou_builds_tower',
  'leo_mean_words',
  'heavy_pebble',
  'lou_sits_sad',
  'nina_encourages',
  'gentle_feather',
  'nina_purple_cube',
  'tower_complete',
]);

const MILA_HANDS_KEYS: Set<string> = new Set([
  'dino_corner_intro',
  'jules_taps_paf',
  'mila_red_hand',
  'jules_uneasy_mila_sad',
  'teacher_gentle_hand',
  'jules_asks_politely',
  'mila_smiles_turn',
  'gentle_hands_finale',
]);

const FOREST_KEYS: Set<string> = new Set([
  'forest_rocks',
  'lila_alone_tree',
  'gaspard_asks',
  'lila_not_fast',
  'gaspard_hide_seek',
  'yellow_bush_found',
  'lila_hides_slope',
  'friends_under_tree',
]);

const HEDGEHOG_KEYS: Set<string> = new Set([
  'treasure_path_intro',
  'frog_ploc_surprise',
  'open_chest_crac',
  'crowns_joy',
  'crown_pride',
  'frog_hug_calm',
  'mud_crown_oops',
  'puddle_rinse_clean',
  'all_emotions_finale',
]);

const SLIDE_BRIDGE_KEYS: Set<string> = new Set([
  'theo_heavy_crate',
  'boum_balls_grass',
  'noa_offers_help',
  'theo_says_yes',
  'noa_gathers_balls',
  'both_hold_crate',
  'lift_light_feather',
  'slide_balls_together',
]);

const RABBIT_SECRET_KEYS: Set<string> = new Set([
  'rabbit_puzzle_dog',
  'rabbit_trembling_voice',
  'rabbit_remembers_teacher',
  'rabbit_trots_bench',
  'rabbit_asks_help',
  'teacher_kneels_smiles',
  'teacher_helps_puzzle',
  'rabbit_breathes_safe',
]);

const TALKING_STICK_KEYS: Set<string> = new Set([
  'circle_stars_rug',
  'everyone_talks_once',
  'lucas_lowers_head',
  'mole_talking_stick',
  'talking_stick_rule',
  'lucas_bike_dad',
  'anais_strawberry_ice',
  'everyone_has_turn',
]);

const CASTLE_REPAIR_KEYS: Set<string> = new Set([
  'castle_blocks_crash',
  'gaston_blames_chloe',
  'chloe_blames_gaston',
  'both_angry_apart',
  'gaston_breathes_calm',
  'gaston_yellow_brick',
  'chloe_accepts_apology',
  'strong_castle_together',
]);

export function InteractiveScene({ page }: InteractiveSceneProps) {
  const [interacted, setInteracted] = useState(false);
  const [tapCount, setTapCount] = useState(0);

  // Reset per-page interactive state whenever page changes
  useEffect(() => {
    setInteracted(false);
    setTapCount(0);
  }, [page.id, page.sceneKey]);

  const triggerInteraction = () => {
    setInteracted(true);
    setTapCount((c) => c + 1);
  };

  const isTickleBook = TICKLE_KEYS.has(page.sceneKey);
  const isSamiBook = SAMI_KEYS.has(page.sceneKey);
  const isLouBook = LOU_KEYS.has(page.sceneKey);
  const isMilaHandsBook = MILA_HANDS_KEYS.has(page.sceneKey);
  const isForestBook = FOREST_KEYS.has(page.sceneKey);
  const isHedgehogBook = HEDGEHOG_KEYS.has(page.sceneKey);
  const isSlideBridgeBook = SLIDE_BRIDGE_KEYS.has(page.sceneKey);
  const isRabbitSecretBook = RABBIT_SECRET_KEYS.has(page.sceneKey);
  const isTalkingStickBook = TALKING_STICK_KEYS.has(page.sceneKey);
  const isCastleRepairBook = CASTLE_REPAIR_KEYS.has(page.sceneKey);

  return (
    <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border-4 border-[#E6D5B8] bg-[#FDF8EE] shadow-sm select-none">
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full block"
        role="img"
        aria-label={page.title}
      >
        {isTickleBook ? (
          <TickleInteractiveScenes
            sceneKey={page.sceneKey as TickleSceneKey}
            interacted={interacted}
            tapCount={tapCount}
            onTrigger={triggerInteraction}
            TouchRing={TouchRing}
          />
        ) : isSamiBook ? (
          <SamiInteractiveScenes
            sceneKey={page.sceneKey as SamiSceneKey}
            interacted={interacted}
            tapCount={tapCount}
            onTrigger={triggerInteraction}
            TouchRing={TouchRing}
          />
        ) : isLouBook ? (
          <LouInteractiveScenes
            sceneKey={page.sceneKey as LouSceneKey}
            interacted={interacted}
            tapCount={tapCount}
            onTrigger={triggerInteraction}
            TouchRing={TouchRing}
          />
        ) : isMilaHandsBook ? (
          <MilaHandsInteractiveScenes
            sceneKey={page.sceneKey as MilaHandsSceneKey}
            interacted={interacted}
            tapCount={tapCount}
            onTrigger={triggerInteraction}
            TouchRing={TouchRing}
          />
        ) : isForestBook ? (
          <ForestInteractiveScenes
            sceneKey={page.sceneKey as ForestSceneKey}
            interacted={interacted}
            tapCount={tapCount}
            onTrigger={triggerInteraction}
            TouchRing={TouchRing}
          />
        ) : isHedgehogBook ? (
          <HedgehogInteractiveScenes
            sceneKey={page.sceneKey as HedgehogSceneKey}
            interacted={interacted}
            tapCount={tapCount}
            onTrigger={triggerInteraction}
            TouchRing={TouchRing}
          />
        ) : isSlideBridgeBook ? (
          <SlideBridgeInteractiveScenes
            sceneKey={page.sceneKey as SlideBridgeSceneKey}
            interacted={interacted}
            tapCount={tapCount}
            onTrigger={triggerInteraction}
            TouchRing={TouchRing}
          />
        ) : isRabbitSecretBook ? (
          <RabbitSecretInteractiveScenes
            sceneKey={page.sceneKey as RabbitSecretSceneKey}
            interacted={interacted}
            tapCount={tapCount}
            onTrigger={triggerInteraction}
            TouchRing={TouchRing}
          />
        ) : isTalkingStickBook ? (
          <TalkingStickInteractiveScenes
            sceneKey={page.sceneKey as TalkingStickSceneKey}
            interacted={interacted}
            tapCount={tapCount}
            onTrigger={triggerInteraction}
            TouchRing={TouchRing}
          />
        ) : isCastleRepairBook ? (
          <CastleRepairInteractiveScenes
            sceneKey={page.sceneKey as CastleRepairSceneKey}
            interacted={interacted}
            tapCount={tapCount}
            onTrigger={triggerInteraction}
            TouchRing={TouchRing}
          />
        ) : (
          <g>
            <ClassroomBackdrop
              showCornerCushion={
                page.sceneKey === 'mia_cries' ||
                page.sceneKey === 'leo_alone' ||
                page.sceneKey === 'leo_apologizes'
              }
              showEmptyGare={page.sceneKey === 'leo_alone'}
              trackLoop={page.sceneKey === 'together_finale'}
            />

        {/* SCENE 1: Classroom & Magnificent Red Wooden Train */}
        {page.sceneKey === 'classroom_train' && (
          <g>
            {/* Colorful wooden blocks scattered on the rug */}
            <motion.g
              onClick={triggerInteraction}
              className="cursor-pointer"
              animate={interacted ? { y: [0, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <rect x="210" y="388" width="28" height="28" rx="6" fill="#F5B82E" stroke="#C58B12" strokeWidth="2" />
              <rect x="244" y="394" width="24" height="24" rx="5" fill="#2F855A" stroke="#1E5C3D" strokeWidth="2" />
              <polygon points="560,418 578,386 596,418" fill="#4A90D9" stroke="#2B6CB0" strokeWidth="2" />
            </motion.g>

            {/* The Yellow Wagon waiting quietly nearby */}
            <g transform="translate(275, 355)">
              <WoodenYellowWagon wheelSpin={interacted} />
            </g>

            {/* Interactive Red Train */}
            <motion.g
              onClick={triggerInteraction}
              className="cursor-pointer"
              animate={{ x: interacted ? 415 : 375, y: 332 }}
              transition={{ type: 'spring', stiffness: 160, damping: 14 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <WoodenRedTrain wheelSpin={interacted} />
              {!interacted && (
                <TouchRing cx={76} cy={55} />
              )}
            </motion.g>

            {/* Steam puffs on tap */}
            <AnimatePresence>
              {interacted && (
                <motion.g
                  key={tapCount}
                  initial={{ opacity: 0, y: 330, x: 520 }}
                  animate={{ opacity: [0, 1, 0], y: 245, x: 505 }}
                  transition={{ duration: 1.3 }}
                >
                  <circle cx="0" cy="0" r="14" fill="#FFFFFF" opacity="0.9" />
                  <circle cx="16" cy="-10" r="18" fill="#FFFFFF" opacity="0.9" />
                  <text
                    x="10"
                    y="-32"
                    textAnchor="middle"
                    fill="#D93829"
                    fontSize="20"
                    fontWeight="800"
                    fontFamily="Bricolage Grotesque, sans-serif"
                  >
                    Tchou-tchou !
                  </text>
                </motion.g>
              )}
            </AnimatePresence>
          </g>
        )}

        {/* SCENE 2: Léo arrives running and grabs the train */}
        {page.sceneKey === 'leo_grabs' && (
          <g>
            <g transform="translate(260, 356)">
              <WoodenYellowWagon />
            </g>
            <g transform="translate(385, 336)">
              <motion.g
                animate={interacted ? { scale: [1, 1.05, 1] } : { scale: 1 }}
                transition={{ duration: 0.35 }}
              >
                <WoodenRedTrain />
              </motion.g>
            </g>

            <motion.g
              onClick={triggerInteraction}
              className="cursor-pointer"
              initial={{ x: 110, y: 230 }}
              animate={{ x: interacted ? 345 : 295, y: 230 }}
              transition={{ type: 'spring', stiffness: 200, damping: 16 }}
              whileTap={{ scale: 0.96 }}
            >
              <LeoCharacter mood={interacted ? 'angry' : 'excited'} />
              {!interacted && <TouchRing cx={55} cy={95} />}
            </motion.g>

            {interacted && (
              <SpeechBubble x={400} y={175} text="C’est à moi ! Touche pas !" tone="loud" />
            )}
          </g>
        )}

        {/* SCENE 3: Mia approaches gently toward the yellow wagon */}
        {page.sceneKey === 'mia_approaches' && (
          <g>
            {/* Yellow wagon slightly behind red train */}
            <g transform="translate(220, 356)">
              <motion.g
                animate={interacted ? { y: [0, -8, 0] } : { y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <WoodenYellowWagon />
              </motion.g>
            </g>

            <g transform="translate(465, 335)">
              <WoodenRedTrain />
            </g>
            <g transform="translate(440, 225)">
              <LeoCharacter mood="angry" facing="left" />
            </g>

            {/* Mia tiptoeing closer */}
            <motion.g
              onClick={triggerInteraction}
              className="cursor-pointer"
              animate={{ x: interacted ? 140 : 65, y: 245 }}
              transition={{ type: 'spring', stiffness: 120, damping: 15 }}
              whileTap={{ scale: 0.97 }}
            >
              <MiaCharacter mood={interacted ? 'smiling' : 'curious'} />
              {!interacted && <TouchRing cx={55} cy={100} />}
            </motion.g>

            {interacted && (
              <SpeechBubble x={210} y={195} text="Oh, le joli wagon jaune..." tone="warm" />
            )}
          </g>
        )}

        {/* SCENE 4: Léo frowns and pushes Mia with his shoulder */}
        {page.sceneKey === 'leo_pushes' && (
          <g>
            <g transform="translate(495, 356)">
              <WoodenYellowWagon />
            </g>
            <g transform="translate(365, 338)">
              <WoodenRedTrain />
            </g>

            <motion.g
              onClick={triggerInteraction}
              className="cursor-pointer"
              animate={{ x: interacted ? 295 : 320, y: 235 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            >
              <LeoCharacter mood="angry" facing="left" />
              {!interacted && <TouchRing cx={55} cy={65} />}
            </motion.g>

            <motion.g
              animate={{ x: interacted ? 145 : 210, y: 246 }}
              transition={{ type: 'spring', stiffness: 150, damping: 14 }}
            >
              <MiaCharacter mood={interacted ? 'crying' : 'curious'} />
            </motion.g>

            {interacted && (
              <SpeechBubble x={355} y={175} text="Non ! Tout à moi !" tone="loud" />
            )}
          </g>
        )}

        {/* SCENE 5: Mia crying in the corner, child can tap to comfort her */}
        {page.sceneKey === 'mia_cries' && (
          <g>
            <g transform="translate(150, 345)">
              <WoodenRedTrain />
            </g>
            <g transform="translate(135, 240)">
              <LeoCharacter mood="angry" />
            </g>

            {/* Mia sitting in the corner on cushion */}
            <g transform="translate(578, 222)">
              <motion.g
                onClick={triggerInteraction}
                className="cursor-pointer"
                whileTap={{ scale: 0.97 }}
              >
                <MiaCharacter
                  mood={interacted ? 'comforted' : 'crying'}
                  facing="left"
                  tearVisible={!interacted}
                />
                {!interacted && <TouchRing cx={55} cy={65} />}
              </motion.g>
            </g>

            {/* Comforting hearts appear when tapped */}
            <AnimatePresence>
              {interacted && (
                <motion.g
                  key={tapCount}
                  initial={{ opacity: 0, y: 230, x: 590, scale: 0.5 }}
                  animate={{ opacity: [0, 1, 1, 0], y: 150, x: 580, scale: 1.15 }}
                  transition={{ duration: 1.5 }}
                >
                  <HeartIcon x={0} y={0} color="#E05A47" />
                  <HeartIcon x={34} y={-18} color="#F5B82E" scale={0.75} />
                </motion.g>
              )}
            </AnimatePresence>
          </g>
        )}

        {/* SCENE 6: Léo pushes his train alone and realizes Mia is sad */}
        {page.sceneKey === 'leo_alone' && (
          <g>
            {/* Mia still in the corner */}
            <g transform="translate(580, 222)">
              <MiaCharacter mood="crying" facing="left" />
            </g>

            {/* Léo + Red Train */}
            <motion.g
              onClick={triggerInteraction}
              className="cursor-pointer"
              animate={{ x: interacted ? 185 : 275 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14 }}
            >
              <g transform="translate(0, 336)">
                <WoodenRedTrain wheelSpin={interacted} />
              </g>
              <g transform="translate(35, 232)">
                <LeoCharacter mood="lonely" facing={interacted ? 'right' : 'left'} />
              </g>
              {!interacted && <TouchRing cx={70} cy={355} />}
            </motion.g>

            {/* Yellow wagon left behind */}
            <g transform="translate(425, 362)">
              <WoodenYellowWagon />
            </g>

            {interacted && (
              <SpeechBubble x={295} y={175} text="Oh... Mia a de la peine." tone="warm" />
            )}
          </g>
        )}

        {/* SCENE 7: Léo picks up the yellow wagon and walks toward Mia */}
        {page.sceneKey === 'leo_apologizes' && (
          <g>
            {/* Red train waiting on rug */}
            <g transform="translate(155, 338)">
              <WoodenRedTrain />
            </g>

            {/* Mia sitting in corner */}
            <g transform="translate(580, 222)">
              <MiaCharacter mood={interacted ? 'comforted' : 'crying'} facing="left" tearVisible={!interacted} />
            </g>

            {/* Léo walking toward Mia carrying the yellow wagon */}
            <motion.g
              onClick={triggerInteraction}
              className="cursor-pointer"
              animate={{ x: interacted ? 445 : 290, y: 225 }}
              transition={{ type: 'spring', stiffness: 110, damping: 15 }}
              whileTap={{ scale: 0.97 }}
            >
              <LeoCharacter mood="kind" holdingYellowWagon />
              {!interacted && <TouchRing cx={65} cy={95} />}
            </motion.g>

            {interacted && (
              <SpeechBubble x={490} y={168} text="Pardon Mia. On joue ?" tone="gentle" />
            )}
          </g>
        )}

        {/* SCENE 8: Tactile CLIC! Snap the yellow wagon onto the red train */}
        {page.sceneKey === 'wagon_click' && (
          <g>
            {/* Léo & Mia watching happily */}
            <g transform="translate(215, 215)">
              <LeoCharacter mood={interacted ? 'happy' : 'kind'} />
            </g>
            <g transform="translate(485, 215)">
              <MiaCharacter mood={interacted ? 'smiling' : 'comforted'} facing="left" tearVisible={false} />
            </g>

            {/* Red train waiting at center-right */}
            <g transform="translate(370, 338)">
              <WoodenRedTrain />
            </g>

            {/* Yellow wagon: tap OR drag right onto the red train! */}
            <motion.g
              onClick={triggerInteraction}
              drag={!interacted ? 'x' : false}
              dragConstraints={{ left: 0, right: 130 }}
              dragElastic={0.1}
              onDragEnd={(_, info) => {
                if (info.offset.x > 35 || info.point.x > 300) {
                  triggerInteraction();
                }
              }}
              className="cursor-pointer"
              animate={{ x: interacted ? 286 : 165, y: 360 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              whileHover={!interacted ? { scale: 1.06 } : undefined}
              whileTap={{ scale: 0.96 }}
            >
              <WoodenYellowWagon />
              {!interacted && <TouchRing cx={48} cy={42} />}
            </motion.g>

            {/* CLIC! Starburst */}
            <AnimatePresence>
              {interacted && (
                <g transform="translate(375, 365)">
                  <motion.g
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: [0.6, 1.2, 1], opacity: 1 }}
                    transition={{ duration: 0.45 }}
                  >
                    <polygon
                      points="0,-38 11,-12 38,-12 16,6 24,33 0,16 -24,33 -16,6 -38,-12 -11,-12"
                      fill="#FFF2C2"
                      stroke="#E09F1F"
                      strokeWidth="3"
                    />
                    <text
                      x="0"
                      y="6"
                      textAnchor="middle"
                      fill="#D93829"
                      fontSize="20"
                      fontWeight="800"
                      fontFamily="Bricolage Grotesque, sans-serif"
                    >
                      Clic !
                    </text>
                  </motion.g>
                </g>
              )}
            </AnimatePresence>
          </g>
        )}

        {/* SCENE 9: Together on the whole rug! */}
        {page.sceneKey === 'together_finale' && (
          <g>
            {/* Léo & Mia smiling on both sides of the track */}
            <g transform="translate(155, 205)">
              <motion.g
                animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
                transition={{ repeat: interacted ? 2 : 0, duration: 0.45 }}
              >
                <LeoCharacter mood="happy" />
              </motion.g>
            </g>
            <g transform="translate(540, 205)">
              <motion.g
                animate={interacted ? { y: [0, -10, 0] } : { y: 0 }}
                transition={{ repeat: interacted ? 2 : 0, duration: 0.45, delay: 0.1 }}
              >
                <MiaCharacter mood="happy" facing="left" tearVisible={false} />
              </motion.g>
            </g>

            {/* Connected 2-car train chugging along the rug */}
            <motion.g
              onClick={triggerInteraction}
              className="cursor-pointer"
              animate={
                interacted
                  ? { x: [275, 360, 240, 275], y: [338, 330, 342, 338] }
                  : { x: 275, y: 338 }
              }
              transition={{ duration: 2.2, ease: 'easeInOut' }}
              whileTap={{ scale: 0.97 }}
            >
              <g transform="translate(0, 22)">
                <WoodenYellowWagon wheelSpin={interacted} />
              </g>
              <g transform="translate(94, 0)">
                <WoodenRedTrain wheelSpin={interacted} />
              </g>
              {!interacted && <TouchRing cx={125} cy={52} />}
            </motion.g>

            {/* Joyful stars & speech */}
            <AnimatePresence>
              {interacted && (
                <motion.g
                  key={tapCount}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <SpeechBubble x={400} y={145} text="Tchou-tchou ! C’est rigolo à deux !" tone="gentle" />
                  <HeartIcon x={382} y={195} color="#E05A47" scale={1.1} />
                </motion.g>
              )}
            </AnimatePresence>
          </g>
        )}
          </g>
        )}
      </svg>
    </div>
  );
}

function TouchRing({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`} pointerEvents="none">
      <motion.circle
        cx="0"
        cy="0"
        r="24"
        fill="none"
        stroke="#F5B82E"
        strokeWidth="3.5"
        animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.9, 0.25, 0.9] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
      />
      <circle cx="0" cy="0" r="10" fill="#FFFDF9" opacity="0.85" stroke="#D93829" strokeWidth="2.5" />
    </g>
  );
}

function HeartIcon({
  x,
  y,
  color = '#E05A47',
  scale = 1,
}: {
  x: number;
  y: number;
  color?: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M 18 32 C 18 32, 2 21, 2 11 C 2 5, 7 1, 12 1 C 15 1, 17.5 3, 18 5 C 18.5 3, 21 1, 24 1 C 29 1, 34 5, 34 11 C 34 21, 18 32, 18 32 Z"
        fill={color}
      />
    </g>
  );
}
