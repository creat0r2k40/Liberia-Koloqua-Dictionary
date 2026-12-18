import React from 'react';
import { KoloquaEntry } from '../types/dictionary';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  entries: KoloquaEntry[];
  onGoHome: () => void;
  onSelectEntry: (slug: string) => void;
  onOpenFeatured: () => void;
  onOpenGames: () => void;
  onOpenLeaderboard: () => void;
  onOpenAbout: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenContribute: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  entries,
  onGoHome,
  onSelectEntry,
  onOpenFeatured,
  onOpenGames,
  onOpenLeaderboard,
  onOpenAbout,
  onNavigateSection,
  onOpenContribute,
}) => {
  return (
    <footer className="mt-12 border-t border-[rgba(0,0,0,0.12)] bg-white">
      <div className="max-w-[1232px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr] gap-8 lg:gap-10 items-start text-left">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onGoHome();
              }}
              aria-label="KoloMine Home"
              className="inline-flex items-center -mt-3 -ml-1 hover:opacity-90 transition-opacity"
            >
              <BrandLogo size="md" variant="onLight" />
            </a>
            <p className="text-[14px] leading-relaxed text-[rgba(0,0,0,0.64)] mt-1 max-w-[340px]">
              KoloMine documents, preserves and share Liberia’s everyday Koloqua language—words, slang, phrases, regional expressions, and community &amp; cultural stories with Liberians, diaspora and the rest of the world.
            </p>
          </div>

          <div>
            <h4 className="text-[14px] font-bold text-[rgba(0,0,0,0.88)] mb-3">
              Contact
            </h4>
            <ul className="space-y-2 text-[14px] text-[rgba(0,0,0,0.64)]">
              <li>Monrovia, Liberia</li>
              <li>
                Email:{' '}
                <a
                  href="mailto:johnsonguworofficial@gmail.com"
                  className="hover:text-[#0057ff] transition-colors break-all"
                >
                  johnsonguworofficial@gmail.com
                </a>
              </li>
              <li>
                Phone:{' '}
                <a
                  href="tel:+231772756012"
                  className="hover:text-[#0057ff] transition-colors whitespace-nowrap"
                >
                  +231 772 756 012
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-bold text-[rgba(0,0,0,0.88)] mb-3">
              Community
            </h4>
            <ul className="space-y-2 text-[14px] text-[rgba(0,0,0,0.64)]">
              <li>
                <button
                  type="button"
                  onClick={onOpenContribute}
                  className="font-semibold text-[#0057ff] hover:underline"
                >
                  + Contribute a Word
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenLeaderboard}
                  className="hover:text-[#0057ff] transition-colors"
                >
                  Contributor Leaderboard
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="hover:text-[#0057ff] transition-colors"
                >
                  About KoloMine
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('trending-cultural')}
                  className="hover:text-[#0057ff] transition-colors"
                >
                  Trending Words
                </button>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-[rgba(0,0,0,0.48)]">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
                  </span>
                  <span>{entries.length} live dictionary entries</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[rgba(0,0,0,0.08)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[rgba(0,0,0,0.48)]">
          <p className="text-center sm:text-left font-bold">
            © {new Date().getFullYear()} KoloMine. Built by Liberians for Liberians.
          </p>

          <div className="flex items-center gap-2.5" aria-label="KoloMine social links">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KoloMine on LinkedIn"
              title="LinkedIn"
              className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.18)] flex items-center justify-center text-[rgba(0,0,0,0.64)] hover:border-[#0057ff] hover:text-[#0057ff] hover:bg-[#ebf2ff] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-[14px] h-[14px]" fill="currentColor" aria-hidden="true">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
              </svg>
            </a>

            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KoloMine on Facebook"
              title="Facebook"
              className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.18)] flex items-center justify-center text-[rgba(0,0,0,0.64)] hover:border-[#0057ff] hover:text-[#0057ff] hover:bg-[#ebf2ff] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KoloMine on Instagram"
              title="Instagram"
              className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.18)] flex items-center justify-center text-[rgba(0,0,0,0.64)] hover:border-[#0057ff] hover:text-[#0057ff] hover:bg-[#ebf2ff] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KoloMine on TikTok"
              title="TikTok"
              className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.18)] flex items-center justify-center text-[rgba(0,0,0,0.64)] hover:border-[#0057ff] hover:text-[#0057ff] hover:bg-[#ebf2ff] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-[14px] h-[14px]" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
              </svg>
            </a>

            <a
              href="https://www.whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KoloMine on WhatsApp"
              title="WhatsApp"
              className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.18)] flex items-center justify-center text-[rgba(0,0,0,0.64)] hover:border-[#0057ff] hover:text-[#0057ff] hover:bg-[#ebf2ff] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.9 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.48-.14.17-.31.38-.44.51-.14.14-.3.3-.13.59.17.29.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
              </svg>
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KoloMine on X (formerly Twitter)"
              title="X (formerly Twitter)"
              className="w-8 h-8 rounded-full border border-[rgba(0,0,0,0.18)] flex items-center justify-center text-[rgba(0,0,0,0.64)] hover:border-[#0057ff] hover:text-[#0057ff] hover:bg-[#ebf2ff] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-[14px] h-[14px]" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
