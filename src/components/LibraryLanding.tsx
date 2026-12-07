import React from 'react';
import { BookOpen, Gamepad2, Clock } from 'lucide-react';
import { BOOKS, UPCOMING_BOOKS } from '../data/books';
import { BookId } from '../types';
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

interface LibraryLandingProps {
  onOpenBook: (bookId: BookId) => void;
  onOpenGames: (bookId: BookId) => void;
}

function BookThumbnail({ bookId }: { bookId: BookId }) {
  if (bookId === 'train-rouge') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le Train Rouge de Léo et Mia">
        <ClassroomBackdrop trackLoop />
        <g transform="translate(185, 210)">
          <LeoCharacter mood="happy" />
        </g>
        <g transform="translate(505, 210)">
          <MiaCharacter mood="happy" facing="left" tearVisible={false} />
        </g>
        <g transform="translate(280, 336)">
          <g transform="translate(0, 22)">
            <WoodenYellowWagon />
          </g>
          <g transform="translate(94, 0)">
            <WoodenRedTrain />
          </g>
        </g>
      </svg>
    );
  }

  if (bookId === 'chatouilleur-fou') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le chatouilleur fou !">
        <PlaygroundBackdrop />
        <g transform="translate(205, 220)">
          <NoeCharacter mood="happy" />
        </g>
        <g transform="translate(415, 220)">
          <ZoeCharacter mood="laughing" facing="left" />
        </g>
        <g transform="translate(615, 365)">
          <RedBall />
        </g>
      </svg>
    );
  }

  if (bookId === 'chaussures-sami') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Les chaussures de Sami">
        <MotricityBackdrop showSunSky />
        <g transform="translate(245, 224)">
          <SamiCharacter mood="smiling" sparkleShoes />
        </g>
        <g transform="translate(455, 224)">
          <TomCharacter mood="happy" facing="left" showDinoSocks />
        </g>
      </svg>
    );
  }

  if (bookId === 'cailloux-lou') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Les cailloux de Lou">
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
    );
  }

  if (bookId === 'mains-mila') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Les mains douces de Mila">
        <DinoCornerBackdrop />
        <g transform="translate(205, 224)">
          <JulesCharacter mood="happy" facing="right" />
        </g>
        <g transform="translate(485, 224)">
          <MilaHandsCharacter mood="happy" facing="left" />
        </g>
        <g transform="translate(400, 368)">
          <GreenTriceratops scale={1.05} />
        </g>
      </svg>
    );
  }

  if (bookId === 'petit-ours-ami') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le petit ours qui voulait un ami">
        <SoftForestBackdrop />
        <g transform="translate(585, 368)">
          <YellowBush scale={1.05} />
        </g>
        <g transform="translate(215, 286)">
          <GaspardFox mood="happy" facing="right" sitting />
        </g>
        <g transform="translate(335, 282)">
          <LilaDoe mood="happy" facing="left" sitting />
        </g>
      </svg>
    );
  }

  if (bookId === 'herisson-tresor') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le petit hérisson et le grand coffre à trésors">
        <TreasureForestBackdrop />
        <g transform="translate(570, 355)">
          <GoldenTreasureChest isOpen />
        </g>
        <g transform="translate(215, 296)">
          <PipouHedgehog mood="happy" facing="right" wearingCrown />
        </g>
        <g transform="translate(385, 300)">
          <GreenFrog mood="smiling" facing="left" />
        </g>
      </svg>
    );
  }

  if (bookId === 'pont-noa-theo') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le petit pont de Noa et Théo">
        <SlidePathBackdrop />
        <g transform="translate(185, 226)">
          <TheoCharacter mood="happy" facing="right" />
        </g>
        <g transform="translate(385, 226)">
          <NoaCharacter mood="happy" facing="left" />
        </g>
        <g transform="translate(340, 342)">
          <BallCrate ballsCount={5} />
        </g>
      </svg>
    );
  }

  if (bookId === 'secret-petit-lapin') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le secret de petit lapin">
        <ClassGardenBackdrop showBench />
        <g transform="translate(495, 160)">
          <GardenTeacher pose="bench" facing="left" />
        </g>
        <g transform="translate(175, 290)">
          <PetitLapin mood="happy" facing="right" earsUp />
        </g>
        <g transform="translate(340, 395)">
          <WoodenPuzzleFrame assembled />
        </g>
      </svg>
    );
  }

  if (bookId === 'baton-taupe') {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de Le bâton de parole de la petite taupe">
        <CircleRugBackdrop />
        <g transform="translate(170, 265)">
          <PaulCharacter mood="listening" facing="right" holdingStar />
        </g>
        <g transform="translate(345, 280)">
          <LucasCharacter mood="talking" facing="right" holdingStick />
        </g>
        <g transform="translate(520, 265)">
          <AnaisCharacter mood="happy" facing="left" holdingStar />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 800 500" className="w-full h-full block" role="img" aria-label="Illustration de La tour cassée de Gaston et Chloé">
      <ConstructionCornerBackdrop />
      <g transform="translate(170, 224)">
        <GastonCharacter mood="happy" facing="right" />
      </g>
      <g transform="translate(400, 288)">
        <WoodenCastle variant="rebuilt_strong" />
      </g>
      <g transform="translate(520, 224)">
        <ChloeCharacter mood="happy" facing="left" />
      </g>
    </svg>
  );
}

function UpcomingIllustration({ motif }: { motif: 'teddy' | 'boots' }) {
  if (motif === 'teddy') {
    return (
      <svg viewBox="0 0 120 90" className="w-24 h-20 shrink-0" aria-hidden="true">
        <rect x="0" y="0" width="120" height="90" rx="14" fill="#EBF4FC" />
        <circle cx="42" cy="26" r="10" fill="#B7794B" />
        <circle cx="78" cy="26" r="10" fill="#B7794B" />
        <circle cx="60" cy="44" r="22" fill="#C98A5B" />
        <circle cx="60" cy="49" r="9" fill="#F2D7BD" />
        <circle cx="52" cy="39" r="2.8" fill="#2B2520" />
        <circle cx="68" cy="39" r="2.8" fill="#2B2520" />
        <circle cx="60" cy="47" r="3.5" fill="#4A2E1B" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 90" className="w-24 h-20 shrink-0" aria-hidden="true">
      <rect x="0" y="0" width="120" height="90" rx="14" fill="#EAF7EF" />
      <path d="M 32 24 L 48 24 L 48 56 L 60 56 L 60 66 L 32 66 Z" fill="#F5B82E" stroke="#C58B12" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M 66 28 L 82 28 L 82 56 L 94 56 L 94 66 L 66 66 Z" fill="#F5B82E" stroke="#C58B12" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="62" cy="72" rx="34" ry="5" fill="#90CDF4" opacity="0.7" />
    </svg>
  );
}

export function LibraryLanding({ onOpenBook, onOpenGames }: LibraryLandingProps) {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Warm Library Hero Section */}
      <section className="book-paper rounded-3xl border-2 border-[#E6D5B8] p-6 sm:p-10 shadow-sm">
        <div className="max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#6B5A4E]">
            <span>Bibliothèque interactive</span>
            <span aria-hidden="true">·</span>
            <span>Enfants de 3 à 4 ans</span>
            <span aria-hidden="true">·</span>
            <span>Sans lecture audio</span>
            <span aria-hidden="true">·</span>
            <span>Sans aucune publicité</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-[#2B2520] leading-tight text-balance">
            Des histoires tactiles pour grandir en douceur
          </h1>

          <p className="text-base sm:text-xl text-[#5A4D42] leading-relaxed max-w-2xl">
            Choisissez un livre ci-dessous pour découvrir des scènes animées au toucher et des mini-jeux éducatifs simples autour du partage, de l’écoute et des mains douces.
          </p>
        </div>
      </section>

      {/* Available Books Collection */}
      <section id="livres-disponibles" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#2B2520]">
            Livres disponibles
          </h2>
          <p className="text-sm text-[#6B5A4E]">
            {BOOKS.length} histoires complètes avec animations et mini-jeux
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {BOOKS.map((book) => (
            <article
              key={book.id}
              className="book-paper rounded-3xl border-2 border-[#E6D5B8] overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="bg-[#FDF8EE] p-3.5 border-b-2 border-[#E6D5B8]">
                  <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#E6D5B8]">
                    <BookThumbnail bookId={book.id} />
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B5A4E]">
                    <span>{book.pages.length} pages</span>
                    <span aria-hidden="true">·</span>
                    <span>3 mini-jeux</span>
                    <span aria-hidden="true">·</span>
                    <span>{book.theme}</span>
                  </div>

                  <h3 className="text-xl font-display font-extrabold text-[#2B2520] text-balance">
                    {book.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#5A4D42] leading-relaxed">
                    {book.subtitle}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenBook(book.id)}
                  style={{ backgroundColor: book.accentColor }}
                  className="min-h-[52px] w-full px-4 py-3 rounded-2xl text-white font-display font-bold text-base flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-5 h-5 shrink-0" />
                  Ouvrir le livre
                </button>

                <button
                  type="button"
                  onClick={() => onOpenGames(book.id)}
                  className="min-h-[48px] w-full px-4 py-2.5 rounded-2xl bg-[#F5EFE3] border-2 border-[#DECBA8] text-[#2B2520] font-display font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#EDE3D2] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
                >
                  <Gamepad2 className="w-4 h-4 text-[#2B6CB0] shrink-0" />
                  Mini-jeux
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Upcoming Books Shelf */}
      <section id="a-paraitre" className="space-y-5 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-[#2B2520]">
            Prochainement dans la bibliothèque
          </h2>
          <p className="text-sm text-[#6B5A4E]">
            Nouvelles histoires en préparation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {UPCOMING_BOOKS.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-[#E6D5B8] bg-[#F5EFE3]/70 p-5 flex items-center gap-5"
            >
              <UpcomingIllustration motif={item.motif} />
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#7A6858]">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>À paraître bientôt</span>
                  <span aria-hidden="true">·</span>
                  <span>3 à 4 ans</span>
                </div>
                <h3 className="text-lg sm:text-xl font-display font-bold text-[#2B2520] truncate">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5A4D42]">{item.theme}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
