import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Volume2, X } from 'lucide-react';
import { KoloquaEntry } from '../types/dictionary';
import { playPronunciation } from '../utils/audio';

interface WordOfTheDayModalProps {
  isOpen: boolean;
  entry: KoloquaEntry;
  onClose: () => void;
  onSelectEntry: (slug: string) => void;
}

const SUBSCRIBERS_STORAGE_KEY = 'koloqua_wotd_subscribers_v1';

export const WordOfTheDayModal: React.FC<WordOfTheDayModalProps> = ({
  isOpen,
  entry,
  onClose,
  onSelectEntry,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setError('');
      setSubscribed(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      setSubscribed(false);
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      setSubscribed(false);
      return;
    }

    try {
      const existingRaw = localStorage.getItem(SUBSCRIBERS_STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as unknown[]) : [];
      const updated = [
        ...(Array.isArray(existing) ? existing : []),
        {
          name: trimmedName,
          email: trimmedEmail,
          subscribedAt: new Date().toISOString(),
        },
      ];
      localStorage.setItem(SUBSCRIBERS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }

    setError('');
    setSubscribed(true);
    setName('');
    setEmail('');
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wotd-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[540px] max-h-[90vh] bg-white rounded-[20px] shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="relative px-6 py-4 border-b border-[rgba(0,0,0,0.12)] flex items-center justify-center shrink-0">
          <h2
            id="wotd-modal-title"
            className="text-[20px] font-bold text-[rgba(0,0,0,0.88)] text-center"
          >
            Word of the Day
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Word of the Day popup"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-[rgba(0,0,0,0.64)] hover:bg-[#f1f4f9] hover:text-[rgba(0,0,0,0.88)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="px-6 pb-6 pt-5 overflow-y-auto text-center">
          {/* Today's Word Summary */}
          <a
            href={`/word/${entry.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onClose();
              onSelectEntry(entry.slug);
            }}
            className="inline-block text-[32px] sm:text-[36px] font-bold text-[#0057ff] hover:text-[#0049d7] hover:underline leading-tight"
          >
            {entry.word}
          </a>

          <div className="mt-2 flex items-center justify-center gap-2 text-[15px]">
            <button
              type="button"
              onClick={() =>
                playPronunciation(
                  entry,
                  () => setIsSpeaking(true),
                  () => setIsSpeaking(false)
                )
              }
              aria-label={`Pronounce ${entry.word}`}
              className={`w-7 h-7 rounded-full inline-flex items-center justify-center transition-colors ${
                isSpeaking
                  ? 'text-[#003eb8] bg-[#ebf2ff]'
                  : 'text-[#0057ff] hover:text-[#0049d7] hover:bg-[#ebf2ff]'
              }`}
            >
              <Volume2 className="w-5 h-5" />
            </button>
            <span className="font-semibold text-[rgba(0,0,0,0.88)]">
              {entry.pronunciation}
            </span>
          </div>

          <p className="mt-3 text-[15px] leading-[1.5] text-[rgba(0,0,0,0.82)] max-w-[420px] mx-auto">
            <span className="italic font-medium text-[rgba(0,0,0,0.72)]">
              {entry.part_of_speech}:{' '}
            </span>
            {entry.definition}
          </p>

          {/* Subscription Box (Dictionary.com style) */}
          <div className="mt-6 rounded-[16px] bg-[#ebf2ff] px-5 py-7 sm:px-8 sm:py-8">
            <h3 className="text-[22px] sm:text-[24px] font-bold text-[rgba(0,0,0,0.88)] leading-tight mb-5">
              Learn New Word Every Day
            </h3>

            <form
              onSubmit={handleSubmit}
              className="max-w-[380px] mx-auto space-y-3 text-left"
            >
              {/* Name Entry (required, above email) */}
              <div className="h-[48px] rounded-full bg-white border border-[rgba(0,0,0,0.08)] focus-within:border-[#0057ff] focus-within:ring-2 focus-within:ring-[#0057ff]/15 px-5 flex items-center transition-all">
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your name"
                  aria-label="Your name"
                  className="w-full bg-transparent text-[15px] text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.48)] focus:outline-none"
                />
              </div>

              {/* Email Entry (required, with submit arrow button) */}
              <div className="h-[48px] rounded-full bg-white border border-[rgba(0,0,0,0.08)] focus-within:border-[#0057ff] focus-within:ring-2 focus-within:ring-[#0057ff]/15 pl-5 pr-1.5 flex items-center gap-2 transition-all">
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email"
                  aria-label="Your email"
                  className="flex-1 min-w-0 bg-transparent text-[15px] text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.48)] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to Word of the Day"
                  className="w-[36px] h-[36px] rounded-full bg-[#0057ff] hover:bg-[#0049d7] active:bg-[#003eb8] text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {error && (
                <p className="text-[13px] font-semibold text-red-600 text-center pt-1">
                  {error}
                </p>
              )}

              {subscribed && (
                <p
                  role="status"
                  className="text-[14px] font-semibold text-[#16a34a] flex items-center justify-center gap-1.5 text-center pt-1"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>You are now subscribed to the Word of the Day!</span>
                </p>
              )}
            </form>

            <p className="mt-4 text-[12px] text-[rgba(0,0,0,0.64)]">
              By entering your email, you agree to receive daily KoloMine Word of the Day updates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
