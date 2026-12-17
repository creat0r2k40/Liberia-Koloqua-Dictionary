import React, { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import {
  KOLOQUA_CATEGORIES,
  LIBERIAN_COUNTIES,
  PARTS_OF_SPEECH,
} from '../data/koloquaData';
import { KoloquaCategory, KoloquaEntry } from '../types/dictionary';
import { slugifyWord } from '../utils/search';

interface ContributeModalProps {
  isOpen: boolean;
  prefillWord?: string;
  existingSlugs: string[];
  onClose: () => void;
  onAddEntry: (entry: KoloquaEntry) => void;
}

export const ContributeModal: React.FC<ContributeModalProps> = ({
  isOpen,
  prefillWord = '',
  existingSlugs,
  onClose,
  onAddEntry,
}) => {
  const [word, setWord] = useState('');
  const [category, setCategory] = useState<KoloquaCategory>('word');
  const [partOfSpeech, setPartOfSpeech] = useState('noun');
  const [pronunciation, setPronunciation] = useState('');
  const [alternativeSpellings, setAlternativeSpellings] = useState('');
  const [definition, setDefinition] = useState('');
  const [example, setExample] = useState('');
  const [exampleTranslation, setExampleTranslation] = useState('');
  const [culturalNotes, setCulturalNotes] = useState('');
  const [region, setRegion] = useState('Nationwide');
  const [contributor, setContributor] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setWord(prefillWord);
      setError('');
    }
  }, [isOpen, prefillWord]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedWord = word.trim();
    const trimmedDef = definition.trim();

    if (!trimmedWord) {
      setError('Please enter the Koloqua word or phrase.');
      return;
    }
    if (!trimmedDef) {
      setError('Please provide a clear definition.');
      return;
    }

    let baseSlug = slugifyWord(trimmedWord) || `entry-${Date.now()}`;
    let finalSlug = baseSlug;
    let counter = 2;
    while (existingSlugs.includes(finalSlug)) {
      finalSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const parsedAlts = alternativeSpellings
      .split(/[;,]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const newEntry: KoloquaEntry = {
      id: `community-${Date.now()}`,
      slug: finalSlug,
      word: trimmedWord,
      category,
      part_of_speech: partOfSpeech,
      pronunciation: pronunciation.trim(),
      alternative_spellings: parsedAlts,
      definition: trimmedDef,
      example: example.trim() || undefined,
      example_translation: exampleTranslation.trim() || undefined,
      region: region || 'Nationwide',
      cultural_notes: culturalNotes.trim() || undefined,
      related_words: [],
      audio: null,
      tags: [category, 'community'],
      contributor: contributor.trim() || 'Community Contributor',
      status: 'community',
    };

    onAddEntry(newEntry);

    // Reset form
    setWord('');
    setPronunciation('');
    setAlternativeSpellings('');
    setDefinition('');
    setExample('');
    setExampleTranslation('');
    setCulturalNotes('');
    setContributor('');
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contribute-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[600px] max-h-[90vh] bg-white rounded-[20px] shadow-dcom-card overflow-hidden flex flex-col">
        <div className="px-6 py-4 bg-[#0057ff] text-white flex items-center justify-between shrink-0">
          <div>
            <h2 id="contribute-modal-title" className="text-[20px] font-bold">
              Contribute a Koloqua Word
            </h2>
            <p className="text-[13px] opacity-90">
              Add a Liberian word, slang, proverb, or expression to the live dictionary.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contribution form"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {error && (
            <div className="p-3 rounded-[10px] bg-red-50 border border-red-200 text-red-700 text-[14px] font-semibold">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="contrib-word"
              className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
            >
              Word or Phrase *
            </label>
            <input
              id="contrib-word"
              type="text"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="e.g. Dehyah, Pa-lay, Cold water"
              className="w-full h-[42px] px-3.5 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] focus:border-[#0057ff] focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contrib-category"
                className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
              >
                Category
              </label>
              <select
                id="contrib-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as KoloquaCategory)}
                className="w-full h-[42px] px-3 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] bg-white focus:border-[#0057ff] focus:outline-none"
              >
                {KOLOQUA_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contrib-pos"
                className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
              >
                Part of Speech
              </label>
              <select
                id="contrib-pos"
                value={partOfSpeech}
                onChange={(e) => setPartOfSpeech(e.target.value)}
                className="w-full h-[42px] px-3 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] bg-white focus:border-[#0057ff] focus:outline-none"
              >
                {PARTS_OF_SPEECH.map((pos) => (
                  <option key={pos} value={pos}>
                    {pos.charAt(0).toUpperCase() + pos.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contrib-pronunciation"
                className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
              >
                Pronunciation Guide
              </label>
              <input
                id="contrib-pronunciation"
                type="text"
                value={pronunciation}
                onChange={(e) => setPronunciation(e.target.value)}
                placeholder="e.g. gbeh-leh"
                className="w-full h-[42px] px-3.5 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] focus:border-[#0057ff] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contrib-alts"
                className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
              >
                Alternative Spellings
              </label>
              <input
                id="contrib-alts"
                type="text"
                value={alternativeSpellings}
                onChange={(e) => setAlternativeSpellings(e.target.value)}
                placeholder="Comma-separated, e.g. gbeleh, gbelle"
                className="w-full h-[42px] px-3.5 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] focus:border-[#0057ff] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contrib-definition"
              className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
            >
              Definition *
            </label>
            <textarea
              id="contrib-definition"
              rows={3}
              value={definition}
              onChange={(e) => setDefinition(e.target.value)}
              placeholder="Explain what this word or phrase means in everyday Liberian usage..."
              className="w-full p-3.5 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] focus:border-[#0057ff] focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contrib-example"
                className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
              >
                Example Sentence (Koloqua)
              </label>
              <input
                id="contrib-example"
                type="text"
                value={example}
                onChange={(e) => setExample(e.target.value)}
                placeholder="e.g. My brother in big gbelleh now."
                className="w-full h-[42px] px-3.5 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] focus:border-[#0057ff] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contrib-translation"
                className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
              >
                English Translation
              </label>
              <input
                id="contrib-translation"
                type="text"
                value={exampleTranslation}
                onChange={(e) => setExampleTranslation(e.target.value)}
                placeholder="e.g. My brother is in big trouble right now."
                className="w-full h-[42px] px-3.5 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] focus:border-[#0057ff] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contrib-cultural"
              className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
            >
              Cultural Notes (Optional)
            </label>
            <input
              id="contrib-cultural"
              type="text"
              value={culturalNotes}
              onChange={(e) => setCulturalNotes(e.target.value)}
              placeholder="Context on where or when people say it..."
              className="w-full h-[42px] px-3.5 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] focus:border-[#0057ff] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contrib-region"
                className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
              >
                County / Region
              </label>
              <select
                id="contrib-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full h-[42px] px-3 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] bg-white focus:border-[#0057ff] focus:outline-none"
              >
                {LIBERIAN_COUNTIES.map((county) => (
                  <option key={county} value={county}>
                    {county}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contrib-name"
                className="block text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-1"
              >
                Your Name (Contributor Credit)
              </label>
              <input
                id="contrib-name"
                type="text"
                value={contributor}
                onChange={(e) => setContributor(e.target.value)}
                placeholder="e.g. Melvin Wanho Dennis"
                className="w-full h-[42px] px-3.5 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] focus:border-[#0057ff] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-[rgba(0,0,0,0.12)]">
            <button
              type="button"
              onClick={onClose}
              className="h-[44px] px-5 rounded-[10px] border border-[rgba(0,0,0,0.16)] font-semibold text-[14px] text-[rgba(0,0,0,0.64)] hover:bg-[#f1f4f9]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-[44px] px-6 rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] active:bg-[#003eb8] text-white font-semibold text-[15px] inline-flex items-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="sm:hidden">Add</span>
              <span className="hidden sm:inline">Add to Dictionary</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
