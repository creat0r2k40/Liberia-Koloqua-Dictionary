import { KoloquaEntry } from '../types/dictionary';

export interface SearchMatch {
  entry: KoloquaEntry;
  matchType: 'headword' | 'spelling' | 'definition' | 'tag';
  score: number;
}

export function slugifyWord(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function isSlangEntry(entry: KoloquaEntry): boolean {
  return (
    entry.category === 'slang' ||
    entry.tags.some((t) => t.toLowerCase() === 'slang')
  );
}

export function searchEntries(
  entries: KoloquaEntry[],
  rawQuery: string,
  slangOnly = false
): SearchMatch[] {
  const pool = slangOnly ? entries.filter(isSlangEntry) : entries;

  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return pool.slice(0, 6).map((entry) => ({
      entry,
      matchType: 'headword',
      score: 1,
    }));
  }

  const results: SearchMatch[] = [];

  for (const entry of pool) {
    const wordLower = entry.word.toLowerCase();
    const slugLower = entry.slug.toLowerCase();
    const altMatches = entry.alternative_spellings.some((alt) =>
      alt.toLowerCase().includes(query)
    );
    const defLower = entry.definition.toLowerCase();
    const addDefMatch = entry.additional_definitions?.some((d) =>
      d.toLowerCase().includes(query)
    );
    const tagMatch = entry.tags.some((t) => t.toLowerCase().includes(query));
    const regionMatch = (entry.region || '').toLowerCase().includes(query);

    if (wordLower === query || slugLower === query) {
      results.push({ entry, matchType: 'headword', score: 100 });
    } else if (wordLower.startsWith(query)) {
      results.push({ entry, matchType: 'headword', score: 85 });
    } else if (wordLower.includes(query)) {
      results.push({ entry, matchType: 'headword', score: 70 });
    } else if (altMatches) {
      results.push({ entry, matchType: 'spelling', score: 60 });
    } else if (defLower.includes(query) || addDefMatch) {
      results.push({ entry, matchType: 'definition', score: 45 });
    } else if (tagMatch || regionMatch) {
      results.push({ entry, matchType: 'tag', score: 30 });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}
