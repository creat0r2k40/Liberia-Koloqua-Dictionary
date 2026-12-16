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
  X,
} from 'lucide-react';
import { KoloquaEntry } from '../types/dictionary';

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

  const filteredEntries = slangOnly
    ? entries.filter(
        (e) =>
          e.category === 'slang' ||
          e.category === 'expression' ||
          e.tags.some((t) => t.toLowerCase() === 'slang')
      )
    : entries;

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
        <div className="h-[64px] px-5 bg-[#0057ff] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 font-bold text-[18px]">
            <span className="w-6 h-6 rounded-[6px] bg-white text-[#0057ff] text-[14px] flex items-center justify-center">
              K
            </span>
            <span>Koloqua Dictionary</span>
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
            <div className="flex items-center justify-between mb-3">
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
                <Flame className="w-3.5 h-3.5" />
                {slangOnly ? 'On' : 'Off'}
              </button>
            </div>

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

          <div className="pt-4 border-t border-[rgba(0,0,0,0.12)]">
            <h3 className="text-[13px] font-bold text-[rgba(0,0,0,0.64)] mb-2">
              Dictionary Index ({filteredEntries.length})
            </h3>
            <ul className="space-y-1">
              {filteredEntries.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectEntry(entry.slug);
                      onClose();
                    }}
                    className="w-full px-2.5 py-2 rounded-[8px] flex items-center justify-between text-left hover:bg-[#ebf2ff] transition-colors"
                  >
                    <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] truncate">
                      {entry.word}
                    </span>
                    <span className="text-[12px] text-[rgba(0,0,0,0.48)] shrink-0 ml-2">
                      {entry.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
};
