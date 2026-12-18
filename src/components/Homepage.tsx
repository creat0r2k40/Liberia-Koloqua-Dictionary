import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronRight,
  Flame,
  Gamepad2,
  GitFork,
  Grid3x3,
  ListChecks,
  Plus,
  Volume2,
} from 'lucide-react';
import {
  DAILY_WORD_GAMES,
  FEATURED_ARTICLES,
  POPULAR_SEARCHES,
  TRENDING_CULTURAL,
} from '../data/koloquaData';
import {
  FeaturedArticle,
  KoloquaCategory,
  KoloquaEntry,
  WordGame,
} from '../types/dictionary';
import { playPronunciation } from '../utils/audio';
import { isSlangEntry } from '../utils/search';
import { CommunityProofStrip } from './CommunityProofStrip';
import { Header } from './Header';
import { SearchBar } from './SearchBar';

interface HomepageProps {
  entries: KoloquaEntry[];
  slangOnly: boolean;
  onToggleSlang: () => void;
  onOpenDrawer: () => void;
  onGoHome: () => void;
  onSelectEntry: (slug: string) => void;
  onOpenFeatured: () => void;
  onOpenGames: () => void;
  onOpenLeaderboard: () => void;
  onOpenAbout: () => void;
  onOpenGame: (game: WordGame) => void;
  onOpenArticle: (article: FeaturedArticle) => void;
  onOpenContribute: (prefill?: string) => void;
  onOpenWotdModal: () => void;
}

const HURDLE_PROMO_GAME: WordGame = {
  id: 'hurdle',
  title: 'Koloqua Hurdle',
  subtitle: 'Guess the hidden Koloqua word in 5 tries',
  badge: "Today's Featured Game",
  accentColor: '#0057ff',
};

export const Homepage: React.FC<HomepageProps> = ({
  entries,
  slangOnly,
  onToggleSlang,
  onOpenDrawer,
  onGoHome,
  onSelectEntry,
  onOpenFeatured,
  onOpenGames,
  onOpenLeaderboard,
  onOpenAbout,
  onOpenGame,
  onOpenArticle,
  onOpenContribute,
  onOpenWotdModal,
}) => {
  const [isSpeakingWotd, setIsSpeakingWotd] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<KoloquaCategory | 'all'>('all');

  const wotdEntry =
    entries.find((e) => e.slug === 'gbelleh') || entries[0];
  const wotyEntry =
    entries.find((e) => e.slug === 'item-13') || entries[0];

  const popularEntries = slangOnly
    ? entries.filter(isSlangEntry)
    : POPULAR_SEARCHES.map((slug) =>
        entries.find((e) => e.slug === slug)
      ).filter((e): e is KoloquaEntry => Boolean(e));

  const trendingItems = slangOnly
    ? TRENDING_CULTURAL.filter((item) => {
        const matched = entries.find((e) => e.slug === item.slug);
        return matched ? isSlangEntry(matched) : item.categoryTag.toLowerCase() === 'slang';
      })
    : TRENDING_CULTURAL;

  const railEntries = entries.filter((e) => {
    if (slangOnly && !isSlangEntry(e)) {
      return false;
    }
    if (categoryFilter !== 'all' && e.category !== categoryFilter) {
      return false;
    }
    return true;
  });

  const heroArticle = FEATURED_ARTICLES[0];
  const listArticles = FEATURED_ARTICLES.slice(1, 4);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner with Header */}
      <div className="relative text-white pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        >
          {/* Mobile: custom 3x5 county flags image fitted cleanly */}
          <img
            src="/assets/aistudio/Liberian_Dictionary___Mobile_Hero_Background_13ce15d3.png"
            alt=""
            referrerPolicy="no-referrer"
            className="block md:hidden w-full h-full object-fill"
          />
          {/* Tablet & Desktop: full 15-flag grid fitted cleanly edge-to-edge */}
          <img
            src="/assets/aistudio/Untitled_36060eee.png"
            alt=""
            referrerPolicy="no-referrer"
            className="hidden md:block w-full h-[199%] max-w-none object-fill object-top"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10">
          <Header
            variant="home"
            activePage="home"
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

          <div className="max-w-[1052px] mx-auto px-6 pt-4 md:pt-8 flex flex-col items-center text-center">
            <div className="w-full max-w-[672px] mx-auto flex flex-col items-center">
              <h1 className="text-[28px] md:text-[36px] font-bold leading-[1.2] tracking-tight text-white text-balance mb-5">
                KoloMine Where Liberia&apos;s Everyday{' '}
                <span className="text-[#0057ff]">Koloqua</span> Lives
              </h1>

            {slangOnly && (
              <div className="mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[13px] font-semibold">
                <Flame className="w-3.5 h-3.5" />
                <span>Slang Mode Active — showing &amp; searching slang only</span>
                <button
                  type="button"
                  onClick={onToggleSlang}
                  className="underline ml-1 hover:opacity-80"
                >
                  Show all
                </button>
              </div>
            )}

            <SearchBar
              variant="hero"
              entries={entries}
              slangOnly={slangOnly}
              onSelectEntry={onSelectEntry}
              onContributePrefill={onOpenContribute}
            />

            {/* Popular Searches Pills (40px height, 12px gap) */}
            <div className="mt-5 w-full">
              <div className="text-[12px] font-semibold text-white/80 mb-2.5 text-center">
                {slangOnly ? 'Recommended Slang' : 'Popular Searches'}
              </div>
              <div className="flex flex-wrap justify-center gap-[12px]">
                {popularEntries.map((item) => (
                  <a
                    key={item.slug}
                    href={`/word/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectEntry(item.slug);
                    }}
                    className="popular-pill h-[40px] px-4 rounded-full inline-flex items-center justify-center text-[14px] font-semibold text-white whitespace-nowrap shrink-0"
                  >
                    {item.word}
                  </a>
                ))}
              </div>
            </div>

            {/* Word of the Year Announcement Pill */}
            <div className="mt-5 flex justify-center">
              <a
                href={`/word/${wotyEntry.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectEntry(wotyEntry.slug);
                }}
                className="popular-pill h-[40px] px-5 rounded-full inline-flex items-center gap-2 text-[14px] font-semibold text-white border border-white/20 whitespace-nowrap"
              >
                <Award className="w-4 h-4 text-[#ffd166] shrink-0" />
                <span>Word of the Year: {wotyEntry.word}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Social Proof & Community Conversion Strip (modeled on kolohq.lovable.app) */}
      <CommunityProofStrip
        entries={entries}
        activeCategory={categoryFilter}
        onSelectCategory={setCategoryFilter}
      />

      {/* Main Content Grid: 672px Primary Column + 300px Right Rail */}
      <main className="max-w-[1052px] mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row items-start gap-[32px]">
          {/* Primary Column (672px on desktop) */}
          <div className="w-full lg:w-[672px] shrink-0 space-y-10">
            {/* 1. Word of the Day Card */}
            <section aria-labelledby="wotd-heading">
              <div
                style={{ backgroundColor: '#ffffff' }}
                className="rounded-[16px] bg-[#ffffff] border border-[#d6e4ff] shadow-dcom-wotd p-6"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span
                    id="wotd-heading"
                    className="inline-flex items-center px-3 py-1 rounded-full bg-[#f1f9f1] text-[#4db251] text-[12px] font-bold"
                  >
                    Word of the Day
                  </span>
                  {wotdEntry.region && (
                    <span className="text-[13px] font-semibold text-[rgba(0,0,0,0.48)]">
                      {wotdEntry.region}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  <a
                    href={`/word/${wotdEntry.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectEntry(wotdEntry.slug);
                    }}
                    className="text-[28px] md:text-[32px] font-bold text-[#0057ff] hover:text-[#0049d7] leading-tight"
                  >
                    {wotdEntry.word}
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      playPronunciation(
                        wotdEntry,
                        () => setIsSpeakingWotd(true),
                        () => setIsSpeakingWotd(false)
                      )
                    }
                    aria-label={`Pronounce ${wotdEntry.word}`}
                    className={`w-[24px] h-[24px] rounded-full flex items-center justify-center transition-colors ${
                      isSpeakingWotd
                        ? 'text-[#003eb8] bg-[#ebf2ff]'
                        : 'text-[#0057ff] hover:text-[#0049d7] hover:bg-[#ebf2ff]'
                    }`}
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-1 flex items-center flex-wrap gap-x-2 gap-y-1 text-[15px]">
                  <span className="text-[rgba(0,0,0,0.88)] font-semibold">
                    {wotdEntry.pronunciation}
                  </span>
                  {wotdEntry.ipa && (
                    <span className="text-[rgba(0,0,0,0.64)]">{wotdEntry.ipa}</span>
                  )}
                  <span className="text-[rgba(0,0,0,0.48)]">·</span>
                  <span className="italic text-[rgba(0,0,0,0.64)]">
                    {wotdEntry.part_of_speech}
                  </span>
                </div>

                <p className="hidden mt-3 text-[16px] text-[rgba(0,0,0,0.88)] leading-[1.5]">
                  {wotdEntry.definition}
                </p>

                {wotdEntry.example && (
                  <div className="hidden mt-3 dcom-example-quote text-[15px] text-[rgba(0,0,0,0.72)]">
                    “{wotdEntry.example}”
                  </div>
                )}

                <div className="mt-5 flex justify-center sm:justify-start">
                  <button
                    type="button"
                    onClick={onOpenWotdModal}
                    className="w-[264px] h-[48px] rounded-[12px] bg-[#0057ff] hover:bg-[#0049d7] active:bg-[#003eb8] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Get the Word of the Day</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>

            {/* 2. Daily Word Games (3-col desktop / 2-col mobile, 16px gap) */}
            <section id="daily-games" aria-labelledby="games-heading">
              <div className="flex items-center justify-between mb-4">
                <h2
                  id="games-heading"
                  className="text-[24px] font-bold leading-[1.75rem] text-[rgba(0,0,0,0.88)]"
                >
                  Daily Word Games
                </h2>
                <span className="text-[13px] font-semibold text-[rgba(0,0,0,0.48)]">
                  Tap to play
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-[16px]">
                {DAILY_WORD_GAMES.map((game) => (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => onOpenGame(game)}
                    className="group rounded-[16px] bg-white border border-[#d6e4ff] hover:border-[#7aa7ff] hover:shadow-dcom-card p-4 text-left flex flex-col justify-between min-h-[123px] md:min-h-[155px] transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className="w-9 h-9 rounded-[10px] flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: game.accentColor }}
                      >
                        {game.id === 'koloqua-9' ? (
                          <Grid3x3 className="w-5 h-5" />
                        ) : game.id === 'wordfork' ? (
                          <GitFork className="w-5 h-5" />
                        ) : game.id === 'kolo-quiz' ? (
                          <ListChecks className="w-5 h-5" />
                        ) : (
                          <Gamepad2 className="w-5 h-5" />
                        )}
                      </span>
                      <span className="text-[12px] font-semibold text-[rgba(0,0,0,0.48)]">
                        {game.badge}
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="text-[17px] font-bold text-[rgba(0,0,0,0.88)] group-hover:text-[#0057ff] transition-colors">
                        {game.title}
                      </div>
                      <p className="text-[13px] text-[rgba(0,0,0,0.64)] mt-0.5 line-clamp-2">
                        {game.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* 3. Featured Articles (1 Hero + 3 Horizontal Cards, 16px gap) */}
            <section id="featured-articles" aria-labelledby="articles-heading">
              <h2
                id="articles-heading"
                className="text-[24px] font-bold leading-[1.75rem] text-[rgba(0,0,0,0.88)] mb-4"
              >
                Featured Articles
              </h2>

              <div className="space-y-[16px]">
                {/* Hero Article Card */}
                <button
                  type="button"
                  onClick={() => onOpenArticle(heroArticle)}
                  className="group w-full rounded-[16px] overflow-hidden bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#7aa7ff] hover:shadow-dcom-card text-left transition-all"
                >
                  <div className="h-[200px] sm:h-[240px] w-full p-6 flex flex-col justify-between text-white relative overflow-hidden bg-[#111827]">
                    {heroArticle.imageUrl && (
                      <img
                        src={heroArticle.imageUrl}
                        alt={heroArticle.imageAlt || heroArticle.title}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30"
                    />
                    <div className="relative z-10 text-[12px] font-semibold uppercase tracking-wide text-white/90">
                      {heroArticle.categoryLabel} · {heroArticle.readTime}
                    </div>
                    <div className="max-w-[520px] relative z-10">
                      <div className="text-[13px] font-semibold text-[#ffd166] mb-1">
                        Liberian Cultural Feature
                      </div>
                      <h3 className="text-[22px] sm:text-[24px] font-bold leading-snug text-balance">
                        {heroArticle.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between gap-4">
                    <p className="text-[15px] text-[rgba(0,0,0,0.64)] line-clamp-2">
                      {heroArticle.excerpt}
                    </p>
                    <ChevronRight className="w-5 h-5 text-[#0057ff] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>

                {/* 3 Stacked Horizontal Article Cards */}
                {listArticles.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="group w-full rounded-[16px] bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#7aa7ff] hover:shadow-dcom-card p-4 sm:min-h-[148px] flex flex-col sm:flex-row items-stretch gap-4 text-left transition-all"
                  >
                    <div className="relative overflow-hidden w-full sm:w-[176px] h-[140px] sm:h-auto rounded-[12px] p-3 flex flex-col justify-end text-white shrink-0 bg-[#111827]">
                      {article.imageUrl && (
                        <img
                          src={article.imageUrl}
                          alt={article.imageAlt || article.title}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                      />
                      <span className="relative z-10 text-[12px] font-bold leading-tight drop-shadow-sm">
                        {article.categoryLabel}
                      </span>
                    </div>

                    <div className="flex-1 flex flex-col justify-between py-0.5">
                      <div>
                        <div className="text-[12px] font-semibold text-[rgba(0,0,0,0.48)] mb-1">
                          {article.readTime}
                        </div>
                        <h3 className="text-[18px] font-bold text-[rgba(0,0,0,0.88)] group-hover:text-[#0057ff] leading-snug transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-1.5 line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* 4. Trending Words (Dictionary.com 4-card horizontal layout) */}
            <section id="trending-cultural" aria-labelledby="trending-heading">
              <h2
                id="trending-heading"
                className="text-[24px] font-bold leading-[1.75rem] text-[rgba(0,0,0,0.88)] mb-4"
              >
                {slangOnly ? 'Trending Slang' : 'Trending Words'}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-[12px]">
                {trendingItems.map((item) => (
                  <a
                    key={item.slug}
                    href={`/word/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectEntry(item.slug);
                    }}
                    className="group rounded-[16px] bg-[#ebf2ff] hover:bg-[#d6e4ff] p-[16px] flex flex-col justify-start transition-colors"
                  >
                    <div className="text-[16px] font-bold leading-[1.3] text-[#0057ff] group-hover:text-[#0049d7] transition-colors">
                      <span>{item.word}</span>
                      {item.emojis && (
                        <span className="ml-1.5 inline-block whitespace-nowrap" aria-hidden="true">
                          {item.emojis}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[13px] leading-[1.45] text-[rgba(0,0,0,0.78)]">
                      {item.shortMeaning}
                    </p>
                  </a>
                ))}
              </div>
            </section>

            {/* 5. Today's Featured Game (Hurdle Promo: warm green #d8eec8, 16px radius, 24px padding, 64x64 circular icon) */}
            <section aria-labelledby="hurdle-promo-heading">
              <div className="rounded-[16px] bg-[#d8eec8] p-[24px] flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <div className="w-[64px] h-[64px] rounded-full bg-[#0057ff] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 36"
                    className="w-8 h-8"
                    fill="none"
                  >
                    <rect x="2" y="2" width="9" height="9" rx="2" fill="white" fillOpacity="0.4" />
                    <rect x="13.5" y="2" width="9" height="9" rx="2" fill="#ffc845" />
                    <rect x="25" y="2" width="9" height="9" rx="2" fill="white" fillOpacity="0.4" />
                    <rect x="2" y="13.5" width="9" height="9" rx="2" fill="#5ad15e" />
                    <rect x="13.5" y="13.5" width="9" height="9" rx="2" fill="white" fillOpacity="0.4" />
                    <rect x="25" y="13.5" width="9" height="9" rx="2" fill="#ffc845" />
                    <rect x="2" y="25" width="9" height="9" rx="2" fill="#5ad15e" />
                    <rect x="13.5" y="25" width="9" height="9" rx="2" fill="#5ad15e" />
                    <rect x="25" y="25" width="9" height="9" rx="2" fill="#5ad15e" />
                  </svg>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="text-[12px] font-bold text-[#0057ff] uppercase tracking-wide mb-1">
                    Today’s Featured Game
                  </div>
                  <h2
                    id="hurdle-promo-heading"
                    className="text-[22px] font-bold text-[rgba(0,0,0,0.88)]"
                  >
                    Play Koloqua Hurdle
                  </h2>
                  <p className="text-[15px] text-[rgba(0,0,0,0.64)] mt-1.5 max-w-[440px]">
                    Put your Liberian vocabulary to the test—solve today’s Koloqua word puzzle in five guesses using cultural clues.
                  </p>
                  <div className="mt-4 flex justify-center sm:justify-start">
                    <button
                      type="button"
                      onClick={() => onOpenGame(HURDLE_PROMO_GAME)}
                      className="h-[40px] px-6 rounded-[20px] bg-[#0057ff] hover:bg-[#0049d7] active:bg-[#003eb8] text-white font-semibold text-[14px] inline-flex items-center justify-center transition-colors"
                    >
                      Play Now
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Mobile Community Contribution Card */}
            <section className="lg:hidden rounded-[16px] bg-white border border-[#d6e4ff] p-5 shadow-dcom-wotd">
              <div className="mb-2 inline-flex items-center gap-2 text-[13px] font-semibold text-[rgba(0,0,0,0.48)]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
                </span>
                <span>{entries.length} live dictionary entries</span>
              </div>
              <h2 className="text-[18px] font-bold text-[rgba(0,0,0,0.88)]">
                Grow KoloMine
              </h2>
              <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-1.5 leading-relaxed">
                Know a Liberian phrase, street slang, or county proverb that should be documented? Add it now.
              </p>
              <button
                type="button"
                onClick={() => onOpenContribute()}
                className="mt-4 w-full h-[44px] rounded-[12px] bg-[#0057ff] hover:bg-[#0049d7] active:bg-[#003eb8] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Contribute a Word
              </button>
            </section>
          </div>

          {/* Right Rail (300px on Desktop >= 1024px) */}
          <aside
            aria-label="Community contributions and entry index"
            className="hidden lg:block w-[300px] shrink-0 space-y-6"
          >
            {/* Community Contribution Card */}
            <div className="rounded-[16px] bg-white border border-[#d6e4ff] p-5 shadow-dcom-wotd">
              <h3 className="text-[18px] font-bold text-[rgba(0,0,0,0.88)]">
                Grow KoloMine
              </h3>
              <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-1.5 leading-relaxed">
                Know a Liberian phrase, street slang, or county proverb that should be documented? Add it now.
              </p>
              <button
                type="button"
                onClick={() => onOpenContribute()}
                className="mt-4 w-full h-[44px] rounded-[12px] bg-[#0057ff] hover:bg-[#0049d7] active:bg-[#003eb8] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Contribute a Word
              </button>
            </div>

            {/* Live Entry Index */}
            <div className="rounded-[16px] bg-white border border-[rgba(0,0,0,0.12)] p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-[16px] font-bold text-[rgba(0,0,0,0.88)] capitalize">
                  {categoryFilter !== 'all'
                    ? `${categoryFilter}s`
                    : slangOnly
                      ? 'Slang Index'
                      : 'Entry Index'}
                </h3>
                <div className="flex items-center gap-2">
                  {categoryFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setCategoryFilter('all')}
                      className="text-[12px] font-semibold text-[#0057ff] hover:underline"
                    >
                      Clear
                    </button>
                  )}
                  <span className="text-[12px] font-semibold text-[rgba(0,0,0,0.48)] tabular-nums">
                    {railEntries.length} {railEntries.length === 1 ? 'entry' : 'entries'}
                  </span>
                </div>
              </div>

              <ul className="divide-y divide-[rgba(0,0,0,0.06)] max-h-[460px] overflow-y-auto">
                {railEntries.map((entry) => (
                  <li key={entry.id}>
                    <a
                      href={`/word/${entry.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectEntry(entry.slug);
                      }}
                      className="py-2.5 flex items-center justify-between gap-2 group"
                    >
                      <div className="min-w-0">
                        <div className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] group-hover:text-[#0057ff] truncate">
                          {entry.word}
                        </div>
                        <div className="text-[12px] text-[rgba(0,0,0,0.48)] truncate">
                          {entry.part_of_speech}
                          {entry.region ? ` · ${entry.region}` : ''}
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#ebf2ff] text-[#0057ff] shrink-0">
                        {entry.status === 'community' ? 'New' : entry.category}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};
