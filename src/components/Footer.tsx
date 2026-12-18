import React from 'react';
import { POPULAR_SEARCHES } from '../data/koloquaData';
import { KoloquaEntry } from '../types/dictionary';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  entries: KoloquaEntry[];
  onGoHome: () => void;
  onSelectEntry: (slug: string) => void;
  onOpenFeatured: () => void;
  onOpenGames: () => void;
  onOpenLeaderboard: () => void;
  onOpenAbout: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenContribute: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  entries,
  onGoHome,
  onSelectEntry,
  onOpenFeatured,
  onOpenGames,
  onOpenLeaderboard,
  onOpenAbout,
  onNavigateSection,
  onOpenContribute,
}) => {
  const popularEntries = POPULAR_SEARCHES.map((slug) =>
    entries.find((e) => e.slug === slug)
  ).filter((e): e is KoloquaEntry => Boolean(e));

  return (
    <footer className="mt-12 border-t border-[rgba(0,0,0,0.12)] bg-white">
      <div className="max-w-[1232px] mx-auto px-6 py-10">
        <div className="flex flex-col items-center text-center mb-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            aria-label="KoloMine Home"
            className="inline-flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <BrandLogo size="lg" variant="onLight" />
          </a>
          <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-2 max-w-[440px]">
            KoloMine documents Liberia’s everyday Koloqua language—words, slang, regional expressions, and community stories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[820px] mx-auto text-center sm:text-left border-t border-[rgba(0,0,0,0.08)] pt-8">
          <div>
            <h4 className="text-[13px] font-bold text-[rgba(0,0,0,0.88)] mb-3">
              Explore
            </h4>
            <ul className="space-y-2 text-[14px] text-[rgba(0,0,0,0.64)]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectEntry('gbelleh')}
                  className="hover:text-[#0057ff] transition-colors"
                >
                  Word of the Day
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectEntry('item-13')}
                  className="hover:text-[#0057ff] transition-colors"
                >
                  Word of the Year
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenGames}
                  className="hover:text-[#0057ff] transition-colors"
                >
                  Daily Word Games
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenFeatured}
                  className="hover:text-[#0057ff] transition-colors"
                >
                  Featured Articles
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-bold text-[rgba(0,0,0,0.88)] mb-3">
              Popular Entries
            </h4>
            <ul className="space-y-2 text-[14px] text-[rgba(0,0,0,0.64)]">
              {popularEntries.slice(0, 4).map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => onSelectEntry(entry.slug)}
                    className="hover:text-[#0057ff] transition-colors"
                  >
                    {entry.word}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-bold text-[rgba(0,0,0,0.88)] mb-3">
              Community
            </h4>
            <ul className="space-y-2 text-[14px] text-[rgba(0,0,0,0.64)]">
              <li>
                <button
                  type="button"
                  onClick={onOpenContribute}
                  className="font-semibold text-[#0057ff] hover:underline"
                >
                  + Contribute a Word
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenLeaderboard}
                  className="hover:text-[#0057ff] transition-colors"
                >
                  Contributor Leaderboard
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="hover:text-[#0057ff] transition-colors"
                >
                  About KoloMine
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('trending-cultural')}
                  className="hover:text-[#0057ff] transition-colors"
                >
                  Trending Words
                </button>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-[rgba(0,0,0,0.48)]">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
                  </span>
                  <span>{entries.length} live dictionary entries</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[rgba(0,0,0,0.08)] text-center text-[12px] text-[rgba(0,0,0,0.48)]">
          © {new Date().getFullYear()} KoloMine. Built for Liberia’s real-world Koloqua language.
        </div>
      </div>
    </footer>
  );
};
