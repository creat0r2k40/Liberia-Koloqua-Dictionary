import React from 'react';
import {
  BookOpen,
  Library,
  MessageSquareQuote,
  ScrollText,
  Users,
} from 'lucide-react';
import { KoloquaCategory, KoloquaEntry } from '../types/dictionary';

interface CommunityProofStripProps {
  entries: KoloquaEntry[];
  activeCategory: KoloquaCategory | 'all';
  onSelectCategory: (category: KoloquaCategory | 'all') => void;
}

export const CommunityProofStrip: React.FC<CommunityProofStripProps> = ({
  entries,
  activeCategory,
  onSelectCategory,
}) => {
  const totalEntries = entries.length;
  const wordsCount = entries.filter((e) => e.category === 'word').length;
  const expressionsCount = entries.filter((e) => e.category === 'expression').length;
  const proverbsCount = entries.filter((e) => e.category === 'proverb').length;
  const contributorsCount = new Set(
    entries.map((e) => e.contributor.trim()).filter(Boolean)
  ).size;

  const stats: Array<{
    key: KoloquaCategory | 'all' | 'contributors';
    count: number;
    label: string;
    filterValue?: KoloquaCategory | 'all';
    icon: React.ReactNode;
  }> = [
    {
      key: 'all',
      count: totalEntries,
      label: totalEntries === 1 ? 'Entry' : 'Entries',
      filterValue: 'all',
      icon: <Library className="w-[18px] h-[18px]" aria-hidden="true" />,
    },
    {
      key: 'word',
      count: wordsCount,
      label: wordsCount === 1 ? 'Word' : 'Words',
      filterValue: 'word',
      icon: <BookOpen className="w-[18px] h-[18px]" aria-hidden="true" />,
    },
    {
      key: 'proverb',
      count: proverbsCount,
      label: proverbsCount === 1 ? 'Proverb' : 'Proverbs',
      filterValue: 'proverb',
      icon: <ScrollText className="w-[18px] h-[18px]" aria-hidden="true" />,
    },
    {
      key: 'expression',
      count: expressionsCount,
      label: expressionsCount === 1 ? 'Expression' : 'Expressions',
      filterValue: 'expression',
      icon: <MessageSquareQuote className="w-[18px] h-[18px]" aria-hidden="true" />,
    },
    {
      key: 'contributors',
      count: contributorsCount,
      label: contributorsCount === 1 ? 'Contributor' : 'Contributors',
      icon: <Users className="w-[18px] h-[18px]" aria-hidden="true" />,
    },
  ];

  return (
    <section
      aria-label="Dictionary proof metrics"
      className="w-full bg-[#f5f5f5] mt-8"
    >
      <div className="max-w-[1052px] mx-auto px-6 py-8 md:py-10">
        <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-11 md:gap-x-14 gap-y-6">
          {stats.map((item) => {
            const isFilterable = item.filterValue !== undefined;
            const isActive =
              item.filterValue !== undefined && activeCategory === item.filterValue;
            const showActiveHighlight = isActive && item.filterValue !== 'all';

            if (!isFilterable) {
              return (
                <div
                  key={item.key}
                  className="flex flex-col items-center text-center px-3 py-1.5"
                >
                  <span className="mb-2.5 w-9 h-9 rounded-full bg-[#ebf2ff] text-[#0057ff] flex items-center justify-center">
                    {item.icon}
                  </span>
                  <span className="text-[26px] md:text-[30px] font-bold leading-none text-[rgba(0,0,0,0.88)] tabular-nums">
                    {item.count}
                  </span>
                  <span className="mt-2 text-[14px] md:text-[15px] font-semibold text-[rgba(0,0,0,0.72)] whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              );
            }

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  const next =
                    activeCategory === item.filterValue ? 'all' : item.filterValue!;
                  onSelectCategory(next);
                }}
                aria-pressed={isActive}
                className={`flex flex-col items-center text-center px-3 py-1.5 rounded-[12px] transition-colors ${
                  showActiveHighlight
                    ? 'bg-[#ebf2ff] text-[#0057ff]'
                    : 'hover:bg-[#ebf2ff]/60'
                }`}
              >
                <span
                  className={`mb-2.5 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                    showActiveHighlight
                      ? 'bg-[#0057ff] text-white'
                      : 'bg-[#ebf2ff] text-[#0057ff]'
                  }`}
                >
                  {item.icon}
                </span>
                <span
                  className={`text-[26px] md:text-[30px] font-bold leading-none tabular-nums ${
                    showActiveHighlight
                      ? 'text-[#0057ff]'
                      : 'text-[rgba(0,0,0,0.88)]'
                  }`}
                >
                  {item.count}
                </span>
                <span
                  className={`mt-2 text-[14px] md:text-[15px] font-semibold whitespace-nowrap ${
                    showActiveHighlight
                      ? 'text-[#0057ff]'
                      : 'text-[rgba(0,0,0,0.72)]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
