import React, { useMemo, useState } from 'react';
import { KoloquaEntry } from '../types/dictionary';
import { playPronunciation } from '../utils/audio';

interface WordOfTheDayBannerProps {
  entry: KoloquaEntry;
  isEntryPage: boolean;
  onSelectEntry: (slug: string) => void;
  onOpenWotdModal: () => void;
}

function buildSunburstPoints(
  cx: number,
  cy: number,
  points: number,
  outerRadius: number,
  innerRadius: number
): string {
  const coords: string[] = [];
  const totalVertices = points * 2;
  for (let i = 0; i < totalVertices; i++) {
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const x = (cx + Math.cos(angle) * r).toFixed(1);
    const y = (cy + Math.sin(angle) * r).toFixed(1);
    coords.push(`${x},${y}`);
  }
  return coords.join(' ');
}

export const WordOfTheDayBanner: React.FC<WordOfTheDayBannerProps> = ({
  entry,
  isEntryPage,
  onSelectEntry,
  onOpenWotdModal,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const sunPoints = useMemo(
    () => buildSunburstPoints(162, 136, 17, 118, 66),
    []
  );

  return (
    <section
      aria-label="Word of the Day banner"
      className={`w-full pt-4 ${
        isEntryPage ? 'max-w-[1232px] mx-auto px-6 xl:px-0' : 'max-w-[1052px] mx-auto px-6'
      }`}
    >
      <div className="relative overflow-hidden rounded-[16px] bg-[#ffc845] min-h-[168px] md:min-h-[176px] flex items-center">
        {/* Left Sunburst & Arc Artwork */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 180"
          preserveAspectRatio="xMinYMax slice"
          className="pointer-events-none absolute left-0 bottom-0 h-full w-[340px] sm:w-[400px] md:w-[420px] opacity-40 sm:opacity-100"
        >
          <path
            d="M 0 112 C 95 44 255 62 344 180 L 0 180 Z"
            fill="#ffa800"
          />
          <polygon points={sunPoints} fill="#fff078" />
        </svg>

        {/* Content Row */}
        <div className="relative z-10 w-full px-6 py-7 md:px-10 md:py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="md:ml-[270px] lg:ml-[320px] min-w-0">
            <div className="text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.06em] text-[rgba(0,0,0,0.72)]">
              WORD OF THE DAY
            </div>

            <a
              href={`/word/${entry.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectEntry(entry.slug);
              }}
              className="mt-1 inline-block text-[30px] md:text-[36px] font-bold leading-[1.15] tracking-tight text-[#111111] hover:underline"
            >
              {entry.word}
            </a>

            {entry.pronunciation && (
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    playPronunciation(
                      entry,
                      () => setIsSpeaking(true),
                      () => setIsSpeaking(false)
                    )
                  }
                  aria-label={`Listen to pronunciation of ${entry.word}`}
                  className={`w-6 h-6 rounded-full inline-flex items-center justify-center transition-transform ${
                    isSpeaking
                      ? 'scale-110 text-[#0057ff]'
                      : 'text-[#111111] hover:opacity-75'
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-[18px] h-[18px]"
                    aria-hidden="true"
                  >
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                  </svg>
                </button>
                <span className="text-[15px] md:text-[16px] text-[rgba(0,0,0,0.86)]">
                  [{entry.pronunciation}]
                </span>
              </div>
            )}
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenWotdModal}
              className="w-full sm:w-auto h-[48px] px-7 rounded-[10px] bg-white hover:bg-[#f7f9fc] active:bg-[#eef2f6] text-[15px] font-semibold text-[#111111] shadow-[0_1px_4px_rgba(0,0,0,0.08)] whitespace-nowrap transition-colors"
            >
              Get the Word of the Day
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
