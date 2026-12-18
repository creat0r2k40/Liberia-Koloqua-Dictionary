import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ChevronRight, Gamepad2, Sparkles } from 'lucide-react';
import { FEATURED_ARTICLES } from '../data/koloquaData';
import { FeaturedArticle, KoloquaEntry } from '../types/dictionary';
import { Header } from './Header';

interface FeaturedPageProps {
  entries: KoloquaEntry[];
  slangOnly: boolean;
  onOpenDrawer: () => void;
  onGoHome: () => void;
  onSelectEntry: (slug: string) => void;
  onOpenFeatured: () => void;
  onSelectArticle: (articleId: string) => void;
  onOpenGames: () => void;
  onOpenLeaderboard: () => void;
  onOpenAbout: () => void;
  onOpenContribute: (prefill?: string) => void;
}

export const FeaturedPage: React.FC<FeaturedPageProps> = ({
  entries,
  slangOnly,
  onOpenDrawer,
  onGoHome,
  onSelectEntry,
  onOpenFeatured,
  onSelectArticle,
  onOpenGames,
  onOpenLeaderboard,
  onOpenAbout,
  onOpenContribute,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(FEATURED_ARTICLES.map((a) => a.categoryLabel))
    );
    return ['All', ...unique];
  }, []);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return FEATURED_ARTICLES;
    return FEATURED_ARTICLES.filter(
      (a) => a.categoryLabel === selectedCategory
    );
  }, [selectedCategory]);

  const leadArticle: FeaturedArticle = filteredArticles[0] || FEATURED_ARTICLES[0];
  const gridArticles = filteredArticles.slice(1);
  const editorsPicks = FEATURED_ARTICLES.slice(0, 4);
  const wotdEntry = entries.find((e) => e.slug === 'gbelleh') || entries[0];

  return (
    <div className="min-h-screen bg-white">
      <Header
        variant="entry"
        activePage="featured"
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
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-[13px] text-[rgba(0,0,0,0.64)]">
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
          <span className="font-semibold text-[rgba(0,0,0,0.88)]">Featured</span>
        </nav>

        {/* Editorial Header */}
        <div className="border-b border-[rgba(0,0,0,0.12)] pb-6 mb-6">
          <h1 className="text-[32px] md:text-[40px] font-bold text-[rgba(0,0,0,0.88)] tracking-tight leading-tight">
            Featured Word Stories & Culture
          </h1>
          <p className="mt-2 text-[16px] md:text-[18px] text-[rgba(0,0,0,0.64)] max-w-[720px]">
            Explore the origins, everyday humor, and county traditions behind Liberia’s living Koloqua vocabulary.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`h-[38px] px-4 rounded-[8px] text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#0057ff] text-white'
                      : 'bg-[#f1f4f9] text-[rgba(0,0,0,0.72)] hover:bg-[#ebf2ff] hover:text-[#0057ff]'
                  }`}
                >
                  {cat === 'All' ? 'All Featured' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dictionary.com /e/ Top 2-Column Spotlight Split */}
        <section aria-label="Featured spotlight" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Left: Lead Hero Article */}
          <div className="lg:col-span-8">
            <a
              href={`/featured/${leadArticle.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectArticle(leadArticle.id);
              }}
              className="group block rounded-[16px] overflow-hidden bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#7aa7ff] hover:shadow-dcom-card transition-all"
            >
              <div
                className="h-[220px] sm:h-[260px] p-6 sm:p-8 flex flex-col justify-between text-white relative overflow-hidden"
                style={{
                  background: `linear-gradient(115deg, #002670 0%, ${leadArticle.accentColor} 100%)`,
                }}
              >
                <svg
                  aria-hidden="true"
                  className="absolute right-6 bottom-4 w-48 h-48 opacity-15 pointer-events-none"
                  viewBox="0 0 120 120"
                  fill="none"
                >
                  <circle cx="60" cy="60" r="52" stroke="white" strokeWidth="6" />
                  <circle cx="60" cy="60" r="30" stroke="white" strokeWidth="4" />
                  <path d="M60 8V112M8 60H112" stroke="white" strokeWidth="3" />
                </svg>
                <div className="text-[12px] font-bold uppercase tracking-wider text-white/90">
                  {leadArticle.categoryLabel} · {leadArticle.readTime}
                </div>
                <div className="max-w-[560px] relative z-10">
                  <h2 className="text-[24px] sm:text-[30px] font-bold leading-snug text-balance">
                    {leadArticle.title}
                  </h2>
                </div>
              </div>

              <div className="p-6">
                <p className="text-[16px] text-[rgba(0,0,0,0.72)] leading-relaxed">
                  {leadArticle.excerpt}
                </p>
                <div className="mt-4 pt-4 border-t border-[rgba(0,0,0,0.08)] flex items-center justify-between text-[13px] text-[rgba(0,0,0,0.56)]">
                  <span>
                    By <strong className="text-[rgba(0,0,0,0.88)]">{leadArticle.author || 'KoloMine Editorial'}</strong>
                    {leadArticle.publishedDate ? ` · ${leadArticle.publishedDate}` : ''}
                  </span>
                  <span className="font-semibold text-[#0057ff] inline-flex items-center gap-1 group-hover:underline">
                    Read article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </a>
          </div>

          {/* Right: Editor's Picks & Word of the Day Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[16px] border border-[rgba(0,0,0,0.12)] p-5 bg-white">
              <h2 className="text-[18px] font-bold text-[rgba(0,0,0,0.88)] mb-3">
                Most Popular Stories
              </h2>
              <ul className="divide-y divide-[rgba(0,0,0,0.08)]">
                {editorsPicks.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`/featured/${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(item.id);
                      }}
                      className="block py-3 group"
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wide text-[#0057ff]">
                        {item.categoryLabel} · {item.readTime}
                      </div>
                      <div className="text-[15px] font-semibold text-[rgba(0,0,0,0.88)] group-hover:text-[#0057ff] leading-snug mt-1 transition-colors">
                        {item.title}
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[16px] bg-[#ebf2ff] p-5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f1f9f1] text-[#4db251] text-[11px] font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Word of the Day
              </div>
              <h3 className="text-[20px] font-bold text-[rgba(0,0,0,0.88)]">
                {wotdEntry.word}
              </h3>
              <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-1 line-clamp-2">
                {wotdEntry.definition}
              </p>
              <button
                type="button"
                onClick={() => onSelectEntry(wotdEntry.slug)}
                className="mt-3 text-[14px] font-semibold text-[#0057ff] hover:underline inline-flex items-center gap-1"
              >
                Explore definition <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </section>

        {/* All Editorial Stories Grid */}
        <section aria-labelledby="more-stories-heading">
          <div className="flex items-center justify-between mb-5">
            <h2
              id="more-stories-heading"
              className="text-[24px] font-bold text-[rgba(0,0,0,0.88)]"
            >
              {selectedCategory === 'All' ? 'More Word Stories & Guides' : selectedCategory}
            </h2>
            <span className="text-[13px] font-semibold text-[rgba(0,0,0,0.48)] tabular-nums">
              {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(gridArticles.length > 0 ? gridArticles : filteredArticles).map((article) => (
              <a
                key={article.id}
                href={`/featured/${article.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectArticle(article.id);
                }}
                className="group rounded-[16px] overflow-hidden bg-white border border-[rgba(0,0,0,0.12)] hover:border-[#7aa7ff] hover:shadow-dcom-card flex flex-col transition-all"
              >
                <div
                  className="h-[120px] p-5 flex flex-col justify-between text-white"
                  style={{ backgroundColor: article.accentColor }}
                >
                  <BookOpen className="w-5 h-5 opacity-90" />
                  <span className="text-[12px] font-bold uppercase tracking-wide">
                    {article.categoryLabel}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[12px] font-semibold text-[rgba(0,0,0,0.48)] mb-1">
                      {article.readTime}
                      {article.publishedDate ? ` · ${article.publishedDate}` : ''}
                    </div>
                    <h3 className="text-[18px] font-bold text-[rgba(0,0,0,0.88)] group-hover:text-[#0057ff] leading-snug transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-2 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[rgba(0,0,0,0.06)] flex items-center justify-between text-[13px]">
                    <span className="text-[rgba(0,0,0,0.56)] truncate">
                      {article.author || 'KoloMine Editorial'}
                    </span>
                    <span className="font-semibold text-[#0057ff] shrink-0">
                      Read →
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Interactive Games Promo Band */}
        <section className="mt-12 rounded-[16px] bg-[#ebf2ff] p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-[12px] bg-[#0057ff] text-white flex items-center justify-center shrink-0">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[rgba(0,0,0,0.88)]">
                Test Your Koloqua Vocabulary
              </h2>
              <p className="text-[14px] text-[rgba(0,0,0,0.64)] mt-0.5">
                Put what you read into practice with 9 Words, WordFork, Daily Quiz, and Koloqua Hurdle.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenGames}
            className="h-[42px] px-5 rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] text-white font-semibold text-[14px] whitespace-nowrap shrink-0 transition-colors"
          >
            Play Word Games
          </button>
        </section>
      </main>
    </div>
  );
};
