import React from 'react';
import { Menu } from 'lucide-react';
import { KoloquaEntry } from '../types/dictionary';
import { SearchBar } from './SearchBar';

export type ActivePage = 'home' | 'entry' | 'featured' | 'games' | 'about';

interface HeaderProps {
  variant: 'home' | 'entry';
  activePage?: ActivePage;
  entries: KoloquaEntry[];
  slangOnly?: boolean;
  onOpenDrawer: () => void;
  onGoHome: () => void;
  onSelectEntry: (slug: string) => void;
  onOpenFeatured: () => void;
  onOpenGames: () => void;
  onOpenAbout: () => void;
  onOpenContribute: (prefill?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  variant,
  activePage = 'home',
  entries,
  slangOnly = false,
  onOpenDrawer,
  onGoHome,
  onSelectEntry,
  onOpenFeatured,
  onOpenGames,
  onOpenAbout,
  onOpenContribute,
}) => {
  if (variant === 'home') {
    return (
      <header className="w-full h-[64px] px-6 flex items-center justify-between text-white">
        <div className="flex items-center gap-4">
          {/* Mobile left spacer to keep mobile logo centered */}
          <div className="w-[24px] md:hidden shrink-0" aria-hidden="true" />

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="hidden md:flex items-center gap-2 h-[24px] text-white font-bold text-[20px] tracking-tight whitespace-nowrap shrink-0"
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-[6px] bg-white text-[#0049d7] text-[15px] font-bold leading-none">
              K
            </span>
            <span>Koloqua.com</span>
          </a>
        </div>

        {/* Mobile centered logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="md:hidden flex items-center gap-2 h-[24px] text-white font-bold text-[19px] tracking-tight whitespace-nowrap shrink-0"
        >
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-[6px] bg-white text-[#0049d7] text-[14px] font-bold leading-none">
            K
          </span>
          <span>Koloqua.com</span>
        </a>

        {/* Mobile top-right hamburger menu */}
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label="Open navigation menu"
          className="w-[24px] h-[64px] flex md:hidden items-center justify-center text-white hover:opacity-85 transition-opacity shrink-0"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Desktop Header Navigation Links: Featured, Games, About */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 shrink-0">
          <a
            href="/featured"
            onClick={(e) => {
              e.preventDefault();
              onOpenFeatured();
            }}
            className={`text-[15px] font-semibold text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
              activePage === 'featured' ? 'underline' : ''
            }`}
          >
            Featured
          </a>
          <a
            href="/games"
            onClick={(e) => {
              e.preventDefault();
              onOpenGames();
            }}
            className={`text-[15px] font-semibold text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
              activePage === 'games' ? 'underline' : ''
            }`}
          >
            Games
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onOpenAbout();
            }}
            className={`text-[15px] font-semibold text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
              activePage === 'about' ? 'underline' : ''
            }`}
          >
            About
          </a>
        </nav>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full h-[64px] bg-[#0057ff] px-4 md:px-6 flex items-center justify-between gap-3 md:gap-6 text-white">
      <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">

        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          aria-label="Koloqua Dictionary Home"
          className="flex items-center gap-2 shrink-0"
        >
          <span className="w-[24px] h-[24px] rounded-[6px] bg-white text-[#0057ff] font-bold text-[15px] flex items-center justify-center leading-none">
            K
          </span>
          <span className="hidden xl:inline font-bold text-[17px] tracking-tight text-white whitespace-nowrap">
            Koloqua
          </span>
        </a>

        <SearchBar
          variant="header"
          entries={entries}
          slangOnly={slangOnly}
          onSelectEntry={onSelectEntry}
          onContributePrefill={onOpenContribute}
        />
      </div>

      <nav
        aria-label="Primary sections"
        className="hidden lg:flex items-center gap-6 shrink-0"
      >
        <a
          href="/featured"
          onClick={(e) => {
            e.preventDefault();
            onOpenFeatured();
          }}
          className={`text-[14px] font-semibold text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
            activePage === 'featured' ? 'underline' : ''
          }`}
        >
          Featured
        </a>
        <a
          href="/games"
          onClick={(e) => {
            e.preventDefault();
            onOpenGames();
          }}
          className={`text-[14px] font-semibold text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
            activePage === 'games' ? 'underline' : ''
          }`}
        >
          Games
        </a>
        <a
          href="/about"
          onClick={(e) => {
            e.preventDefault();
            onOpenAbout();
          }}
          className={`text-[14px] font-semibold text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
            activePage === 'about' ? 'underline' : ''
          }`}
        >
          About
        </a>
        <button
          type="button"
          onClick={() => onOpenContribute()}
          className="text-[14px] font-semibold text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          Contribute
        </button>
      </nav>

      {/* Mobile top-right hamburger menu */}
      <button
        type="button"
        onClick={onOpenDrawer}
        aria-label="Open navigation menu"
        className="w-[24px] h-[24px] flex lg:hidden items-center justify-center text-white hover:opacity-85 transition-opacity shrink-0"
      >
        <Menu className="w-6 h-6" />
      </button>
    </header>
  );
};
