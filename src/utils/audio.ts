import { KoloquaEntry } from '../types/dictionary';

/**
 * Plays an entry's audio file if available, or falls back to the Web Speech API
 * using the phonetic pronunciation guide or headword.
 */
export function playPronunciation(
  entry: Pick<KoloquaEntry, 'word' | 'pronunciation' | 'audio'>,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (entry.audio?.url) {
    try {
      const audio = new Audio(entry.audio.url);
      onStart?.();
      audio.onended = () => onEnd?.();
      audio.onerror = () => {
        speakWithWebSpeech(entry, onStart, onEnd);
      };
      void audio.play().catch(() => {
        speakWithWebSpeech(entry, onStart, onEnd);
      });
      return;
    } catch {
      // Fall through to Web Speech API
    }
  }

  speakWithWebSpeech(entry, onStart, onEnd);
}

function speakWithWebSpeech(
  entry: Pick<KoloquaEntry, 'word' | 'pronunciation'>,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onStart?.();
    setTimeout(() => onEnd?.(), 650);
    return;
  }

  window.speechSynthesis.cancel();
  const textToSpeak = entry.pronunciation?.trim() || entry.word;
  const utterance = new SpeechSynthesisUtterance(textToSpeak);
  utterance.lang = 'en-US';
  utterance.rate = 0.88;
  utterance.pitch = 1.0;

  let ended = false;
  const finish = () => {
    if (!ended) {
      ended = true;
      onEnd?.();
    }
  };

  utterance.onstart = () => onStart?.();
  utterance.onend = finish;
  utterance.onerror = finish;

  onStart?.();
  window.speechSynthesis.speak(utterance);

  // Safety timeout in case a headless/browser voice never triggers onend
  setTimeout(finish, 3200);
}
