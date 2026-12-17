export type KoloquaCategory =
  | 'word'
  | 'phrase'
  | 'expression'
  | 'slang'
  | 'proverb'
  | 'parable'
  | 'idiom';

export interface KoloquaAudio {
  url: string;
  duration_seconds: number | null;
  file_format: string;
  waveform_peaks?: number[] | null;
}

export interface KoloquaEntry {
  id: string;
  slug: string;
  word: string;
  category: KoloquaCategory;
  part_of_speech: string;
  pronunciation: string;
  ipa?: string;
  alternative_spellings: string[];
  definition: string;
  additional_definitions?: string[];
  example?: string;
  example_translation?: string;
  region?: string;
  cultural_notes?: string;
  related_words?: string[];
  audio: KoloquaAudio | null;
  tags: string[];
  contributor: string;
  status: 'approved' | 'community';
}

export interface WordGame {
  id: 'koloqua-9' | 'wordfork' | 'kolo-quiz' | 'hurdle';
  title: string;
  subtitle: string;
  badge: string;
  accentColor: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface FeaturedArticle {
  id: string;
  categoryLabel: string;
  title: string;
  excerpt: string;
  readTime: string;
  accentColor: string;
  imageUrl?: string;
  imageAlt?: string;
  relatedSlug: string;
  author?: string;
  publishedDate?: string;
  body: string[];
  sections?: ArticleSection[];
}

export interface TrendingItem {
  slug: string;
  word: string;
  emojis?: string;
  categoryTag: string;
  shortMeaning: string;
  region: string;
}
