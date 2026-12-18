import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  MapPin,
  Plus,
  Sparkles,
  Tag,
  UserCheck,
  Volume2,
} from 'lucide-react';
import { KoloquaEntry } from '../types/dictionary';
import { playPronunciation } from '../utils/audio';
import { isSlangEntry, slugifyWord } from '../utils/search';
import { Header } from './Header';

interface WordEntryPageProps {
  entry: KoloquaEntry;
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

type SectionTab = 'definition' | 'cultural-notes' | 'examples' | 'related';

export const WordEntryPage: React.FC<WordEntryPageProps> = ({
  entry,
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
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeTab, setActiveTab] = useState<SectionTab>('definition');
  const [moreOpen, setMoreOpen] = useState(false);

  const allDefinitions = [
    entry.definition,
    ...(entry.additional_definitions || []),
  ];

  const scrollToSection = (id: SectionTab) => {
    setActiveTab(id);
    setMoreOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleRelatedClick = (wordOrSlug: string) => {
    const normalized = slugifyWord(wordOrSlug);
    const found = entries.find(
      (e) =>
        e.slug === wordOrSlug ||
        e.slug === normalized ||
        e.word.toLowerCase() === wordOrSlug.toLowerCase()
    );
    if (found) {
      onSelectEntry(found.slug);
    } else {
      onOpenContribute(wordOrSlug.replace(/-/g, ' '));
    }
  };

  const otherEntries = (slangOnly ? entries.filter(isSlangEntry) : entries)
    .filter((e) => e.slug !== entry.slug)
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      <Header
        variant="entry"
        activePage="entry"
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

      <main className="max-w-[1232px] mx-auto px-6 xl:px-0 pt-[24px] pb-12">
        <div className="mb-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0057ff] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to KoloMine
          </a>
        </div>

        <div className="flex flex-col xl:flex-row items-start gap-[32px]">
          {/* Primary Column (900px on Desktop >= 1280px) */}
          <div className="w-full xl:w-[900px] shrink-0">
            {/* Elevated Headword Hero Card */}
            <section
              aria-label="Word summary"
              className="bg-white rounded-[16px] xl:rounded-[24px] p-[20px] xl:p-[24px] mb-[24px] xl:mb-[32px] shadow-dcom-card min-h-[156px]"
            >
              <div className="flex items-center flex-wrap gap-2 mb-2.5">
                <span className="px-3 py-0.5 rounded-full bg-[#ebf2ff] text-[#0057ff] text-[12px] font-bold capitalize">
                  {entry.category}
                </span>
                {entry.region && (
                  <span className="px-3 py-0.5 rounded-full bg-[#f1f4f9] text-[rgba(0,0,0,0.64)] text-[12px] font-semibold inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {entry.region}
                  </span>
                )}
                {entry.status === 'community' && (
                  <span className="px-3 py-0.5 rounded-full bg-[#f1f9f1] text-[#4db251] text-[12px] font-semibold">
                    Community Added
                  </span>
                )}
              </div>

              <div className="flex items-center flex-wrap gap-3">
                <h1 className="text-[28px] xl:text-[40px] leading-[36px] xl:leading-[48px] font-semibold text-[rgba(0,0,0,0.88)]">
                  {entry.word}
                </h1>

                <button
                  type="button"
                  onClick={() =>
                    playPronunciation(
                      entry,
                      () => setIsSpeaking(true),
                      () => setIsSpeaking(false)
                    )
                  }
                  aria-label={`Listen to pronunciation of ${entry.word}`}
                  className={`w-[24px] h-[24px] rounded-full flex items-center justify-center transition-colors shrink-0 ${
                    isSpeaking
                      ? 'text-[#003eb8] bg-[#ebf2ff]'
                      : 'text-[#0057ff] hover:text-[#0049d7] active:text-[#003eb8]'
                  }`}
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {(entry.pronunciation || entry.ipa) && (
                <div className="mt-1.5 flex items-center flex-wrap gap-x-2.5 gap-y-1">
                  {entry.pronunciation && (
                    <span className="text-[16px] xl:text-[18px] text-[rgba(0,0,0,0.88)]">
                      [ {entry.pronunciation} ]
                    </span>
                  )}
                  {entry.ipa && (
                    <span className="text-[14px] xl:text-[16px] text-[rgba(0,0,0,0.64)]">
                      {entry.ipa}
                    </span>
                  )}
                </div>
              )}

              {entry.alternative_spellings.length > 0 && (
                <div className="mt-2.5 text-[14px] text-[rgba(0,0,0,0.64)]">
                  <span className="font-semibold text-[rgba(0,0,0,0.88)]">
                    Alternative spellings:{' '}
                  </span>
                  {entry.alternative_spellings.join(', ')}
                </div>
              )}
            </section>

            {/* Sticky Secondary Navigation (40px height, top: 68px, 8px radius tabs) */}
            <nav
              aria-label="Entry sections"
              className="sticky top-[68px] z-30 bg-white h-[40px] mb-6 flex items-center justify-between gap-2 border-b border-[rgba(0,0,0,0.08)]"
            >
              {/* Desktop tabs */}
              <div className="hidden sm:flex items-center gap-1">
                {(
                  [
                    { id: 'definition', label: 'Definition' },
                    { id: 'cultural-notes', label: 'Cultural Notes' },
                    { id: 'examples', label: 'Examples' },
                    { id: 'related', label: 'Related' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => scrollToSection(tab.id)}
                    className={`h-[40px] px-[12px] rounded-[8px] font-semibold text-[14px] whitespace-nowrap shrink-0 transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#f1f4f9] text-[rgba(0,0,0,0.88)]'
                        : 'text-[rgba(0,0,0,0.64)] hover:bg-[#f1f4f9] hover:text-[rgba(0,0,0,0.88)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Mobile compact tabs + More dropdown */}
              <div className="flex sm:hidden items-center gap-1 relative">
                <button
                  type="button"
                  onClick={() => scrollToSection('definition')}
                  className={`h-[40px] px-[12px] rounded-[8px] font-semibold text-[14px] whitespace-nowrap ${
                    activeTab === 'definition'
                      ? 'bg-[#f1f4f9] text-[rgba(0,0,0,0.88)]'
                      : 'text-[rgba(0,0,0,0.64)]'
                  }`}
                >
                  Definition
                </button>
                <button
                  type="button"
                  onClick={() => setMoreOpen((o) => !o)}
                  aria-expanded={moreOpen}
                  className="h-[40px] px-[12px] rounded-[8px] font-semibold text-[14px] text-[rgba(0,0,0,0.64)] hover:bg-[#f1f4f9] inline-flex items-center gap-1 whitespace-nowrap"
                >
                  More
                  <ChevronDown className="w-4 h-4" />
                </button>

                {moreOpen && (
                  <div className="absolute left-0 top-[44px] w-[190px] bg-white rounded-[16px] shadow-dcom-card border border-[rgba(0,0,0,0.08)] p-1.5 z-40">
                    <button
                      type="button"
                      onClick={() => scrollToSection('cultural-notes')}
                      className="w-full px-3 py-2 rounded-[10px] text-left text-[14px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#ebf2ff]"
                    >
                      Cultural Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('examples')}
                      className="w-full px-3 py-2 rounded-[10px] text-left text-[14px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#ebf2ff]"
                    >
                      Examples
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('related')}
                      className="w-full px-3 py-2 rounded-[10px] text-left text-[14px] font-semibold text-[rgba(0,0,0,0.88)] hover:bg-[#ebf2ff]"
                    >
                      Related Words
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('related')}
                className="h-[40px] px-3 rounded-[8px] font-semibold text-[14px] text-[#0057ff] hover:bg-[#ebf2ff] whitespace-nowrap shrink-0 transition-colors"
              >
                Related
              </button>
            </nav>

            {/* Section 1: Numbered Definitions */}
            <section
              id="definition"
              className="border-b border-[rgba(0,0,0,0.12)] pb-[24px] xl:pb-[32px] mb-[24px] xl:mb-[32px]"
            >
              <h2 className="text-[24px] font-semibold leading-[32px] text-[rgba(0,0,0,0.88)] mb-[24px] capitalize">
                {entry.part_of_speech}
              </h2>

              <ol className="dcom-definition-list">
                {allDefinitions.map((def, idx) => (
                  <li key={idx} className="dcom-definition-item text-[16px]">
                    <p>{def}</p>
                    {idx === 0 && entry.example && (
                      <div className="mt-3">
                        <div className="dcom-example-quote text-[15px] text-[rgba(0,0,0,0.88)]">
                          “{entry.example}”
                        </div>
                        {entry.example_translation && (
                          <p className="text-[14px] text-[rgba(0,0,0,0.64)] pl-4">
                            Translation: {entry.example_translation}
                          </p>
                        )}
                      </div>
                    )}
                  </li>
                ))}
              </ol>

              {entry.related_words && entry.related_words.length > 0 && (
                <div className="flex items-center flex-wrap gap-[8px] mt-[12px]">
                  <span className="text-[14px] font-bold text-[rgba(0,0,0,0.88)]">
                    Related:
                  </span>
                  {entry.related_words.map((rel) => (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => handleRelatedClick(rel)}
                      className="text-[14px] font-semibold text-[#0057ff] hover:underline"
                    >
                      {rel.replace(/-/g, ' ')}
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Section 2: Examples */}
            <section
              id="examples"
              className="border-b border-[rgba(0,0,0,0.12)] pb-[24px] xl:pb-[32px] mb-[24px] xl:mb-[32px]"
            >
              <h3 className="text-[20px] font-semibold leading-[28px] text-[rgba(0,0,0,0.88)] mb-4">
                Example Sentences
              </h3>

              {entry.example ? (
                <div className="space-y-2">
                  <div className="dcom-example-quote text-[16px] text-[rgba(0,0,0,0.88)]">
                    “{entry.example}”
                  </div>
                  {entry.example_translation && (
                    <p className="text-[15px] text-[rgba(0,0,0,0.64)] pl-4">
                      English meaning: “{entry.example_translation}”
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-[15px] text-[rgba(0,0,0,0.64)]">
                  No example sentence recorded yet for “{entry.word}”.
                </p>
              )}
            </section>

            {/* Section 3: Cultural Notes & Contributor */}
            <section
              id="cultural-notes"
              className="border-b border-[rgba(0,0,0,0.12)] pb-[24px] xl:pb-[32px] mb-[24px] xl:mb-[32px]"
            >
              <h3 className="text-[20px] font-semibold leading-[28px] text-[rgba(0,0,0,0.88)] mb-3">
                Cultural Context & Origin
              </h3>

              <p className="text-[16px] leading-[24px] text-[rgba(0,0,0,0.88)] mb-[20px]">
                {entry.cultural_notes ||
                  `${entry.word} is part of Liberia's living Koloqua vocabulary${
                    entry.region ? `, widely heard in ${entry.region}` : ''
                  }.`}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-[14px] text-[rgba(0,0,0,0.64)]">
                <span className="inline-flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-[#0057ff]" />
                  <span>
                    Contributed by{' '}
                    <strong className="text-[rgba(0,0,0,0.88)]">
                      {entry.contributor}
                    </strong>
                  </span>
                </span>
                {entry.region && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#0057ff]" />
                    <span>Region: {entry.region}</span>
                  </span>
                )}
              </div>
            </section>

            {/* Section 4: Related Words & Tags Chips */}
            <section id="related">
              <h3 className="text-[20px] font-semibold leading-[28px] text-[rgba(0,0,0,0.88)] mb-4">
                Related Words & Tags
              </h3>

              <div className="flex flex-wrap gap-[8px]">
                {(entry.related_words || []).map((rel) => {
                  const exists = entries.some(
                    (e) =>
                      e.slug === rel ||
                      e.slug === slugifyWord(rel) ||
                      e.word.toLowerCase() === rel.toLowerCase()
                  );
                  return (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => handleRelatedClick(rel)}
                      className="bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#0057ff] hover:bg-[#ebf2ff] hover:text-[#0057ff] rounded-[8px] px-[12px] py-[8px] font-semibold text-[14px] text-[rgba(0,0,0,0.88)] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{rel.replace(/-/g, ' ')}</span>
                      {!exists && (
                        <Plus className="w-3.5 h-3.5 text-[#0057ff]" />
                      )}
                    </button>
                  );
                })}

                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#f1f4f9] rounded-[8px] px-[12px] py-[8px] font-semibold text-[13px] text-[rgba(0,0,0,0.64)] inline-flex items-center gap-1.5"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Secondary Rail (300px, Desktop >= 1280px only) */}
          <aside
            aria-label="Dictionary lists and contributions"
            className="hidden xl:block w-[300px] shrink-0 space-y-6"
          >
            <div className="rounded-[16px] bg-[#ebf2ff] p-5">
              <div className="flex items-center gap-2 text-[#0057ff] font-bold text-[13px] mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Community Dictionary</span>
              </div>
              <h3 className="text-[18px] font-bold text-[rgba(0,0,0,0.88)]">
                Add Another Koloqua Word
              </h3>
              <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-1">
                Help preserve regional expressions from Montserrado, Bong, Maryland, and every county.
              </p>
              <button
                type="button"
                onClick={() => onOpenContribute()}
                className="mt-4 w-full h-[40px] rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] text-white font-semibold text-[14px] inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Contribute a Word
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="text-[16px] font-bold text-[rgba(0,0,0,0.88)]">
                More Koloqua Vocabulary
              </h3>

              <div className="space-y-[16px]">
                {otherEntries.map((item) => (
                  <a
                    key={item.id}
                    href={`/word/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectEntry(item.slug);
                    }}
                    className="block rounded-[16px] border border-[#d6e4ff] hover:border-[#7aa7ff] p-[16px] bg-white transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[16px] text-[#0057ff]">
                        {item.word}
                      </span>
                      <span className="text-[12px] font-semibold text-[rgba(0,0,0,0.48)]">
                        {item.part_of_speech}
                      </span>
                    </div>
                    <p className="text-[13px] text-[rgba(0,0,0,0.64)] mt-1 line-clamp-2">
                      {item.definition}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};
