/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Plus } from 'lucide-react';
import { ArticleModal } from './components/ArticleModal';
import { ContributeModal } from './components/ContributeModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Homepage } from './components/Homepage';
import { NavDrawer } from './components/NavDrawer';
import { WordEntryPage } from './components/WordEntryPage';
import { WordGameModal } from './components/WordGameModal';
import { WordOfTheDayBanner } from './components/WordOfTheDayBanner';
import { KOLOQUA_ENTRIES } from './data/koloquaData';
import { FeaturedArticle, KoloquaEntry, WordGame } from './types/dictionary';

const STORAGE_KEY = 'koloqua_community_entries_v1';

function parseSlugFromPath(pathname: string): string | null {
  const wordMatch = pathname.match(/^\/word\/([^/]+)\/?$/i);
  if (wordMatch) return decodeURIComponent(wordMatch[1]);
  const browseMatch = pathname.match(/^\/browse\/([^/]+)\/?$/i);
  if (browseMatch) return decodeURIComponent(browseMatch[1]);
  return null;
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
  const [currentSlug, setCurrentSlug] = useState<string | null>(() =>
    parseSlugFromPath(window.location.pathname)
  );
  const [slangOnly, setSlangOnly] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeGame, setActiveGame] = useState<WordGame | null>(null);
  const [activeArticle, setActiveArticle] = useState<FeaturedArticle | null>(null);
  const [contributeOpen, setContributeOpen] = useState(false);
  const [contributePrefill, setContributePrefill] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentSlug(parseSlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateHome = useCallback(() => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setCurrentSlug(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToEntry = useCallback((slug: string) => {
    const nextPath = `/word/${encodeURIComponent(slug)}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setCurrentSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (currentSlug !== null) {
        window.history.pushState({}, '', '/');
        setCurrentSlug(null);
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
    [currentSlug]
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

  const activeEntry = currentSlug
    ? entries.find((e) => e.slug.toLowerCase() === currentSlug.toLowerCase())
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="flex-1">
        {currentSlug === null ? (
          <Homepage
            entries={entries}
            slangOnly={slangOnly}
            onToggleSlang={() => setSlangOnly((s) => !s)}
            onOpenDrawer={() => setDrawerOpen(true)}
            onGoHome={navigateHome}
            onSelectEntry={navigateToEntry}
            onNavigateSection={navigateToSection}
            onOpenGame={setActiveGame}
            onOpenArticle={setActiveArticle}
            onOpenContribute={handleOpenContribute}
          />
        ) : activeEntry ? (
          <WordEntryPage
            entry={activeEntry}
            entries={entries}
            slangOnly={slangOnly}
            onToggleSlang={() => setSlangOnly((s) => !s)}
            onOpenDrawer={() => setDrawerOpen(true)}
            onGoHome={navigateHome}
            onSelectEntry={navigateToEntry}
            onNavigateSection={navigateToSection}
            onOpenContribute={handleOpenContribute}
          />
        ) : (
          <div className="min-h-[70vh] bg-white">
            <Header
              variant="entry"
              entries={entries}
              slangOnly={slangOnly}
              onToggleSlang={() => setSlangOnly((s) => !s)}
              onOpenDrawer={() => setDrawerOpen(true)}
              onGoHome={navigateHome}
              onSelectEntry={navigateToEntry}
              onNavigateSection={navigateToSection}
              onOpenContribute={handleOpenContribute}
            />
            <div className="max-w-[672px] mx-auto px-6 py-16 text-center space-y-4">
              <h1 className="text-[28px] font-bold text-[rgba(0,0,0,0.88)]">
                “{currentSlug.replace(/-/g, ' ')}” isn’t in the dictionary yet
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
                    handleOpenContribute(currentSlug.replace(/-/g, ' '))
                  }
                  className="h-[44px] px-5 rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] text-white font-semibold text-[14px] inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Contribute “{currentSlug.replace(/-/g, ' ')}”
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <WordOfTheDayBanner
        entry={entries.find((e) => e.slug === 'gbelleh') || entries[0]}
        isEntryPage={Boolean(activeEntry)}
        onSelectEntry={navigateToEntry}
      />

      <Footer
        entries={entries}
        onGoHome={navigateHome}
        onSelectEntry={navigateToEntry}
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
    </div>
  );
}
