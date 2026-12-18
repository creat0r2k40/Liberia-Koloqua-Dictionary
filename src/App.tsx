/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Plus } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { ArticleModal } from './components/ArticleModal';
import { ContributeModal } from './components/ContributeModal';
import { FeaturedArticlePage } from './components/FeaturedArticlePage';
import { FeaturedPage } from './components/FeaturedPage';
import { Footer } from './components/Footer';
import { GamesPage } from './components/GamesPage';
import { Header } from './components/Header';
import { Homepage } from './components/Homepage';
import { LeaderboardPage } from './components/LeaderboardPage';
import { NavDrawer } from './components/NavDrawer';
import { WordEntryPage } from './components/WordEntryPage';
import { WordGameModal } from './components/WordGameModal';
import { WordOfTheDayBanner } from './components/WordOfTheDayBanner';
import { WordOfTheDayModal } from './components/WordOfTheDayModal';
import { FEATURED_ARTICLES, KOLOQUA_ENTRIES } from './data/koloquaData';
import { FeaturedArticle, KoloquaEntry, WordGame } from './types/dictionary';

const STORAGE_KEY = 'koloqua_community_entries_v1';

type AppRoute =
  | { type: 'home' }
  | { type: 'word'; slug: string }
  | { type: 'featured' }
  | { type: 'featured-article'; id: string }
  | { type: 'games' }
  | { type: 'leaderboard' }
  | { type: 'about' };

function parseRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/featured') return { type: 'featured' };
  const articleMatch = clean.match(/^\/featured\/([^/]+)$/i);
  if (articleMatch) {
    return { type: 'featured-article', id: decodeURIComponent(articleMatch[1]) };
  }
  if (clean === '/games') return { type: 'games' };
  if (clean === '/leaderboard') return { type: 'leaderboard' };
  if (clean === '/about') return { type: 'about' };

  const wordMatch = clean.match(/^\/word\/([^/]+)$/i);
  if (wordMatch) return { type: 'word', slug: decodeURIComponent(wordMatch[1]) };
  const browseMatch = clean.match(/^\/browse\/([^/]+)$/i);
  if (browseMatch) return { type: 'word', slug: decodeURIComponent(browseMatch[1]) };

  return { type: 'home' };
}

function loadInitialEntries(): KoloquaEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const community = JSON.parse(raw) as KoloquaEntry[];
      if (Array.isArray(community) && community.length > 0) {
        const baseSlugs = new Set(KOLOQUA_ENTRIES.map((e) => e.slug));
        const uniqueCommunity = community.filter((e) => !baseSlugs.has(e.slug));
        return [...uniqueCommunity, ...KOLOQUA_ENTRIES];
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return KOLOQUA_ENTRIES;
}

export default function App() {
  const [entries, setEntries] = useState<KoloquaEntry[]>(loadInitialEntries);
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRouteFromPath(window.location.pathname)
  );
  const [slangOnly, setSlangOnly] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeGame, setActiveGame] = useState<WordGame | null>(null);
  const [activeArticle, setActiveArticle] = useState<FeaturedArticle | null>(null);
  const [contributeOpen, setContributeOpen] = useState(false);
  const [contributePrefill, setContributePrefill] = useState('');
  const [wotdModalOpen, setWotdModalOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const pushRoute = useCallback((path: string, nextRoute: AppRoute) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHome = useCallback(() => {
    pushRoute('/', { type: 'home' });
  }, [pushRoute]);

  const navigateToEntry = useCallback(
    (slug: string) => {
      pushRoute(`/word/${encodeURIComponent(slug)}`, { type: 'word', slug });
    },
    [pushRoute]
  );

  const navigateToFeatured = useCallback(() => {
    pushRoute('/featured', { type: 'featured' });
  }, [pushRoute]);

  const navigateToArticle = useCallback(
    (id: string) => {
      pushRoute(`/featured/${encodeURIComponent(id)}`, {
        type: 'featured-article',
        id,
      });
    },
    [pushRoute]
  );

  const navigateToGames = useCallback(() => {
    pushRoute('/games', { type: 'games' });
  }, [pushRoute]);

  const navigateToLeaderboard = useCallback(() => {
    pushRoute('/leaderboard', { type: 'leaderboard' });
  }, [pushRoute]);

  const navigateToAbout = useCallback(() => {
    pushRoute('/about', { type: 'about' });
  }, [pushRoute]);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (route.type !== 'home') {
        window.history.pushState({}, '', '/');
        setRoute({ type: 'home' });
        setTimeout(() => {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [route.type]
  );

  const handleOpenContribute = useCallback((prefill = '') => {
    setContributePrefill(prefill);
    setContributeOpen(true);
  }, []);

  const handleAddEntry = useCallback(
    (newEntry: KoloquaEntry) => {
      setEntries((prev) => {
        const updated = [newEntry, ...prev];
        try {
          const communityOnly = updated.filter((e) => e.status === 'community');
          localStorage.setItem(STORAGE_KEY, JSON.stringify(communityOnly));
        } catch {
          // Ignore storage write errors
        }
        return updated;
      });
      setContributeOpen(false);
      setContributePrefill('');
      navigateToEntry(newEntry.slug);
    },
    [navigateToEntry]
  );

  const activeEntry =
    route.type === 'word'
      ? entries.find((e) => e.slug.toLowerCase() === route.slug.toLowerCase())
      : null;

  const activeFeaturedArticle =
    route.type === 'featured-article'
      ? FEATURED_ARTICLES.find((a) => a.id === route.id) || FEATURED_ARTICLES[0]
      : null;

  const wotdEntry = entries.find((e) => e.slug === 'gbelleh') || entries[0];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="flex-1">
        {route.type === 'home' && (
          <Homepage
            entries={entries}
            slangOnly={slangOnly}
            onToggleSlang={() => setSlangOnly((s) => !s)}
            onOpenDrawer={() => setDrawerOpen(true)}
            onGoHome={navigateHome}
            onSelectEntry={navigateToEntry}
            onOpenFeatured={navigateToFeatured}
            onOpenGames={navigateToGames}
            onOpenLeaderboard={navigateToLeaderboard}
            onOpenAbout={navigateToAbout}
            onOpenGame={setActiveGame}
            onOpenArticle={setActiveArticle}
            onOpenContribute={handleOpenContribute}
            onOpenWotdModal={() => setWotdModalOpen(true)}
          />
        )}

        {route.type === 'featured' && (
          <FeaturedPage
            entries={entries}
            slangOnly={slangOnly}
            onOpenDrawer={() => setDrawerOpen(true)}
            onGoHome={navigateHome}
            onSelectEntry={navigateToEntry}
            onOpenFeatured={navigateToFeatured}
            onSelectArticle={navigateToArticle}
            onOpenGames={navigateToGames}
            onOpenLeaderboard={navigateToLeaderboard}
            onOpenAbout={navigateToAbout}
            onOpenContribute={handleOpenContribute}
          />
        )}

        {route.type === 'featured-article' && activeFeaturedArticle && (
          <FeaturedArticlePage
            article={activeFeaturedArticle}
            entries={entries}
            slangOnly={slangOnly}
            onOpenDrawer={() => setDrawerOpen(true)}
            onGoHome={navigateHome}
            onSelectEntry={navigateToEntry}
            onOpenFeatured={navigateToFeatured}
            onSelectArticle={navigateToArticle}
            onOpenGames={navigateToGames}
            onOpenLeaderboard={navigateToLeaderboard}
            onOpenAbout={navigateToAbout}
            onOpenContribute={handleOpenContribute}
          />
        )}

        {route.type === 'games' && (
          <GamesPage
            entries={entries}
            slangOnly={slangOnly}
            onOpenDrawer={() => setDrawerOpen(true)}
            onGoHome={navigateHome}
            onSelectEntry={navigateToEntry}
            onOpenFeatured={navigateToFeatured}
            onOpenGames={navigateToGames}
            onOpenLeaderboard={navigateToLeaderboard}
            onOpenAbout={navigateToAbout}
            onOpenGame={setActiveGame}
            onOpenContribute={handleOpenContribute}
          />
        )}

        {route.type === 'leaderboard' && (
          <LeaderboardPage
            entries={entries}
            slangOnly={slangOnly}
            onOpenDrawer={() => setDrawerOpen(true)}
            onGoHome={navigateHome}
            onSelectEntry={navigateToEntry}
            onOpenFeatured={navigateToFeatured}
            onOpenGames={navigateToGames}
            onOpenLeaderboard={navigateToLeaderboard}
            onOpenAbout={navigateToAbout}
            onOpenContribute={handleOpenContribute}
          />
        )}

        {route.type === 'about' && (
          <AboutPage
            entries={entries}
            slangOnly={slangOnly}
            onOpenDrawer={() => setDrawerOpen(true)}
            onGoHome={navigateHome}
            onSelectEntry={navigateToEntry}
            onOpenFeatured={navigateToFeatured}
            onOpenGames={navigateToGames}
            onOpenLeaderboard={navigateToLeaderboard}
            onOpenAbout={navigateToAbout}
            onOpenContribute={handleOpenContribute}
          />
        )}

        {route.type === 'word' &&
          (activeEntry ? (
            <WordEntryPage
              entry={activeEntry}
              entries={entries}
              slangOnly={slangOnly}
              onOpenDrawer={() => setDrawerOpen(true)}
              onGoHome={navigateHome}
              onSelectEntry={navigateToEntry}
              onOpenFeatured={navigateToFeatured}
              onOpenGames={navigateToGames}
              onOpenLeaderboard={navigateToLeaderboard}
              onOpenAbout={navigateToAbout}
              onOpenContribute={handleOpenContribute}
            />
          ) : (
            <div className="min-h-[70vh] bg-white">
              <Header
                variant="entry"
                activePage="entry"
                entries={entries}
                slangOnly={slangOnly}
                onOpenDrawer={() => setDrawerOpen(true)}
                onGoHome={navigateHome}
                onSelectEntry={navigateToEntry}
                onOpenFeatured={navigateToFeatured}
                onOpenGames={navigateToGames}
                onOpenLeaderboard={navigateToLeaderboard}
                onOpenAbout={navigateToAbout}
                onOpenContribute={handleOpenContribute}
              />
              <div className="max-w-[672px] mx-auto px-6 py-16 text-center space-y-4">
                <h1 className="text-[28px] font-bold text-[rgba(0,0,0,0.88)]">
                  “{route.slug.replace(/-/g, ' ')}” isn’t in the dictionary yet
                </h1>
                <p className="text-[16px] text-[rgba(0,0,0,0.64)]">
                  Help the community document this Koloqua word or return to the homepage to browse verified entries.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={navigateHome}
                    className="h-[44px] px-5 rounded-[10px] border border-[rgba(0,0,0,0.16)] font-semibold text-[14px] inline-flex items-center gap-2 hover:bg-[#f1f4f9]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleOpenContribute(route.slug.replace(/-/g, ' '))
                    }
                    className="h-[44px] px-5 rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] text-white font-semibold text-[14px] inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Contribute “{route.slug.replace(/-/g, ' ')}”
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>

      <WordOfTheDayBanner
        entry={wotdEntry}
        isEntryPage={route.type !== 'home'}
        onSelectEntry={navigateToEntry}
        onOpenWotdModal={() => setWotdModalOpen(true)}
      />

      <Footer
        entries={entries}
        onGoHome={navigateHome}
        onSelectEntry={navigateToEntry}
        onOpenFeatured={navigateToFeatured}
        onOpenGames={navigateToGames}
        onOpenLeaderboard={navigateToLeaderboard}
        onOpenAbout={navigateToAbout}
        onNavigateSection={navigateToSection}
        onOpenContribute={() => handleOpenContribute()}
      />

      <NavDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        entries={entries}
        slangOnly={slangOnly}
        onToggleSlang={() => setSlangOnly((s) => !s)}
        onGoHome={navigateHome}
        onSelectEntry={navigateToEntry}
        onOpenFeatured={navigateToFeatured}
        onOpenGames={navigateToGames}
        onOpenLeaderboard={navigateToLeaderboard}
        onOpenAbout={navigateToAbout}
        onNavigateSection={navigateToSection}
        onOpenContribute={() => handleOpenContribute()}
      />

      <WordGameModal
        game={activeGame}
        entries={entries}
        onClose={() => setActiveGame(null)}
        onSelectEntry={navigateToEntry}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onSelectEntry={navigateToEntry}
        onOpenArticlePage={navigateToArticle}
      />

      <ContributeModal
        isOpen={contributeOpen}
        prefillWord={contributePrefill}
        existingSlugs={entries.map((e) => e.slug)}
        onClose={() => {
          setContributeOpen(false);
          setContributePrefill('');
        }}
        onAddEntry={handleAddEntry}
      />

      <WordOfTheDayModal
        isOpen={wotdModalOpen}
        entry={wotdEntry}
        onClose={() => setWotdModalOpen(false)}
        onSelectEntry={navigateToEntry}
      />
    </div>
  );
}
