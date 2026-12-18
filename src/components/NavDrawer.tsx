import React, { useEffect } from 'react';
import {
  BookOpen,
  Flame,
  Gamepad2,
  Globe,
  Home,
  Info,
  Newspaper,
  Plus,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { KoloquaEntry } from '../types/dictionary';
import { BrandLogo } from './BrandLogo';

interface NavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: KoloquaEntry[];
  slangOnly: boolean;
  onToggleSlang: () => void;
  onGoHome: () => void;
  onSelectEntry: (slug: string) => void;
  onOpenFeatured: () => void;
  onOpenGames: () => void;
  onOpenLeaderboard: () => void;
  onOpenAbout: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenContribute: () => void;
}

export const NavDrawer: React.FC<NavDrawerProps> = ({
  isOpen,
  onClose,
  entries,
  slangOnly,
  onToggleSlang,
  onGoHome,
  onSelectEntry,
  onOpenFeatured,
  onOpenGames,
  onOpenLeaderboard,
  onOpenAbout,
  onNavigateSection,
  onOpenContribute,
}) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="fixed inset-0 bg-black/40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        aria-label="Dictionary navigation"
        className="relative z-10 w-[310px] max-w-[85vw] h-full bg-white shadow-xl flex flex-col overflow-hidden"
      >
        <div className="h-[72px] px-5 hero-gradient text-white flex items-center justify-between shrink-0">
          <div className="flex items-center">
            <BrandLogo size="sm" variant="onDark" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => {
                onGoHome();
                onClose();
              }}
              className="w-full px-3 py-2.5 rounded-[8px] flex items-center gap-3 text-[15px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#f1f4f9] transition-colors text-left"
            >
              <Home className="w-4 h-4 text-[#0057ff]" />
              Homepage
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenFeatured();
                onClose();
              }}
              className="w-full px-3 py-2.5 rounded-[8px] flex items-center gap-3 text-[15px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#f1f4f9] transition-colors text-left"
            >
              <Newspaper className="w-4 h-4 text-[#0057ff]" />
              Featured
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenGames();
                onClose();
              }}
              className="w-full px-3 py-2.5 rounded-[8px] flex items-center gap-3 text-[15px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#f1f4f9] transition-colors text-left"
            >
              <Gamepad2 className="w-4 h-4 text-[#0057ff]" />
              Games
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenLeaderboard();
                onClose();
              }}
              className="w-full px-3 py-2.5 rounded-[8px] flex items-center gap-3 text-[15px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#f1f4f9] transition-colors text-left"
            >
              <Trophy className="w-4 h-4 text-[#0057ff]" />
              Leaderboard
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenAbout();
                onClose();
              }}
              className="w-full px-3 py-2.5 rounded-[8px] flex items-center gap-3 text-[15px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#f1f4f9] transition-colors text-left"
            >
              <Info className="w-4 h-4 text-[#0057ff]" />
              About
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectEntry('gbelleh');
                onClose();
              }}
              className="w-full px-3 py-2.5 rounded-[8px] flex items-center gap-3 text-[15px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#f1f4f9] transition-colors text-left"
            >
              <Sparkles className="w-4 h-4 text-[#4db251]" />
              Word of the Day: Gbelleh
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectEntry('item-13');
                onClose();
              }}
              className="w-full px-3 py-2.5 rounded-[8px] flex items-center gap-3 text-[15px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#f1f4f9] transition-colors text-left"
            >
              <BookOpen className="w-4 h-4 text-[#0057ff]" />
              Word of the Year: Item 13
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigateSection('trending-cultural');
                onClose();
              }}
              className="w-full px-3 py-2.5 rounded-[8px] flex items-center gap-3 text-[15px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#f1f4f9] transition-colors text-left"
            >
              <Globe className="w-4 h-4 text-[#0057ff]" />
              Trending Words
            </button>
          </div>

          <div className="pt-4 border-t border-[rgba(0,0,0,0.12)]">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[rgba(0,0,0,0.64)]">
                Slang Mode Filter
              </span>
              <button
                type="button"
                onClick={onToggleSlang}
                aria-pressed={slangOnly}
                className={`px-3 py-1 rounded-full text-[12px] font-semibold flex items-center gap-1 transition-colors ${
                  slangOnly
                    ? 'bg-[#0057ff] text-white'
                    : 'bg-[#ebf2ff] text-[#0057ff] hover:bg-[#d6e4ff]'
                }`}
              >
                <Flame
                  className={`w-3.5 h-3.5 transition-colors ${
                    slangOnly ? 'text-[#ffae19] fill-[#ff5e00]' : ''
                  }`}
                />
                {slangOnly ? 'On' : 'Off'}
              </button>
            </div>
            {slangOnly && (
              <p className="mt-2 text-[12px] text-[#0057ff] font-medium">
                Only slang entries are recommended and searchable.
              </p>
            )}

            <div className="my-4 border-t border-[rgba(0,0,0,0.12)]" />

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenContribute();
              }}
              className="w-full h-[44px] rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] active:bg-[#003eb8] text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Contribute a Word
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
