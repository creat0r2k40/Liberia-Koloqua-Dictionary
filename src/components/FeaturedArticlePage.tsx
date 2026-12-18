import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  MapPin,
  Volume2,
} from 'lucide-react';
import { FEATURED_ARTICLES, TRENDING_CULTURAL } from '../data/koloquaData';
import { FeaturedArticle, KoloquaEntry } from '../types/dictionary';
import { playPronunciation } from '../utils/audio';
import { Header } from './Header';

interface FeaturedArticlePageProps {
  article: FeaturedArticle;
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

export const FeaturedArticlePage: React.FC<FeaturedArticlePageProps> = ({
  article,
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
  const [isSpeaking, setIsSpeaking] = useState(false);

  const relatedEntry =
    entries.find((e) => e.slug === article.relatedSlug) || entries[0];
  const otherArticles = FEATURED_ARTICLES.filter((a) => a.id !== article.id);
  const authorName = article.author || 'KoloMine Editorial';
  const authorInitial = authorName.charAt(0).toUpperCase();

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
        {/* BreadcrumbList Hierarchy */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center flex-wrap gap-1.5 text-[13px] text-[rgba(0,0,0,0.64)]"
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
          <a
            href="/featured"
            onClick={(e) => {
              e.preventDefault();
              onOpenFeatured();
            }}
            className="hover:text-[#0057ff] hover:underline"
          >
            Featured
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[rgba(0,0,0,0.4)]" />
          <span className="text-[rgba(0,0,0,0.64)]">{article.categoryLabel}</span>
          <ChevronRight className="w-3.5 h-3.5 text-[rgba(0,0,0,0.4)]" />
          <span className="font-semibold text-[rgba(0,0,0,0.88)] truncate max-w-[260px] sm:max-w-none">
            {article.title}
          </span>
        </nav>

        <div className="flex flex-col xl:flex-row items-start gap-[32px]">
          {/* Primary Article Column */}
          <article className="w-full xl:w-[820px] shrink-0">
            {/* Article Header & Author Metadata */}
            <header className="pb-6 border-b border-[rgba(0,0,0,0.12)]">
              <div className="text-[13px] font-bold uppercase tracking-wide text-[#0057ff] mb-2">
                {article.categoryLabel}
              </div>

              <h1 className="text-[30px] md:text-[40px] font-bold leading-[1.18] tracking-tight text-[rgba(0,0,0,0.88)] text-balance">
                {article.title}
              </h1>

              <p className="mt-3 text-[18px] leading-[1.5] text-[rgba(0,0,0,0.64)]">
                {article.excerpt}
              </p>

              <div className="mt-5 flex items-center flex-wrap gap-3 text-[14px] text-[rgba(0,0,0,0.64)]">
                <div className="w-8 h-8 rounded-full bg-[#ebf2ff] text-[#0057ff] font-bold text-[14px] flex items-center justify-center shrink-0">
                  {authorInitial}
                </div>
                <span>
                  By <strong className="text-[rgba(0,0,0,0.88)]">{authorName}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedDate || 'December 2026'}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
            </header>

            {/* Editorial Visual Banner */}
            <div
              className="mt-6 rounded-[16px] p-6 sm:p-8 text-white relative overflow-hidden"
              style={{
                background: `linear-gradient(120deg, #002670 0%, ${article.accentColor} 100%)`,
              }}
            >
              <svg
                aria-hidden="true"
                className="absolute right-4 -bottom-4 w-44 h-44 opacity-15 pointer-events-none"
                viewBox="0 0 120 120"
                fill="none"
              >
                <circle cx="60" cy="60" r="52" stroke="white" strokeWidth="6" />
                <circle cx="60" cy="60" r="30" stroke="white" strokeWidth="4" />
                <path d="M60 8V112M8 60H112" stroke="white" strokeWidth="3" />
              </svg>
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-white/85">
                    Featured Koloqua Word
                  </div>
                  <div className="text-[28px] font-bold mt-0.5">{relatedEntry.word}</div>
                  {relatedEntry.pronunciation && (
                    <div className="text-[15px] text-white/90">
                      [{relatedEntry.pronunciation}] {relatedEntry.ipa || ''}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectEntry(relatedEntry.slug)}
                  className="h-[42px] px-5 rounded-[10px] bg-white text-[#0057ff] hover:bg-[#ebf2ff] font-semibold text-[14px] inline-flex items-center gap-2 shrink-0 self-start sm:self-center transition-colors"
                >
                  Open Dictionary Entry
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Structured Article Body */}
            <div className="mt-8 space-y-6">
              {article.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[17px] leading-[1.7] text-[rgba(0,0,0,0.86)]"
                >
                  {paragraph}
                </p>
              ))}

              {/* Quick Definition Callout Box */}
              <div className="rounded-[16px] bg-[#ebf2ff] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[20px] font-bold text-[#0057ff]">
                      {relatedEntry.word}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        playPronunciation(
                          relatedEntry,
                          () => setIsSpeaking(true),
                          () => setIsSpeaking(false)
                        )
                      }
                      aria-label={`Pronounce ${relatedEntry.word}`}
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        isSpeaking ? 'text-[#003eb8]' : 'text-[#0057ff]'
                      }`}
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                  <span className="text-[13px] font-semibold text-[rgba(0,0,0,0.56)] italic">
                    {relatedEntry.part_of_speech}
                  </span>
                </div>
                <p className="mt-2 text-[15px] text-[rgba(0,0,0,0.86)] leading-relaxed">
                  {relatedEntry.definition}
                </p>
              </div>

              {/* Subheaded Sections (Dictionary.com /e/ style) */}
              {article.sections?.map((sec, idx) => (
                <section key={idx} className="pt-2 space-y-3">
                  <h2 className="text-[24px] font-bold text-[rgba(0,0,0,0.88)] leading-snug">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[17px] leading-[1.7] text-[rgba(0,0,0,0.86)]"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="list-disc pl-6 space-y-1.5 text-[16px] leading-[1.6] text-[rgba(0,0,0,0.82)]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Real Usage Example Quote */}
              {relatedEntry.example && (
                <section className="pt-2">
                  <h3 className="text-[18px] font-bold text-[rgba(0,0,0,0.88)] mb-3">
                    Example in Conversation
                  </h3>
                  <div className="dcom-example-quote text-[16px] text-[rgba(0,0,0,0.88)]">
                    “{relatedEntry.example}”
                  </div>
                  {relatedEntry.example_translation && (
                    <p className="text-[14px] text-[rgba(0,0,0,0.64)] pl-4">
                      Translation: “{relatedEntry.example_translation}”
                    </p>
                  )}
                </section>
              )}
            </div>

            {/* Bottom Related Articles ("You Might Also Like") */}
            <section className="mt-12 pt-8 border-t border-[rgba(0,0,0,0.12)]">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-[22px] font-bold text-[rgba(0,0,0,0.88)]">
                  You Might Also Like
                </h2>
                <button
                  type="button"
                  onClick={onOpenFeatured}
                  className="text-[14px] font-semibold text-[#0057ff] hover:underline inline-flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  All Featured Stories
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {otherArticles.slice(0, 3).map((item) => (
                  <a
                    key={item.id}
                    href={`/featured/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectArticle(item.id);
                    }}
                    className="group rounded-[16px] border border-[rgba(0,0,0,0.12)] hover:border-[#7aa7ff] hover:shadow-dcom-card p-4 bg-white flex flex-col justify-between transition-all"
                  >
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wide text-[#0057ff]">
                        {item.categoryLabel}
                      </div>
                      <h3 className="text-[16px] font-bold text-[rgba(0,0,0,0.88)] group-hover:text-[#0057ff] leading-snug mt-1.5 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <div className="mt-3 text-[12px] text-[rgba(0,0,0,0.48)]">
                      {item.readTime}
                    </div>
                  </a>
                ))}
              </div>
            </section>
          </article>

          {/* Secondary Rail (300px, Desktop >= 1280px) */}
          <aside className="hidden xl:block w-[300px] shrink-0 space-y-6">
            <div className="rounded-[16px] border border-[#d6e4ff] p-5 bg-white shadow-dcom-wotd">
              <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-[#0057ff] mb-1">
                <BookOpen className="w-4 h-4" />
                Dictionary Spotlight
              </div>
              <h3 className="text-[20px] font-bold text-[rgba(0,0,0,0.88)]">
                {relatedEntry.word}
              </h3>
              {relatedEntry.region && (
                <div className="mt-1 text-[12px] text-[rgba(0,0,0,0.48)] inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {relatedEntry.region}
                </div>
              )}
              <p className="mt-2 text-[14px] text-[rgba(0,0,0,0.64)] line-clamp-3">
                {relatedEntry.definition}
              </p>
              <button
                type="button"
                onClick={() => onSelectEntry(relatedEntry.slug)}
                className="mt-4 w-full h-[40px] rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] text-white font-semibold text-[14px] transition-colors"
              >
                See Full Definition
              </button>
            </div>

            <div className="rounded-[16px] border border-[rgba(0,0,0,0.12)] p-5 bg-white">
              <h3 className="text-[16px] font-bold text-[rgba(0,0,0,0.88)] mb-3">
                Trending Words
              </h3>
              <div className="space-y-2.5">
                {TRENDING_CULTURAL.map((item) => (
                  <a
                    key={item.slug}
                    href={`/word/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectEntry(item.slug);
                    }}
                    className="block rounded-[12px] bg-[#ebf2ff] hover:bg-[#d6e4ff] p-3 transition-colors"
                  >
                    <div className="text-[14px] font-bold text-[#0057ff]">
                      {item.word} {item.emojis || ''}
                    </div>
                    <p className="text-[12px] text-[rgba(0,0,0,0.72)] mt-0.5 line-clamp-2">
                      {item.shortMeaning}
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
