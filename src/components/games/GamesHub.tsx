import React, { useState, useEffect } from 'react';
import { Palette, Heart, Hash, BookOpen, Hand, Footprints, Feather, Sparkles, Trees, Crown, CircleDot, ShieldCheck, MessageCircle, Castle } from 'lucide-react';
import { BookId, GameId } from '../../types';
import { ColorTrainGame } from './ColorTrainGame';
import { EmotionsGame } from './EmotionsGame';
import { CountingWagonsGame } from './CountingWagonsGame';
import { StopOrPlayGame } from './StopOrPlayGame';
import { TickleEmotionsGame } from './TickleEmotionsGame';
import { CountingBallsGame } from './CountingBallsGame';
import { SamiShoesGame } from './SamiShoesGame';
import { SamiEmotionsGame } from './SamiEmotionsGame';
import { CountingShoesGame } from './CountingShoesGame';
import { PebbleOrFeatherGame } from './PebbleOrFeatherGame';
import { LouEmotionsGame } from './LouEmotionsGame';
import { CountingCubesGame } from './CountingCubesGame';
import { GentleHandsGame } from './GentleHandsGame';
import { MilaHandsEmotionsGame } from './MilaHandsEmotionsGame';
import { CountingDinosGame } from './CountingDinosGame';
import { HideAndSeekGame } from './HideAndSeekGame';
import { ForestEmotionsGame } from './ForestEmotionsGame';
import { CountingStonesGame } from './CountingStonesGame';
import { TreasurePathGame } from './TreasurePathGame';
import { HedgehogEmotionsGame } from './HedgehogEmotionsGame';
import { CountingCrownsGame } from './CountingCrownsGame';
import { SortBallsGame } from './SortBallsGame';
import { SlideEmotionsGame } from './SlideEmotionsGame';
import { CountingBallsCrateGame } from './CountingBallsCrateGame';
import { AskAdultGame } from './AskAdultGame';
import { RabbitEmotionsGame } from './RabbitEmotionsGame';
import { CountingPuzzlePiecesGame } from './CountingPuzzlePiecesGame';
import { TalkingStickTurnGame } from './TalkingStickTurnGame';
import { MoleEmotionsGame } from './MoleEmotionsGame';
import { CountingStarsGame } from './CountingStarsGame';
import { RepairCastleGame } from './RepairCastleGame';
import { GastonEmotionsGame } from './GastonEmotionsGame';
import { CountingBricksGame } from './CountingBricksGame';

interface GamesHubProps {
  bookId: BookId;
  onSelectBook: (bookId: BookId) => void;
  onBackToStory: () => void;
}

const BOOK_GAMES: Record<
  BookId,
  { id: GameId; title: string; subtitle: string; icon: React.ReactNode; color: string }[]
> = {
  'train-rouge': [
    {
      id: 'game1',
      title: 'Les Couleurs',
      subtitle: 'Accroche le bon wagon',
      icon: <Palette className="w-6 h-6" />,
      color: '#F5B82E',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Comprendre Léo et Mia',
      icon: <Heart className="w-6 h-6" />,
      color: '#D93829',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Accroche les wagons',
      icon: <Hash className="w-6 h-6" />,
      color: '#2B6CB0',
    },
  ],
  'chatouilleur-fou': [
    {
      id: 'game1',
      title: 'Oui ou Stop ?',
      subtitle: 'Écouter ses amis',
      icon: <Hand className="w-6 h-6" />,
      color: '#D93829',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Noé et Zoé',
      icon: <Heart className="w-6 h-6" />,
      color: '#E07A2F',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Remplis le panier',
      icon: <Hash className="w-6 h-6" />,
      color: '#2F855A',
    },
  ],
  'chaussures-sami': [
    {
      id: 'game1',
      title: 'Paires Rigolotes',
      subtitle: 'Chaussures et dinos',
      icon: <Footprints className="w-6 h-6" />,
      color: '#2B6CB0',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Sami et Tom',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Trouve l’étagère',
      icon: <Hash className="w-6 h-6" />,
      color: '#F5B82E',
    },
  ],
  'cailloux-lou': [
    {
      id: 'game1',
      title: 'Caillou ou Plume ?',
      subtitle: 'Les mots doux',
      icon: <Feather className="w-6 h-6" />,
      color: '#7C3AED',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Lou et Nina',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Empile la tour',
      icon: <Hash className="w-6 h-6" />,
      color: '#D93829',
    },
  ],
  'mains-mila': [
    {
      id: 'game1',
      title: 'Mains Douces',
      subtitle: 'Doux ou brusque ?',
      icon: <Sparkles className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Mila et Jules',
      icon: <Heart className="w-6 h-6" />,
      color: '#D93829',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Dinos sous les feuilles',
      icon: <Hash className="w-6 h-6" />,
      color: '#2B6CB0',
    },
  ],
  'petit-ours-ami': [
    {
      id: 'game1',
      title: 'Cache-cache',
      subtitle: 'Trouve Gaspard et Lila',
      icon: <Trees className="w-6 h-6" />,
      color: '#D97724',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Gaspard et Lila',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Saute dans l’ordre',
      icon: <Hash className="w-6 h-6" />,
      color: '#E09F1F',
    },
  ],
  'herisson-tresor': [
    {
      id: 'game1',
      title: 'Le Trésor',
      subtitle: 'Chasse au trésor de Pipou',
      icon: <Crown className="w-6 h-6" />,
      color: '#B45309',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Toutes les émotions de Pipou',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Complète le coffre',
      icon: <Hash className="w-6 h-6" />,
      color: '#D97724',
    },
  ],
  'pont-noa-theo': [
    {
      id: 'game1',
      title: 'Balles jaunes & bleues',
      subtitle: 'Remets les balles',
      icon: <CircleDot className="w-6 h-6" />,
      color: '#0F766E',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Noa et Théo',
      icon: <Heart className="w-6 h-6" />,
      color: '#E05A47',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Glisse sur le toboggan',
      icon: <Hash className="w-6 h-6" />,
      color: '#3B82C4',
    },
  ],
  'secret-petit-lapin': [
    {
      id: 'game1',
      title: 'Demander de l’aide',
      subtitle: 'Trouver un soutien',
      icon: <ShieldCheck className="w-6 h-6" />,
      color: '#BE185D',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Petit Lapin',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Pose les pièces',
      icon: <Hash className="w-6 h-6" />,
      color: '#E09F1F',
    },
  ],
  'baton-taupe': [
    {
      id: 'game1',
      title: 'Bâton de parole',
      subtitle: 'À qui le tour ?',
      icon: <MessageCircle className="w-6 h-6" />,
      color: '#5B21B6',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Paul, Lucas et Anaïs',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Relie les étoiles',
      icon: <Hash className="w-6 h-6" />,
      color: '#E09F1F',
    },
  ],
  'tour-gaston-chloe': [
    {
      id: 'game1',
      title: 'Réparer le château',
      subtitle: 'Demander pardon',
      icon: <Castle className="w-6 h-6" />,
      color: '#B91C1C',
    },
    {
      id: 'game2',
      title: 'Les Émotions',
      subtitle: 'Gaston et Chloé',
      icon: <Heart className="w-6 h-6" />,
      color: '#2F855A',
    },
    {
      id: 'game3',
      title: 'Compter 1 à 5',
      subtitle: 'Ajoute ou enlève',
      icon: <Hash className="w-6 h-6" />,
      color: '#D97706',
    },
  ],
};

export function GamesHub({ bookId, onSelectBook, onBackToStory }: GamesHubProps) {
  const [activeGame, setActiveGame] = useState<GameId>('game1');

  useEffect(() => {
    setActiveGame('game1');
  }, [bookId]);

  const tabs = BOOK_GAMES[bookId];

  return (
    <section className="max-w-5xl mx-auto space-y-6">
      {/* Book Theme Selector inside Games Hub */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EDE3D2] rounded-xl border border-[#DECBA8]">
          <button
            type="button"
            onClick={() => onSelectBook('train-rouge')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'train-rouge'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Train Rouge
          </button>
          <button
            type="button"
            onClick={() => onSelectBook('chatouilleur-fou')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'chatouilleur-fou'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Chatouilleur Fou
          </button>
          <button
            type="button"
            onClick={() => onSelectBook('chaussures-sami')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'chaussures-sami'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Chaussures de Sami
          </button>
          <button
            type="button"
            onClick={() => onSelectBook('cailloux-lou')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'cailloux-lou'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Cailloux de Lou
          </button>
          <button
            type="button"
            onClick={() => onSelectBook('mains-mila')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'mains-mila'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Mains de Mila
          </button>
          <button
            type="button"
            onClick={() => onSelectBook('petit-ours-ami')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'petit-ours-ami'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Forêt de Gaspard
          </button>
          <button
            type="button"
            onClick={() => onSelectBook('herisson-tresor')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'herisson-tresor'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Coffre de Pipou
          </button>
          <button
            type="button"
            onClick={() => onSelectBook('pont-noa-theo')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'pont-noa-theo'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Pont de Noa & Théo
          </button>
          <button
            type="button"
            onClick={() => onSelectBook('secret-petit-lapin')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'secret-petit-lapin'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Petit Lapin
          </button>
          <button
            type="button"
            onClick={() => onSelectBook('baton-taupe')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'baton-taupe'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Bâton de parole
          </button>
          <button
            type="button"
            onClick={() => onSelectBook('tour-gaston-chloe')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-display font-bold transition-colors whitespace-nowrap cursor-pointer ${
              bookId === 'tour-gaston-chloe'
                ? 'bg-white text-[#2B2520] shadow-sm'
                : 'text-[#6B5A4E] hover:text-[#2B2520]'
            }`}
          >
            Tour de Gaston & Chloé
          </button>
        </div>

        <button
          type="button"
          onClick={onBackToStory}
          className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#2B6CB0] text-white font-display font-bold text-base flex items-center justify-center gap-2 hover:bg-[#235891] active:scale-95 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BookOpen className="w-5 h-5" />
          Lire l’histoire
        </button>
      </div>

      {/* 3 Game Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {tabs.map((tab) => {
          const isActive = activeGame === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveGame(tab.id)}
              className={`min-h-[68px] px-4 py-3 rounded-2xl border-2 flex items-center gap-3 text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#FFFDF9] border-[#2B2520] shadow-sm'
                  : 'bg-[#F5EFE3] border-[#E6D5B8] hover:bg-[#FFFDF9]'
              }`}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0"
                style={{ backgroundColor: tab.color }}
              >
                {tab.icon}
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-base text-[#2B2520] truncate">
                  {tab.title}
                </div>
                <div className="text-xs text-[#6B5A4E] truncate">{tab.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active educational mini-game stage */}
      <div className="book-paper rounded-3xl border-2 border-[#E6D5B8] p-5 sm:p-7 shadow-sm">
        {bookId === 'train-rouge' && (
          <>
            {activeGame === 'game1' && <ColorTrainGame />}
            {activeGame === 'game2' && <EmotionsGame />}
            {activeGame === 'game3' && <CountingWagonsGame />}
          </>
        )}

        {bookId === 'chatouilleur-fou' && (
          <>
            {activeGame === 'game1' && <StopOrPlayGame />}
            {activeGame === 'game2' && <TickleEmotionsGame />}
            {activeGame === 'game3' && <CountingBallsGame />}
          </>
        )}

        {bookId === 'chaussures-sami' && (
          <>
            {activeGame === 'game1' && <SamiShoesGame />}
            {activeGame === 'game2' && <SamiEmotionsGame />}
            {activeGame === 'game3' && <CountingShoesGame />}
          </>
        )}

        {bookId === 'cailloux-lou' && (
          <>
            {activeGame === 'game1' && <PebbleOrFeatherGame />}
            {activeGame === 'game2' && <LouEmotionsGame />}
            {activeGame === 'game3' && <CountingCubesGame />}
          </>
        )}

        {bookId === 'mains-mila' && (
          <>
            {activeGame === 'game1' && <GentleHandsGame />}
            {activeGame === 'game2' && <MilaHandsEmotionsGame />}
            {activeGame === 'game3' && <CountingDinosGame />}
          </>
        )}

        {bookId === 'petit-ours-ami' && (
          <>
            {activeGame === 'game1' && <HideAndSeekGame />}
            {activeGame === 'game2' && <ForestEmotionsGame />}
            {activeGame === 'game3' && <CountingStonesGame />}
          </>
        )}

        {bookId === 'herisson-tresor' && (
          <>
            {activeGame === 'game1' && <TreasurePathGame />}
            {activeGame === 'game2' && <HedgehogEmotionsGame />}
            {activeGame === 'game3' && <CountingCrownsGame />}
          </>
        )}

        {bookId === 'pont-noa-theo' && (
          <>
            {activeGame === 'game1' && <SortBallsGame />}
            {activeGame === 'game2' && <SlideEmotionsGame />}
            {activeGame === 'game3' && <CountingBallsCrateGame />}
          </>
        )}

        {bookId === 'secret-petit-lapin' && (
          <>
            {activeGame === 'game1' && <AskAdultGame />}
            {activeGame === 'game2' && <RabbitEmotionsGame />}
            {activeGame === 'game3' && <CountingPuzzlePiecesGame />}
          </>
        )}

        {bookId === 'baton-taupe' && (
          <>
            {activeGame === 'game1' && <TalkingStickTurnGame />}
            {activeGame === 'game2' && <MoleEmotionsGame />}
            {activeGame === 'game3' && <CountingStarsGame />}
          </>
        )}

        {bookId === 'tour-gaston-chloe' && (
          <>
            {activeGame === 'game1' && <RepairCastleGame />}
            {activeGame === 'game2' && <GastonEmotionsGame />}
            {activeGame === 'game3' && <CountingBricksGame />}
          </>
        )}
      </div>
    </section>
  );
}
