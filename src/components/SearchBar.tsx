import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Plus, Search, X } from 'lucide-react';
import { KoloquaEntry } from '../types/dictionary';
import { searchEntries } from '../utils/search';

interface SearchBarProps {
  variant: 'hero' | 'header';
  entries: KoloquaEntry[];
  slangOnly?: boolean;
  onSelectEntry: (slug: string) => void;
  onContributePrefill?: (word: string) => void;
  initialQuery?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  variant,
  entries,
  slangOnly = false,
  onSelectEntry,
  onContributePrefill,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = searchEntries(entries, query, slangOnly).slice(0, 7);
  const hasNonSlangMatch =
    slangOnly &&
    Boolean(query.trim()) &&
    matches.length === 0 &&
    searchEntries(entries, query, false).length > 0;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && matches[activeIndex]) {
      navigateTo(matches[activeIndex].entry.slug);
      return;
    }
    if (matches.length > 0) {
      navigateTo(matches[0].entry.slug);
    } else if (query.trim() && onContributePrefill) {
      setIsOpen(false);
      onContributePrefill(query.trim());
    }
  };

  const navigateTo = (slug: string) => {
    setIsOpen(false);
    setActiveIndex(-1);
    onSelectEntry(slug);
    if (variant === 'header') {
      setQuery('');
      inputRef.current?.blur();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < matches.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : matches.length - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      inputRef.current?.blur();
    }
  };

  const isHero = variant === 'hero';

  return (
    <div
      ref={containerRef}
      className={`relative ${
        isHero
          ? 'w-full max-w-[656px]'
          : 'flex-1 max-w-[212px] sm:max-w-[340px] lg:max-w-[539px]'
      }`}
    >
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search Koloqua dictionary"
        className={`relative flex items-center bg-white transition-shadow ${
          isHero
            ? 'h-[56px] rounded-[16px] shadow-[0_4px_16px_rgba(0,38,112,0.22)]'
            : 'h-[40px] rounded-[20px]'
        }`}
      >
        <Search
          aria-hidden="true"
          className={`pointer-events-none absolute text-[rgba(0,0,0,0.48)] ${
            isHero ? 'left-[14px] md:left-[18px] w-5 h-5' : 'left-[14px] w-4 h-4'
          }`}
        />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={
            slangOnly
              ? 'Search Liberian slang only...'
              : isHero
                ? 'Search Koloqua words, slang, phrases...'
                : 'Search Koloqua...'
          }
          aria-autocomplete="list"
          aria-expanded={isOpen}
          className={`w-full h-full bg-transparent text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.52)] focus:outline-none ${
            isHero
              ? 'pl-[40px] md:pl-[48px] pr-10 md:pr-2 text-[18px] rounded-[16px]'
              : 'pl-[40px] pr-8 text-[16px] rounded-[20px]'
          }`}
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className={`flex items-center justify-center rounded-full text-[rgba(0,0,0,0.48)] hover:text-[rgba(0,0,0,0.88)] hover:bg-black/5 transition-colors ${
              isHero ? 'w-8 h-8 mr-1.5' : 'w-6 h-6 mr-2'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {isHero && (
          <button
            type="submit"
            aria-label="Search"
            className="hidden md:flex items-center justify-center h-[44px] px-5 mr-[6px] rounded-[12px] bg-[#0057ff] hover:bg-[#0049d7] active:bg-[#003eb8] text-white font-semibold text-[15px] whitespace-nowrap shrink-0 transition-colors"
          >
            Search
          </button>
        )}
      </form>

      {isOpen && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 bg-white rounded-[16px] shadow-dcom-card border border-[rgba(0,0,0,0.08)] overflow-hidden z-50 text-left"
        >
          {!query.trim() && (
            <div className="px-4 py-2 text-[12px] font-semibold text-[rgba(0,0,0,0.48)] border-b border-[rgba(0,0,0,0.06)]">
              {slangOnly ? 'Recommended Slang' : 'Suggested Koloqua Entries'}
            </div>
          )}

          {matches.length > 0 ? (
            <ul className="max-h-[340px] overflow-y-auto divide-y divide-[rgba(0,0,0,0.06)]">
              {matches.map(({ entry, matchType }, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo(entry.slug)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors ${
                        isActive ? 'bg-[#ebf2ff]' : 'hover:bg-[#f1f4f9]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="font-semibold text-[16px] text-[rgba(0,0,0,0.88)]">
                            {entry.word}
                          </span>
                          <span className="text-[13px] text-[rgba(0,0,0,0.48)]">
                            {entry.part_of_speech}
                            {entry.region ? ` · ${entry.region}` : ''}
                          </span>
                        </div>
                        <p className="text-[13px] text-[rgba(0,0,0,0.64)] truncate mt-0.5">
                          {matchType === 'spelling' && entry.alternative_spellings.length > 0
                            ? `Also spelled: ${entry.alternative_spellings.join(', ')} — ${entry.definition}`
                            : entry.definition}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#0057ff] shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="p-4 text-center">
              <p className="text-[14px] text-[rgba(0,0,0,0.64)] mb-3">
                {hasNonSlangMatch ? (
                  <>
                    “<span className="font-semibold text-[rgba(0,0,0,0.88)]">{query}</span>” is not a slang entry. Only slang is allowed while Slang Mode is on.
                  </>
                ) : slangOnly ? (
                  <>
                    No slang entry matched “<span className="font-semibold text-[rgba(0,0,0,0.88)]">{query}</span>”.
                  </>
                ) : (
                  <>
                    No Koloqua entry matched “<span className="font-semibold text-[rgba(0,0,0,0.88)]">{query}</span>”.
                  </>
                )}
              </p>
              {onContributePrefill && !hasNonSlangMatch && (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onContributePrefill(query.trim());
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#0057ff] hover:bg-[#0049d7] text-white text-[14px] font-semibold transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add “{query.trim()}” to KoloMine
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
