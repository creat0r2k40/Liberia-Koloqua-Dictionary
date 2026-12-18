import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, Gamepad2, Search, Trophy } from 'lucide-react';
import { DAILY_WORD_GAMES } from '../data/koloquaData';
import { KoloquaEntry, WordGame } from '../types/dictionary';
import { isSlangEntry } from '../utils/search';
import { Header } from './Header';

interface GamesPageProps {
  entries: KoloquaEntry[];
  slangOnly: boolean;
  onOpenDrawer: () => void;
  onGoHome: () => void;
  onSelectEntry: (slug: string) => void;
  onOpenFeatured: () => void;
  onOpenGames: () => void;
  onOpenLeaderboard: () => void;
  onOpenAbout: () => void;
  onOpenGame: (game: WordGame) => void;
  onOpenContribute: (prefill?: string) => void;
}

const HURDLE_GAME: WordGame = {
  id: 'hurdle',
  title: 'Koloqua Hurdle',
  subtitle: 'Guess the hidden Koloqua word in 5 tries',
  badge: 'Game of the Day',
  accentColor: '#0057ff',
};

export const GamesPage: React.FC<GamesPageProps> = ({
  entries,
  slangOnly,
  onOpenDrawer,
  onGoHome,
  onSelectEntry,
  onOpenFeatured,
  onOpenGames,
  onOpenLeaderboard,
  onOpenAbout,
  onOpenGame,
  onOpenContribute,
}) => {
  const [finderQuery, setFinderQuery] = useState('');

  const matchingWords = useMemo(() => {
    const pool = slangOnly ? entries.filter(isSlangEntry) : entries;
    const q = finderQuery.trim().toLowerCase();
    if (!q) return pool.slice(0, 6);
    return pool.filter(
      (e) =>
        e.word.toLowerCase().includes(q) ||
        e.definition.toLowerCase().includes(q) ||
        e.alternative_spellings.some((a) => a.toLowerCase().includes(q))
    );
  }, [entries, finderQuery, slangOnly]);

  return (
    <div className="min-h-screen bg-white">
      <Header
        variant="entry"
        activePage="games"
        entries={entries}
        slangOnly={slangOnly}
        onOpenDrawer={onOpenDrawer}
        onGoHome={onGoHome}
        onSelectEntry={onSelectEntry}
        onOpenFeatured={onOpenFeatured}
        onOpenGames={onOpenGames}
        onOpenLeaderboard={onOpenLeaderboard}
        onOpenAbout={onOpenAbout}
        onOpenContribute={onOpenContribute}
      />

      <main className="max-w-[1232px] mx-auto px-6 pt-6 pb-14">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-1.5 text-[13px] text-[rgba(0,0,0,0.64)]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="hover:text-[#0057ff] hover:underline"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[rgba(0,0,0,0.4)]" />
          <span className="font-semibold text-[rgba(0,0,0,0.88)]">Games</span>
        </nav>

        {/* Page Title */}
        <div className="border-b border-[rgba(0,0,0,0.12)] pb-6 mb-8">
          <h1 className="text-[32px] md:text-[40px] font-bold text-[rgba(0,0,0,0.88)] tracking-tight leading-tight">
            KoloMine Word Games & Puzzles
          </h1>
          <p className="mt-2 text-[16px] md:text-[18px] text-[rgba(0,0,0,0.64)] max-w-[700px]">
            Sharpen your Liberian vocabulary with daily word scrambles, gloss challenges, slang quizzes, and Koloqua Hurdle.
          </p>
        </div>

        {/* Hero / Game of the Day Spotlight */}
        <section aria-labelledby="gotd-heading" className="mb-10">
          <div className="rounded-[16px] bg-[#ebf2ff] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              <div className="w-[64px] h-[64px] rounded-full bg-[#0057ff] text-white flex items-center justify-center shrink-0 shadow-sm">
                <span className="text-[26px] font-bold">H</span>
              </div>
              <div>
                <div className="text-[12px] font-bold uppercase tracking-wide text-[#0057ff]">
                  Game of the Day
                </div>
                <h2
                  id="gotd-heading"
                  className="text-[24px] font-bold text-[rgba(0,0,0,0.88)]"
                >
                  Koloqua Hurdle
                </h2>
                <p className="text-[15px] text-[rgba(0,0,0,0.64)] mt-1 max-w-[480px]">
                  Solve the hidden Koloqua word in five guesses using cultural clues and letter feedback.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenGame(HURDLE_GAME)}
              className="h-[44px] px-7 rounded-[22px] bg-[#0057ff] hover:bg-[#0049d7] active:bg-[#003eb8] text-white font-semibold text-[15px] whitespace-nowrap shrink-0 transition-colors"
            >
              Play Now
            </button>
          </div>
        </section>

        {/* Everyday Brain Teasers Grid */}
        <section aria-labelledby="brain-teasers-heading" className="mb-12">
          <h2
            id="brain-teasers-heading"
            className="text-[24px] font-bold text-[rgba(0,0,0,0.88)] mb-4"
          >
            Everyday Brain Teasers & Quizzes
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[...DAILY_WORD_GAMES, HURDLE_GAME].map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => onOpenGame(game)}
                className="group rounded-[16px] bg-white border border-[#d6e4ff] hover:border-[#7aa7ff] hover:shadow-dcom-card p-5 text-left flex flex-col justify-between min-h-[175px] transition-all"
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className="w-10 h-10 rounded-[10px] flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: game.accentColor }}
                  >
                    {game.id === 'kolo-quiz' ? (
                      <Trophy className="w-5 h-5" />
                    ) : (
                      <Gamepad2 className="w-5 h-5" />
                    )}
                  </span>
                  <span className="text-[12px] font-semibold text-[rgba(0,0,0,0.48)]">
                    {game.badge}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-[19px] font-bold text-[rgba(0,0,0,0.88)] group-hover:text-[#0057ff] transition-colors">
                    {game.title}
                  </h3>
                  <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-1">
                    {game.subtitle}
                  </p>
                  <div className="mt-3 text-[13px] font-semibold text-[#0057ff] inline-flex items-center gap-1">
                    Play puzzle <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Word Finder Helper Section (modeled on Dictionary.com /games/ Word Finder) */}
        <section
          aria-labelledby="word-finder-heading"
          className="rounded-[16px] border border-[rgba(0,0,0,0.12)] p-6 md:p-8 bg-white"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2
                id="word-finder-heading"
                className="text-[22px] font-bold text-[rgba(0,0,0,0.88)]"
              >
                Koloqua Word Finder & Study Guide
              </h2>
              <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-1">
                Look up spelling variations and meanings before your next round.
              </p>
            </div>

            <div className="relative w-full md:w-[320px]">
              <Search className="w-4 h-4 text-[rgba(0,0,0,0.48)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={finderQuery}
                onChange={(e) => setFinderQuery(e.target.value)}
                placeholder="Filter Koloqua words..."
                className="w-full h-[40px] pl-10 pr-4 rounded-[20px] border border-[rgba(0,0,0,0.16)] text-[14px] focus:border-[#0057ff] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matchingWords.map((entry) => (
              <a
                key={entry.id}
                href={`/word/${entry.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectEntry(entry.slug);
                }}
                className="rounded-[12px] bg-[#f1f4f9] hover:bg-[#ebf2ff] p-4 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[16px] text-[#0057ff]">
                    {entry.word}
                  </span>
                  <span className="text-[12px] text-[rgba(0,0,0,0.48)]">
                    {entry.part_of_speech}
                  </span>
                </div>
                <p className="text-[13px] text-[rgba(0,0,0,0.64)] mt-1 line-clamp-2">
                  {entry.definition}
                </p>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
