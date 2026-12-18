import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Plus, Star } from 'lucide-react';
import { KoloquaCategory, KoloquaEntry } from '../types/dictionary';
import { Header } from './Header';

interface LeaderboardPageProps {
  entries: KoloquaEntry[];
  slangOnly: boolean;
  onOpenDrawer: () => void;
  onGoHome: () => void;
  onSelectEntry: (slug: string) => void;
  onOpenFeatured: () => void;
  onOpenGames: () => void;
  onOpenLeaderboard: () => void;
  onOpenAbout: () => void;
  onOpenContribute: (prefill?: string) => void;
}

type ViewScope = 'top5' | 'all' | 'verified' | 'community';
type SortMode = 'points' | 'contributions';

interface ContributorRank {
  name: string;
  contributions: number;
  points: number;
  regions: string[];
  entries: KoloquaEntry[];
  stars: number;
}

function scoreEntry(entry: KoloquaEntry): number {
  let pts = 4;
  if (entry.pronunciation && entry.pronunciation.trim()) pts += 1;
  if (entry.example && entry.example.trim()) pts += 1;
  if (entry.cultural_notes && entry.cultural_notes.trim()) pts += 1;
  return pts;
}

const CATEGORY_TABS: Array<{ id: KoloquaCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'word', label: 'Words' },
  { id: 'slang', label: 'Slang' },
  { id: 'proverb', label: 'Proverbs' },
  { id: 'expression', label: 'Expressions' },
];

export const LeaderboardPage: React.FC<LeaderboardPageProps> = ({
  entries,
  slangOnly,
  onOpenDrawer,
  onGoHome,
  onSelectEntry,
  onOpenFeatured,
  onOpenGames,
  onOpenLeaderboard,
  onOpenAbout,
  onOpenContribute,
}) => {
  const [scope, setScope] = useState<ViewScope>('top5');
  const [categoryFilter, setCategoryFilter] = useState<KoloquaCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortMode>('points');
  const [expandedContributor, setExpandedContributor] = useState<string | null>(null);

  const rankedContributors = useMemo<ContributorRank[]>(() => {
    const filtered = entries.filter((entry) => {
      if (scope === 'verified' && entry.status !== 'approved') return false;
      if (scope === 'community' && entry.status !== 'community') return false;
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) return false;
      return true;
    });

    const grouped = new Map<
      string,
      {
        contributions: number;
        points: number;
        regions: Set<string>;
        entries: KoloquaEntry[];
      }
    >();

    for (const entry of filtered) {
      const name = entry.contributor.trim() || 'Community Contributor';
      const existing = grouped.get(name);
      const entryPoints = scoreEntry(entry);

      if (existing) {
        existing.contributions += 1;
        existing.points += entryPoints;
        if (entry.region?.trim()) existing.regions.add(entry.region.trim());
        existing.entries.push(entry);
      } else {
        const regions = new Set<string>();
        if (entry.region?.trim()) regions.add(entry.region.trim());
        grouped.set(name, {
          contributions: 1,
          points: entryPoints,
          regions,
          entries: [entry],
        });
      }
    }

    const list = Array.from(grouped.entries()).map(([name, data]) => ({
      name,
      contributions: data.contributions,
      points: data.points,
      regions: Array.from(data.regions),
      entries: data.entries,
      stars: 5,
    }));

    list.sort((a, b) => {
      if (sortBy === 'contributions') {
        return (
          b.contributions - a.contributions ||
          b.points - a.points ||
          a.name.localeCompare(b.name)
        );
      }
      return (
        b.points - a.points ||
        b.contributions - a.contributions ||
        a.name.localeCompare(b.name)
      );
    });

    const maxPoints = list[0]?.points || 1;
    const withStars = list.map((item) => ({
      ...item,
      stars: Math.max(1, Math.min(5, Math.round((item.points / maxPoints) * 4) + 1)),
    }));

    return scope === 'top5' ? withStars.slice(0, 5) : withStars;
  }, [entries, scope, categoryFilter, sortBy]);

  const getRowPresentation = (index: number) => {
    if (index === 0) {
      return {
        containerClass: 'text-[#111111] shadow-dcom-card py-6 sm:py-7 rounded-[14px]',
        style: {
          background: 'linear-gradient(95deg, #ffc845 0%, #ffd56b 100%)',
        },
        rankClass: 'text-[28px] sm:text-[34px] text-[#111111]',
        nameClass: 'text-[20px] sm:text-[24px] text-[#111111]',
        metaClass: 'text-[rgba(0,0,0,0.72)]',
        scoreClass: 'text-[26px] sm:text-[34px] text-[#111111]',
        starFilledClass: 'fill-[#111111] text-[#111111]',
        starEmptyClass: 'text-[rgba(0,0,0,0.24)]',
      };
    }
    if (index === 1) {
      return {
        containerClass: 'text-white py-4 sm:py-5 rounded-[12px]',
        style: {
          background: 'linear-gradient(95deg, #002670 0%, #0057ff 100%)',
        },
        rankClass: 'text-[22px] sm:text-[26px] text-white',
        nameClass: 'text-[17px] sm:text-[19px] text-white',
        metaClass: 'text-white/85',
        scoreClass: 'text-[22px] sm:text-[26px] text-white',
        starFilledClass: 'fill-[#ffc845] text-[#ffc845]',
        starEmptyClass: 'text-white/35',
      };
    }
    if (index === 2) {
      return {
        containerClass: 'text-white py-4 sm:py-5 rounded-[12px]',
        style: {
          background: 'linear-gradient(95deg, #0049d7 0%, #2670ff 100%)',
        },
        rankClass: 'text-[22px] sm:text-[26px] text-white',
        nameClass: 'text-[17px] sm:text-[19px] text-white',
        metaClass: 'text-white/85',
        scoreClass: 'text-[22px] sm:text-[26px] text-white',
        starFilledClass: 'fill-[#d6e4ff] text-[#d6e4ff]',
        starEmptyClass: 'text-white/35',
      };
    }
    if (index === 3) {
      return {
        containerClass: 'text-[#111111] py-4 sm:py-5 rounded-[12px]',
        style: {
          background: 'linear-gradient(95deg, #d8eec8 0%, #c6e8b0 100%)',
        },
        rankClass: 'text-[22px] sm:text-[26px] text-[#111111]',
        nameClass: 'text-[17px] sm:text-[19px] text-[#111111]',
        metaClass: 'text-[rgba(0,0,0,0.68)]',
        scoreClass: 'text-[22px] sm:text-[26px] text-[#111111]',
        starFilledClass: 'fill-[#16a34a] text-[#16a34a]',
        starEmptyClass: 'text-[rgba(0,0,0,0.22)]',
      };
    }
    if (index === 4) {
      return {
        containerClass: 'text-[#111111] py-4 sm:py-5 rounded-[12px] border border-[#d6e4ff]',
        style: {
          background: 'linear-gradient(95deg, #d6e4ff 0%, #ebf2ff 100%)',
        },
        rankClass: 'text-[22px] sm:text-[26px] text-[#002670]',
        nameClass: 'text-[17px] sm:text-[19px] text-[#111111]',
        metaClass: 'text-[rgba(0,0,0,0.64)]',
        scoreClass: 'text-[22px] sm:text-[26px] text-[#0057ff]',
        starFilledClass: 'fill-[#0057ff] text-[#0057ff]',
        starEmptyClass: 'text-[rgba(0,87,255,0.25)]',
      };
    }
    return {
      containerClass:
        'bg-[#f1f4f9] border border-[#d6e4ff] text-[rgba(0,0,0,0.88)] py-4 sm:py-5 rounded-[12px]',
      style: undefined,
      rankClass: 'text-[20px] sm:text-[24px] text-[rgba(0,0,0,0.72)]',
      nameClass: 'text-[16px] sm:text-[18px] text-[rgba(0,0,0,0.88)]',
      metaClass: 'text-[rgba(0,0,0,0.56)]',
      scoreClass: 'text-[20px] sm:text-[24px] text-[#0057ff]',
      starFilledClass: 'fill-[#0057ff] text-[#0057ff]',
      starEmptyClass: 'text-[rgba(0,0,0,0.2)]',
    };
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        variant="entry"
        activePage="leaderboard"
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

      <main className="max-w-[1052px] mx-auto px-6 pt-6 pb-14">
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
          <span className="font-semibold text-[rgba(0,0,0,0.88)]">Leaderboard</span>
        </nav>

        {/* Top Heading + Category Tabs Row (modeled on reference header) */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 pb-4 border-b border-[rgba(0,0,0,0.08)]">
          <h1 className="text-[32px] md:text-[38px] font-bold text-[rgba(0,0,0,0.88)] tracking-tight leading-tight">
            Leaderboard
          </h1>

          <div
            role="tablist"
            aria-label="Filter leaderboard by category"
            className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`text-[13px] sm:text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[rgba(0,0,0,0.88)] underline decoration-[#0057ff] decoration-2 underline-offset-4'
                      : 'text-[rgba(0,0,0,0.44)] hover:text-[rgba(0,0,0,0.88)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Scope & Sort Row */}
        <div className="mt-5 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-5 sm:gap-6 flex-wrap">
            {(
              [
                { id: 'top5', label: 'Top 5' },
                { id: 'all', label: 'All' },
                { id: 'verified', label: 'Verified' },
                { id: 'community', label: 'Community' },
              ] as const
            ).map((item) => {
              const active = scope === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScope(item.id)}
                  className={`text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[rgba(0,0,0,0.88)] underline decoration-[#0057ff] decoration-2 underline-offset-4'
                      : 'text-[rgba(0,0,0,0.44)] hover:text-[rgba(0,0,0,0.88)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-[13px]">
            <span className="text-[rgba(0,0,0,0.48)] font-semibold">Order by:</span>
            <button
              type="button"
              onClick={() => setSortBy('points')}
              className={`font-semibold whitespace-nowrap transition-colors ${
                sortBy === 'points'
                  ? 'text-[#0057ff] underline underline-offset-4'
                  : 'text-[rgba(0,0,0,0.56)] hover:text-[rgba(0,0,0,0.88)]'
              }`}
            >
              Points
            </button>
            <span className="text-[rgba(0,0,0,0.24)]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => setSortBy('contributions')}
              className={`font-semibold whitespace-nowrap transition-colors ${
                sortBy === 'contributions'
                  ? 'text-[#0057ff] underline underline-offset-4'
                  : 'text-[rgba(0,0,0,0.56)] hover:text-[rgba(0,0,0,0.88)]'
              }`}
            >
              Contributions
            </button>
          </div>
        </div>

        {/* Ranked Contributor Banners */}
        {rankedContributors.length > 0 ? (
          <div className="space-y-3.5" aria-label="Contributor rankings">
            {rankedContributors.map((person, index) => {
              const pres = getRowPresentation(index);
              const isExpanded = expandedContributor === person.name;
              const regionsText =
                person.regions.length > 0
                  ? person.regions.slice(0, 2).join(', ')
                  : 'Liberia';

              return (
                <div key={person.name}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedContributor(isExpanded ? null : person.name)
                    }
                    aria-expanded={isExpanded}
                    style={pres.style}
                    className={`w-full px-5 sm:px-8 flex items-center justify-between gap-4 text-left transition-transform hover:translate-x-0.5 ${pres.containerClass}`}
                  >
                    <div className="flex items-center gap-4 sm:gap-7 min-w-0">
                      <span
                        className={`font-bold tabular-nums w-8 sm:w-10 text-center shrink-0 ${pres.rankClass}`}
                      >
                        {index + 1}
                      </span>

                      <div className="min-w-0">
                        <div
                          className={`font-bold leading-snug truncate ${pres.nameClass}`}
                        >
                          {person.name}
                        </div>

                        <div className="mt-1.5 flex items-center flex-wrap gap-x-3 gap-y-1">
                          <span
                            className="inline-flex items-center gap-0.5"
                            aria-label={`${person.stars} out of 5 contributor tier`}
                          >
                            {Array.from({ length: 5 }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className={`w-3.5 h-3.5 ${
                                  starIdx < person.stars
                                    ? pres.starFilledClass
                                    : pres.starEmptyClass
                                }`}
                              />
                            ))}
                          </span>
                          <span className={`text-[13px] font-semibold ${pres.metaClass}`}>
                            {person.contributions}{' '}
                            {person.contributions === 1 ? 'contribution' : 'contributions'}{' '}
                            · {regionsText}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <div
                          className={`font-bold tabular-nums leading-none whitespace-nowrap ${pres.scoreClass}`}
                        >
                          {sortBy === 'contributions'
                            ? `${person.contributions} ${person.contributions === 1 ? 'word' : 'words'}`
                            : `${person.points} pts`}
                        </div>
                        <div className={`text-[12px] font-semibold mt-1 tabular-nums ${pres.metaClass}`}>
                          {sortBy === 'contributions'
                            ? `${person.points} pts`
                            : `${person.contributions} ${person.contributions === 1 ? 'entry' : 'entries'}`}
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        } ${pres.metaClass}`}
                      />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="mt-2 px-5 sm:px-8 py-4 rounded-[12px] bg-[#f5f5f5] border border-[rgba(0,0,0,0.08)]">
                      <div className="text-[12px] font-semibold text-[rgba(0,0,0,0.56)] mb-2">
                        Contributed Koloqua Entries by {person.name}
                      </div>
                      <div className="flex flex-wrap gap-x-5 gap-y-2">
                        {person.entries.map((entry) => (
                          <a
                            key={entry.id}
                            href={`/word/${entry.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectEntry(entry.slug);
                            }}
                            className="text-[14px] font-semibold text-[#0057ff] hover:underline"
                          >
                            {entry.word}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-[16px] bg-[#f5f5f5] p-8 text-center">
            <p className="text-[16px] font-semibold text-[rgba(0,0,0,0.88)]">
              No contributors matched this filter yet.
            </p>
            <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-1">
              Be the first to contribute a word in this category and claim the #1 spot.
            </p>
            <button
              type="button"
              onClick={() => onOpenContribute()}
              className="mt-4 h-[42px] px-5 rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] text-white font-semibold text-[14px] inline-flex items-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Contribute a Word
            </button>
          </div>
        )}

        {/* Contribute Callout Band */}
        <section className="mt-10 rounded-[16px] bg-[#ebf2ff] p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[20px] font-bold text-[rgba(0,0,0,0.88)]">
              Earn Points & Grow KoloMine
            </h2>
            <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-1 max-w-[560px]">
              Every new Koloqua word earns 4 base points, plus up to 3 additional points (7 points total) when you include a pronunciation guide, example sentence, and cultural notes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenContribute()}
            className="h-[44px] px-5 rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] active:bg-[#003eb8] text-white font-semibold text-[14px] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Contribute a Word
          </button>
        </section>
      </main>
    </div>
  );
};
