import React from 'react';
import { ArrowRight, BookOpen, ChevronRight, Globe, Plus, Users } from 'lucide-react';
import { KoloquaEntry } from '../types/dictionary';
import { Header } from './Header';

interface AboutPageProps {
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

export const AboutPage: React.FC<AboutPageProps> = ({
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
  const uniqueRegions = new Set(
    entries.map((e) => e.region).filter((r): r is string => Boolean(r && r.trim()))
  );
  const communityCount = entries.filter((e) => e.status === 'community').length;

  return (
    <div className="min-h-screen bg-white">
      <Header
        variant="entry"
        activePage="about"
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
          <span className="font-semibold text-[rgba(0,0,0,0.88)]">About</span>
        </nav>

        <div className="flex flex-col xl:flex-row items-start gap-[32px]">
          {/* Primary Content Column */}
          <div className="w-full xl:w-[820px] shrink-0 space-y-8">
            <header className="border-b border-[rgba(0,0,0,0.12)] pb-6">
              <h1 className="text-[32px] md:text-[40px] font-bold text-[rgba(0,0,0,0.88)] tracking-tight leading-tight">
                About KoloMine
              </h1>
              <p className="mt-3 text-[18px] text-[rgba(0,0,0,0.64)] leading-relaxed">
                Liberia’s living digital reference for Koloqua—documenting everyday words, regional expressions, street slang, proverbs, and cultural stories.
              </p>
            </header>

            <section className="space-y-3">
              <h2 className="text-[24px] font-bold text-[rgba(0,0,0,0.88)]">
                Our Mission
              </h2>
              <p className="text-[16px] leading-[1.7] text-[rgba(0,0,0,0.84)]">
                Koloqua is the shared heartbeat of Liberian daily conversations—bridging communities from Monrovia and Montserrado to Bong, Maryland, Nimba, Lofa, Bomi, Margibi, Grand Kru, Grand Cape Mount, Grand Bassa and etc. Yet for generations, many of its most vivid expressions lived almost entirely in spoken form.
              </p>
              <p className="text-[16px] leading-[1.7] text-[rgba(0,0,0,0.84)]">
                KoloMine documents and preserves these words with clear definitions, phonetic pronunciation guides, IPA transcriptions, alternative spellings, and real conversational examples so speakers everywhere—at home, across the diaspora and the rest of the world—can explore, learn, and contribute.
              </p>
            </section>

            {/* Live Dictionary Snapshot */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-[16px] bg-[#ebf2ff] p-5">
                <BookOpen className="w-5 h-5 text-[#0057ff] mb-2" />
                <div className="text-[28px] font-bold text-[rgba(0,0,0,0.88)] tabular-nums">
                  {entries.length}
                </div>
                <div className="text-[13px] font-semibold text-[rgba(0,0,0,0.64)]">
                  Live Dictionary Entries
                </div>
              </div>

              <div className="rounded-[16px] bg-[#ebf2ff] p-5">
                <Globe className="w-5 h-5 text-[#0057ff] mb-2" />
                <div className="text-[28px] font-bold text-[rgba(0,0,0,0.88)] tabular-nums">
                  {uniqueRegions.size}
                </div>
                <div className="text-[13px] font-semibold text-[rgba(0,0,0,0.64)]">
                  Counties & Regions Tagged
                </div>
              </div>

              <div className="rounded-[16px] bg-[#ebf2ff] p-5">
                <Users className="w-5 h-5 text-[#0057ff] mb-2" />
                <div className="text-[28px] font-bold text-[rgba(0,0,0,0.88)] tabular-nums">
                  {communityCount}
                </div>
                <div className="text-[13px] font-semibold text-[rgba(0,0,0,0.64)]">
                  Community Additions
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-[24px] font-bold text-[rgba(0,0,0,0.88)]">
                How Entries Are Documented
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-[16px] leading-[1.65] text-[rgba(0,0,0,0.84)]">
                <li>
                  <strong>Pronunciation & Alternative Spellings:</strong> Because Koloqua is primarily spoken, entries record common spelling variations alongside easy-to-read phonetic guides and audio playback.
                </li>
                <li>
                  <strong>Regional Context:</strong> Words note whether they are heard nationwide or rooted in specific counties such as Montserrado, Bong, or Maryland.
                </li>
                <li>
                  <strong>Cultural Notes & Examples:</strong> Every term includes real-world context and English translations so learners grasp both meaning and tone.
                </li>
              </ul>
            </section>

            <section className="rounded-[16px] border border-[#d6e4ff] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-[20px] font-bold text-[rgba(0,0,0,0.88)]">
                  Help Expand the Dictionary
                </h2>
                <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-1">
                  Have a Koloqua word, proverb, or neighborhood phrase from your county? Add it directly to the live catalog.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenContribute()}
                className="h-[44px] px-5 rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] text-white font-semibold text-[14px] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Contribute a Word
              </button>
            </section>
          </div>

          {/* Right Sidebar (300px) */}
          <aside className="w-full xl:w-[300px] shrink-0 space-y-6">
            <div className="rounded-[16px] border border-[rgba(0,0,0,0.12)] p-5 bg-white space-y-3">
              <h3 className="text-[16px] font-bold text-[rgba(0,0,0,0.88)]">
                Explore KoloMine
              </h3>
              <ul className="space-y-2 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectEntry('gbelleh')}
                    className="w-full text-left font-semibold text-[#0057ff] hover:underline flex items-center justify-between py-1"
                  >
                    <span>Word of the Day: Gbelleh</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectEntry('item-13')}
                    className="w-full text-left font-semibold text-[#0057ff] hover:underline flex items-center justify-between py-1"
                  >
                    <span>Word of the Year: Item 13</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenFeatured}
                    className="w-full text-left font-semibold text-[#0057ff] hover:underline flex items-center justify-between py-1"
                  >
                    <span>Featured Articles</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenGames}
                    className="w-full text-left font-semibold text-[#0057ff] hover:underline flex items-center justify-between py-1"
                  >
                    <span>Daily Word Games</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenLeaderboard}
                    className="w-full text-left font-semibold text-[#0057ff] hover:underline flex items-center justify-between py-1"
                  >
                    <span>Contributor Leaderboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};
