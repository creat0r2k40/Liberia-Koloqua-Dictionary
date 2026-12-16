import React, { useEffect } from 'react';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import { FeaturedArticle } from '../types/dictionary';

interface ArticleModalProps {
  article: FeaturedArticle | null;
  onClose: () => void;
  onSelectEntry: (slug: string) => void;
  onOpenArticlePage?: (articleId: string) => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  onSelectEntry,
  onOpenArticlePage,
}) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && article) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[600px] max-h-[90vh] bg-white rounded-[20px] shadow-dcom-card overflow-hidden flex flex-col">
        <div
          className="px-6 py-5 text-white flex items-start justify-between gap-4"
          style={{
            background: `linear-gradient(120deg, #002670 0%, ${article.accentColor} 100%)`,
          }}
        >
          <div>
            <div className="text-[12px] font-semibold opacity-90 mb-1">
              {article.categoryLabel} · {article.readTime}
            </div>
            <h2
              id="article-modal-title"
              className="text-[22px] font-bold leading-snug text-balance"
            >
              {article.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/15 shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <p className="text-[16px] font-semibold text-[rgba(0,0,0,0.88)] leading-relaxed">
            {article.excerpt}
          </p>

          <div className="border-t border-[rgba(0,0,0,0.08)] pt-4 space-y-4">
            {article.body.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[16px] text-[rgba(0,0,0,0.78)] leading-[1.65]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-4 border-t border-[rgba(0,0,0,0.12)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[14px] text-[rgba(0,0,0,0.64)]">
              <BookOpen className="w-4 h-4 text-[#0057ff]" />
              <span>Featured in this story</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {onOpenArticlePage && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenArticlePage(article.id);
                  }}
                  className="h-[42px] px-4 rounded-[10px] border border-[#0057ff] text-[#0057ff] hover:bg-[#ebf2ff] font-semibold text-[14px] inline-flex items-center justify-center transition-colors"
                >
                  Full Article Page
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectEntry(article.relatedSlug);
                }}
                className="h-[42px] px-5 rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] text-white font-semibold text-[14px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                Explore Entry
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
