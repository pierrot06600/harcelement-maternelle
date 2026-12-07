import React from 'react';
import { ChevronLeft, ChevronRight, Hand, Gamepad2, ArrowLeft } from 'lucide-react';
import { BookMeta } from '../types';
import { InteractiveScene } from './illustrations/InteractiveScene';

interface StoryReaderProps {
  book: BookMeta;
  pageIndex: number;
  onChangePage: (newIndex: number) => void;
  onFinishToGames: () => void;
  onBackToLibrary: () => void;
}

export function StoryReader({
  book,
  pageIndex,
  onChangePage,
  onFinishToGames,
  onBackToLibrary,
}: StoryReaderProps) {
  const pages = book.pages;
  const page = pages[pageIndex] ?? pages[0];
  const isFirst = pageIndex === 0;
  const isLast = pageIndex === pages.length - 1;

  return (
    <section className="max-w-6xl mx-auto space-y-5">
      {/* Book Title Bar above spread */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToLibrary}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#DECBA8] text-[#5A4D42] font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#F5EFE3] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Bibliothèque
        </button>

        <span className="font-display font-bold text-base sm:text-lg text-[#2B2520]">
          {book.title}
        </span>
      </div>

      {/* Open Book Spread */}
      <div className="book-paper rounded-3xl border-2 border-[#E6D5B8] p-4 sm:p-6 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Illustrated Canvas (65% width on desktop) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <InteractiveScene page={page} />
          </div>

          {/* Story Text & Touch Prompt (35% width on desktop) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF6EE] rounded-2xl border border-[#E6D5B8] p-5 sm:p-7">
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs sm:text-sm font-medium text-[#7A6858]">
                <span>Page {page.id} sur {pages.length}</span>
                <span>{page.title}</span>
              </div>

              <div className="space-y-4">
                {page.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-lg sm:text-xl text-[#2B2520] leading-relaxed font-medium"
                  >
                    {paragraph}
                  </p>
                ))}

                {page.dialogue && (
                  <div className="rounded-2xl bg-[#FFFDF9] border border-[#DECBA8] p-4">
                    <p className="font-display font-bold text-xl sm:text-2xl text-[#2B2520] leading-snug">
                      {page.dialogue}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Gentle Tactile Prompt for the child */}
            <div className="mt-6 pt-4 border-t border-[#E6D5B8] flex items-center gap-3 text-[#5A4D42]">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                style={{ backgroundColor: page.accentColor }}
              >
                <Hand className="w-5 h-5" />
              </div>
              <span className="text-sm sm:text-base font-semibold leading-snug">
                {page.touchCue}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Big Tactile Page Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onChangePage(Math.max(0, pageIndex - 1))}
          disabled={isFirst}
          className={`min-h-[56px] w-full sm:w-auto px-6 py-3 rounded-2xl font-display font-bold text-lg flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
            isFirst
              ? 'bg-[#EFE8DB] text-[#A89A8B] cursor-not-allowed'
              : 'bg-white border-2 border-[#DECBA8] text-[#2B2520] hover:bg-[#FAF6EE] active:scale-95 cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-6 h-6 shrink-0" />
          Précédent
        </button>

        {/* Page Jump Buttons */}
        <nav aria-label="Pages du livre" className="flex items-center flex-wrap justify-center gap-2">
          {pages.map((p, idx) => {
            const active = idx === pageIndex;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onChangePage(idx)}
                aria-label={`Aller à la page ${p.id}`}
                aria-current={active ? 'page' : undefined}
                className={`min-w-[44px] min-h-[44px] rounded-xl font-display font-bold text-base tabular-nums transition-all cursor-pointer ${
                  active
                    ? 'bg-[#D93829] text-white shadow-sm scale-105'
                    : 'bg-white border border-[#DECBA8] text-[#5A4D42] hover:bg-[#F5EFE3]'
                }`}
              >
                {p.id}
              </button>
            );
          })}
        </nav>

        {!isLast ? (
          <button
            type="button"
            onClick={() => onChangePage(Math.min(pages.length - 1, pageIndex + 1))}
            className="min-h-[56px] w-full sm:w-auto px-7 py-3 rounded-2xl bg-[#2B6CB0] text-white font-display font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#235891] active:scale-95 transition-all whitespace-nowrap cursor-pointer"
          >
            Suivant
            <ChevronRight className="w-6 h-6 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onFinishToGames}
            className="min-h-[56px] w-full sm:w-auto px-7 py-3 rounded-2xl bg-[#2F855A] text-white font-display font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#256D49] active:scale-95 transition-all whitespace-nowrap cursor-pointer"
          >
            <Gamepad2 className="w-6 h-6 shrink-0" />
            Jouer aux jeux
          </button>
        )}
      </div>
    </section>
  );
}
