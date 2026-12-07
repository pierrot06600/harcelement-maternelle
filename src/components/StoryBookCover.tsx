import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Gamepad2, ArrowLeft } from 'lucide-react';
import { BookMeta } from '../types';
import {
  ClassroomBackdrop,
  LeoCharacter,
  MiaCharacter,
  WoodenRedTrain,
  WoodenYellowWagon,
} from './illustrations/StoryAssets';
import {
  NoeCharacter,
  PlaygroundBackdrop,
  RedBall,
  ZoeCharacter,
} from './illustrations/PlaygroundAssets';
import {
  MotricityBackdrop,
  SamiCharacter,
  TomCharacter,
} from './illustrations/SamiAssets';
import {
  CourtyardPathBackdrop,
  FoamCubeTower,
  LouCharacter,
  NinaCharacter,
} from './illustrations/LouAssets';
import {
  DinoCornerBackdrop,
  GreenTriceratops,
  JulesCharacter,
  MilaHandsCharacter,
} from './illustrations/MilaHandsAssets';
import {
  GaspardFox,
  LilaDoe,
  SoftForestBackdrop,
  YellowBush,
} from './illustrations/ForestAssets';
import {
  GoldenTreasureChest,
  GreenFrog,
  PipouHedgehog,
  TreasureForestBackdrop,
} from './illustrations/HedgehogAssets';
import {
  BallCrate,
  NoaCharacter,
  SlidePathBackdrop,
  TheoCharacter,
} from './illustrations/SlideBridgeAssets';
import {
  ClassGardenBackdrop,
  GardenTeacher,
  PetitLapin,
  WoodenPuzzleFrame,
} from './illustrations/RabbitSecretAssets';
import {
  AnaisCharacter,
  CircleRugBackdrop,
  LucasCharacter,
  PaulCharacter,
} from './illustrations/TalkingStickAssets';
import {
  ChloeCharacter,
  ConstructionCornerBackdrop,
  GastonCharacter,
  WoodenCastle,
} from './illustrations/CastleRepairAssets';

interface StoryBookCoverProps {
  book: BookMeta;
  onStartStory: () => void;
  onOpenGames: () => void;
  onBackToLibrary: () => void;
}

export function StoryBookCover({
  book,
  onStartStory,
  onOpenGames,
  onBackToLibrary,
}: StoryBookCoverProps) {
  return (
    <section className="max-w-5xl mx-auto space-y-4">
      <div>
        <button
          type="button"
          onClick={onBackToLibrary}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#DECBA8] text-[#5A4D42] font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#F5EFE3] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Toutes les histoires
        </button>
      </div>

      <div className="book-paper rounded-3xl border-2 border-[#E6D5B8] overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Illustrated Cover Art */}
          <div className="lg:col-span-7 bg-[#FDF8EE] p-4 sm:p-6 flex items-center justify-center border-b-2 lg:border-b-0 lg:border-r-2 border-[#E6D5B8]">
            <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden border-2 border-[#E6D5B8]">
              {book.id === 'train-rouge' ? (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <ClassroomBackdrop trackLoop />
                  <g transform="translate(180, 210)">
                    <LeoCharacter mood="happy" />
                  </g>
                  <g transform="translate(510, 210)">
                    <MiaCharacter mood="happy" facing="left" tearVisible={false} />
                  </g>
                  <motion.g
                    initial={{ x: 275, y: 336 }}
                    animate={{ x: [275, 290, 275], y: 336 }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                  >
                    <g transform="translate(0, 22)">
                      <WoodenYellowWagon wheelSpin />
                    </g>
                    <g transform="translate(94, 0)">
                      <WoodenRedTrain wheelSpin />
                    </g>
                  </motion.g>
                </svg>
              ) : book.id === 'chatouilleur-fou' ? (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <PlaygroundBackdrop />
                  <g transform="translate(205, 220)">
                    <NoeCharacter mood="happy" />
                  </g>
                  <g transform="translate(415, 220)">
                    <ZoeCharacter mood="laughing" facing="left" />
                  </g>
                  <motion.g
                    initial={{ x: 615, y: 365 }}
                    animate={{ x: 615, y: [365, 342, 365] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
                  >
                    <RedBall />
                  </motion.g>
                </svg>
              ) : book.id === 'chaussures-sami' ? (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <MotricityBackdrop showSunSky />
                  <motion.g
                    initial={{ x: 245, y: 224 }}
                    animate={{ x: 245, y: [224, 214, 224] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  >
                    <SamiCharacter mood="smiling" sparkleShoes />
                  </motion.g>
                  <g transform="translate(455, 224)">
                    <TomCharacter mood="happy" facing="left" showDinoSocks />
                  </g>
                </svg>
              ) : book.id === 'cailloux-lou' ? (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <CourtyardPathBackdrop />
                  <g transform="translate(190, 224)">
                    <LouCharacter mood="happy" />
                  </g>
                  <g transform="translate(310, 224)">
                    <NinaCharacter facing="left" />
                  </g>
                  <g transform="translate(505, 178)">
                    <FoamCubeTower includeTopPurple highlightTop />
                  </g>
                </svg>
              ) : book.id === 'mains-mila' ? (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <DinoCornerBackdrop />
                  <g transform="translate(205, 224)">
                    <JulesCharacter mood="happy" facing="right" />
                  </g>
                  <g transform="translate(485, 224)">
                    <MilaHandsCharacter mood="happy" facing="left" />
                  </g>
                  <motion.g
                    initial={{ x: 400, y: 368 }}
                    animate={{ x: 400, y: [368, 356, 368] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  >
                    <GreenTriceratops scale={1.05} />
                  </motion.g>
                </svg>
              ) : book.id === 'petit-ours-ami' ? (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <SoftForestBackdrop />
                  <g transform="translate(585, 368)">
                    <YellowBush scale={1.05} />
                  </g>
                  <motion.g
                    initial={{ x: 215, y: 286 }}
                    animate={{ x: 215, y: [286, 276, 286] }}
                    transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                  >
                    <GaspardFox mood="happy" facing="right" sitting />
                  </motion.g>
                  <motion.g
                    initial={{ x: 335, y: 282 }}
                    animate={{ x: 335, y: [282, 272, 282] }}
                    transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut', delay: 0.25 }}
                  >
                    <LilaDoe mood="happy" facing="left" sitting />
                  </motion.g>
                </svg>
              ) : book.id === 'herisson-tresor' ? (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <TreasureForestBackdrop />
                  <g transform="translate(570, 355)">
                    <GoldenTreasureChest isOpen />
                  </g>
                  <motion.g
                    initial={{ x: 215, y: 296 }}
                    animate={{ x: 215, y: [296, 286, 296] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  >
                    <PipouHedgehog mood="happy" facing="right" wearingCrown />
                  </motion.g>
                  <motion.g
                    initial={{ x: 385, y: 300 }}
                    animate={{ x: 385, y: [300, 290, 300] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut', delay: 0.2 }}
                  >
                    <GreenFrog mood="smiling" facing="left" />
                  </motion.g>
                </svg>
              ) : book.id === 'pont-noa-theo' ? (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <SlidePathBackdrop />
                  <g transform="translate(185, 226)">
                    <TheoCharacter mood="happy" facing="right" />
                  </g>
                  <g transform="translate(385, 226)">
                    <NoaCharacter mood="happy" facing="left" />
                  </g>
                  <motion.g
                    initial={{ x: 340, y: 342 }}
                    animate={{ x: 340, y: [342, 330, 342] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  >
                    <BallCrate ballsCount={5} />
                  </motion.g>
                </svg>
              ) : book.id === 'secret-petit-lapin' ? (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <ClassGardenBackdrop showBench />
                  <g transform="translate(495, 160)">
                    <GardenTeacher pose="bench" facing="left" />
                  </g>
                  <motion.g
                    initial={{ x: 175, y: 290 }}
                    animate={{ x: 175, y: [290, 278, 290] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  >
                    <PetitLapin mood="happy" facing="right" earsUp />
                  </motion.g>
                  <g transform="translate(340, 395)">
                    <WoodenPuzzleFrame assembled />
                  </g>
                </svg>
              ) : book.id === 'baton-taupe' ? (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <CircleRugBackdrop />
                  <motion.g
                    initial={{ x: 170, y: 265 }}
                    animate={{ x: 170, y: [265, 257, 265] }}
                    transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                  >
                    <PaulCharacter mood="listening" facing="right" holdingStar />
                  </motion.g>
                  <motion.g
                    initial={{ x: 345, y: 280 }}
                    animate={{ x: 345, y: [280, 268, 280] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut', delay: 0.2 }}
                  >
                    <LucasCharacter mood="talking" facing="right" holdingStick />
                  </motion.g>
                  <motion.g
                    initial={{ x: 520, y: 265 }}
                    animate={{ x: 520, y: [265, 257, 265] }}
                    transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut', delay: 0.4 }}
                  >
                    <AnaisCharacter mood="happy" facing="left" holdingStar />
                  </motion.g>
                </svg>
              ) : (
                <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label={book.title}>
                  <ConstructionCornerBackdrop />
                  <motion.g
                    initial={{ x: 170, y: 224 }}
                    animate={{ x: 170, y: [224, 214, 224] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  >
                    <GastonCharacter mood="happy" facing="right" />
                  </motion.g>
                  <g transform="translate(400, 288)">
                    <WoodenCastle variant="rebuilt_strong" />
                  </g>
                  <motion.g
                    initial={{ x: 520, y: 224 }}
                    animate={{ x: 520, y: [224, 214, 224] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut', delay: 0.2 }}
                  >
                    <ChloeCharacter mood="happy" facing="left" />
                  </motion.g>
                </svg>
              )}
            </div>
          </div>

          {/* Title & Clear Actions */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#6B5A4E]">
                <span>Histoire tactile</span>
                <span aria-hidden="true">·</span>
                <span>{book.ageRange}</span>
                <span aria-hidden="true">·</span>
                <span>{book.pages.length} pages</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[#2B2520] leading-tight text-balance">
                {book.title}
              </h1>

              <p className="text-base sm:text-lg text-[#5A4D42] leading-relaxed">
                {book.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="button"
                onClick={onStartStory}
                style={{ backgroundColor: book.accentColor }}
                className="min-h-[60px] w-full px-6 py-4 rounded-2xl text-white font-display font-bold text-xl flex items-center justify-center gap-3 hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-6 h-6 shrink-0" />
                Ouvrir le livre
              </button>

              <button
                type="button"
                onClick={onOpenGames}
                className="min-h-[56px] w-full px-6 py-3.5 rounded-2xl bg-[#F5EFE3] border-2 border-[#DECBA8] text-[#2B2520] font-display font-bold text-lg flex items-center justify-center gap-3 hover:bg-[#EDE3D2] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
              >
                <Gamepad2 className="w-6 h-6 text-[#2B6CB0] shrink-0" />
                {book.gamesLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
