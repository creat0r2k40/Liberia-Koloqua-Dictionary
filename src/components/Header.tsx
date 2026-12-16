import React from 'react';
import { Flame, Menu } from 'lucide-react';
import { KoloquaEntry } from '../types/dictionary';
import { SearchBar } from './SearchBar';

interface HeaderProps {
  variant: 'home' | 'entry';
  entries: KoloquaEntry[];
  slangOnly: boolean;
  onToggleSlang: () => void;
  onOpenDrawer: () => void;
  onGoHome: () => void;
  onSelectEntry: (slug: string) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenContribute: (prefill?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  variant,
  entries,
  slangOnly,
  onToggleSlang,
  onOpenDrawer,
  onGoHome,
  onSelectEntry,
  onNavigateSection,
  onOpenContribute,
}) => {
  if (variant === 'home') {
    return (
      <header className="w-full h-[64px] px-6 flex items-center justify-between text-white">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            className="w-[24px] h-[64px] flex items-center justify-center text-white hover:opacity-85 transition-opacity shrink-0"
          >
            <Menu className="w-6 h-6" />
          </button>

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

        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onToggleSlang}
            aria-pressed={slangOnly}
            title={slangOnly ? 'Showing Slang & Expressions only' : 'Toggle Slang Mode'}
            className={`h-[34px] px-3 rounded-full flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
              slangOnly
                ? 'bg-white text-[#0049d7]'
                : 'bg-[rgba(255,255,255,0.14)] hover:bg-[rgba(255,255,255,0.24)] text-white'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span className="hidden sm:inline">Slang</span>
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full h-[64px] bg-[#0057ff] px-4 md:px-6 flex items-center justify-between gap-3 md:gap-6 text-white">
      <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label="Open navigation menu"
          className="w-[24px] h-[24px] flex items-center justify-center text-white hover:opacity-85 transition-opacity shrink-0"
        >
          <Menu className="w-6 h-6" />
        </button>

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
        <button
          type="button"
          onClick={() => onNavigateSection('featured-articles')}
          className="text-[14px] font-semibold text-white hover:underline whitespace-nowrap shrink-0"
        >
          Featured
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('daily-games')}
          className="text-[14px] font-semibold text-white hover:underline whitespace-nowrap shrink-0"
        >
          Games
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('trending-cultural')}
          className="text-[14px] font-semibold text-white hover:underline whitespace-nowrap shrink-0"
        >
          Cultural
        </button>
        <button
          type="button"
          onClick={() => onOpenContribute()}
          className="text-[14px] font-semibold text-white hover:underline whitespace-nowrap shrink-0"
        >
          Contribute
        </button>
      </nav>

      <button
        type="button"
        onClick={onToggleSlang}
        aria-pressed={slangOnly}
        title={slangOnly ? 'Slang Filter Active' : 'Toggle Slang Mode'}
        className={`h-[34px] px-3 rounded-full flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
          slangOnly
            ? 'bg-white text-[#0057ff]'
            : 'bg-[rgba(255,255,255,0.16)] hover:bg-[rgba(255,255,255,0.28)] text-white'
        }`}
      >
        <Flame className="w-4 h-4" />
        <span className="hidden sm:inline">Slang</span>
      </button>
    </header>
  );
};
