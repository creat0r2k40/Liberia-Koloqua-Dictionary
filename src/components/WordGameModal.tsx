import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Shuffle, Trophy, X } from 'lucide-react';
import { KoloquaEntry, WordGame } from '../types/dictionary';

interface WordGameModalProps {
  game: WordGame | null;
  entries: KoloquaEntry[];
  onClose: () => void;
  onSelectEntry: (slug: string) => void;
}

interface ScrambleRound {
  slug: string;
  answer: string;
  clue: string;
  region?: string;
}

const SCRAMBLE_ROUNDS: ScrambleRound[] = [
  {
    slug: 'gbelleh',
    answer: 'GBELLEH',
    clue: 'Trouble, controversy, problem, or chaos.',
    region: 'Montserrado',
  },
  {
    slug: 'satoka',
    answer: 'SATOKA',
    clue: "One's belongings, luggage, load, or possessions.",
    region: 'Nationwide',
  },
  {
    slug: 'water-piako',
    answer: 'PIAKO',
    clue: 'Part of "Water ___": shiny black rubber school shoe.',
    region: 'Nationwide',
  },
  {
    slug: 'mata-kpoh',
    answer: 'MATA',
    clue: 'The forehead—between the eyebrows and hairline.',
    region: 'Nationwide',
  },
];

const HURDLE_TARGETS = [
  {
    word: 'PIAKO',
    slug: 'water-piako',
    hint: 'Shiny black rubber school shoe worn during rainy season (Water ___).',
  },
  {
    word: 'SATOKA',
    slug: 'satoka',
    hint: 'Luggage, belongings, or load someone carries.',
  },
  {
    word: 'GBELEH',
    slug: 'gbelleh',
    hint: 'Big trouble, controversy, or drama.',
  },
];

function scrambleWord(word: string): string[] {
  const chars = word.split('');
  for (let i = chars.length - 1; i > 0; i--) {
    const j = (i * 7 + 3) % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  if (chars.join('') === word && chars.length > 1) {
    [chars[0], chars[chars.length - 1]] = [chars[chars.length - 1], chars[0]];
  }
  return chars;
}

export const WordGameModal: React.FC<WordGameModalProps> = ({
  game,
  entries,
  onClose,
  onSelectEntry,
}) => {
  // Shared modal escape handler
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && game) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [game, onClose]);

  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[540px] max-h-[90vh] bg-white rounded-[20px] shadow-dcom-card overflow-hidden flex flex-col">
        <div className="px-6 py-4 bg-[#0057ff] text-white flex items-center justify-between shrink-0">
          <div>
            <span className="text-[12px] font-semibold opacity-90">{game.badge}</span>
            <h2 id="game-modal-title" className="text-[20px] font-bold leading-tight">
              {game.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close game"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {game.id === 'koloqua-9' && (
            <NineWordsGame onSelectEntry={onSelectEntry} onClose={onClose} />
          )}
          {game.id === 'wordfork' && (
            <WordForkGame entries={entries} onSelectEntry={onSelectEntry} onClose={onClose} />
          )}
          {game.id === 'kolo-quiz' && (
            <DailyQuizGame entries={entries} onSelectEntry={onSelectEntry} onClose={onClose} />
          )}
          {game.id === 'hurdle' && (
            <HurdleGame onSelectEntry={onSelectEntry} onClose={onClose} />
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 1. 9 Words (Unscramble) ---------------- */
const NineWordsGame: React.FC<{
  onSelectEntry: (slug: string) => void;
  onClose: () => void;
}> = ({ onSelectEntry, onClose }) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const current = SCRAMBLE_ROUNDS[roundIdx];
  const [pool, setPool] = useState<string[]>(() => scrambleWord(current.answer));
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [solvedCount, setSolvedCount] = useState(0);

  const builtWord = pickedIndices.map((idx) => pool[idx]).join('');
  const isSolved = builtWord === current.answer;
  const isWrongFull = pickedIndices.length === pool.length && !isSolved;

  const loadRound = (idx: number) => {
    const next = SCRAMBLE_ROUNDS[idx];
    setRoundIdx(idx);
    setPool(scrambleWord(next.answer));
    setPickedIndices([]);
  };

  useEffect(() => {
    if (isSolved) {
      setSolvedCount((c) => c + 1);
    }
  }, [isSolved]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-[13px] text-[rgba(0,0,0,0.64)]">
        <span className="font-semibold">
          Round {roundIdx + 1} of {SCRAMBLE_ROUNDS.length}
        </span>
        <span className="font-semibold text-[#0057ff] tabular-nums">
          Solved: {solvedCount}
        </span>
      </div>

      <div className="p-4 rounded-[12px] bg-[#ebf2ff]">
        <p className="text-[12px] font-semibold text-[#0057ff] mb-1">
          Clue {current.region ? `· ${current.region}` : ''}
        </p>
        <p className="text-[15px] font-semibold text-[rgba(0,0,0,0.88)]">
          {current.clue}
        </p>
      </div>

      {/* Answer slots */}
      <div className="flex flex-wrap justify-center gap-2 py-2">
        {current.answer.split('').map((_, slotIdx) => {
          const poolIdx = pickedIndices[slotIdx];
          const letter = poolIdx !== undefined ? pool[poolIdx] : '';
          return (
            <button
              key={slotIdx}
              type="button"
              disabled={poolIdx === undefined || isSolved}
              onClick={() =>
                setPickedIndices((prev) => prev.filter((_, i) => i !== slotIdx))
              }
              className={`w-11 h-12 rounded-[10px] font-bold text-[20px] flex items-center justify-center transition-colors ${
                isSolved
                  ? 'bg-[#f1f9f1] border-2 border-[#4db251] text-[#4db251]'
                  : isWrongFull
                    ? 'bg-red-50 border-2 border-red-400 text-red-700'
                    : letter
                      ? 'bg-[#0057ff] text-white'
                      : 'bg-[#f1f4f9] border border-[rgba(0,0,0,0.12)] text-transparent'
              }`}
            >
              {letter || '_'}
            </button>
          );
        })}
      </div>

      {/* Letter pool */}
      <div className="flex flex-wrap justify-center gap-2">
        {pool.map((letter, idx) => {
          const isUsed = pickedIndices.includes(idx);
          return (
            <button
              key={`${letter}-${idx}`}
              type="button"
              disabled={isUsed || isSolved}
              onClick={() => setPickedIndices((prev) => [...prev, idx])}
              className={`w-11 h-11 rounded-[10px] font-bold text-[18px] border transition-colors ${
                isUsed
                  ? 'bg-gray-100 border-gray-200 text-gray-300 cursor-not-allowed'
                  : 'bg-white border-[rgba(0,0,0,0.16)] text-[rgba(0,0,0,0.88)] hover:bg-[#ebf2ff] hover:border-[#0057ff]'
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>

      {isWrongFull && (
        <p className="text-center text-[14px] font-semibold text-red-600">
          Not quite! Tap a tile to remove it or clear and try again.
        </p>
      )}

      {isSolved ? (
        <div className="p-4 rounded-[12px] bg-[#f1f9f1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#4db251] font-bold text-[15px]">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Correct! {current.answer}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectEntry(current.slug);
              }}
              className="px-3 py-2 rounded-[8px] bg-white border border-[#4db251] text-[#2e7d32] text-[13px] font-semibold hover:bg-[#f1f9f1]"
            >
              View Entry
            </button>
            <button
              type="button"
              onClick={() => loadRound((roundIdx + 1) % SCRAMBLE_ROUNDS.length)}
              className="px-4 py-2 rounded-[8px] bg-[#0057ff] hover:bg-[#0049d7] text-white text-[13px] font-semibold"
            >
              Next Word
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setPickedIndices([])}
            className="px-4 py-2 rounded-[8px] border border-[rgba(0,0,0,0.12)] text-[14px] font-semibold text-[rgba(0,0,0,0.64)] hover:bg-[#f1f4f9] flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            Clear
          </button>
          <button
            type="button"
            onClick={() => {
              setPickedIndices([]);
              setPool(scrambleWord(current.answer));
            }}
            className="px-4 py-2 rounded-[8px] border border-[rgba(0,0,0,0.12)] text-[14px] font-semibold text-[rgba(0,0,0,0.64)] hover:bg-[#f1f4f9] flex items-center gap-1.5"
          >
            <Shuffle className="w-4 h-4" />
            Shuffle
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 2. WordFork (Gloss Match) ---------------- */
const WordForkGame: React.FC<{
  entries: KoloquaEntry[];
  onSelectEntry: (slug: string) => void;
  onClose: () => void;
}> = ({ entries, onSelectEntry, onClose }) => {
  const usable = useMemo(() => entries.slice(0, 10), [entries]);
  const [index, setIndex] = useState(0);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);

  const target = usable[index % usable.length];

  const options = useMemo(() => {
    const distractors = usable
      .filter((e) => e.slug !== target.slug)
      .slice(0, 3);
    const combined = [target, ...distractors];
    // deterministic rotation based on index
    return combined.sort((a, b) =>
      a.slug.localeCompare(b.slug) * ((index % 2 === 0 ? 1 : -1))
    );
  }, [usable, target, index]);

  const handlePick = (slug: string) => {
    if (selectedSlug) return;
    setSelectedSlug(slug);
    if (slug === target.slug) {
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-[13px] text-[rgba(0,0,0,0.64)]">
        <span className="font-semibold">Pick the matching Koloqua term</span>
        <span className="font-semibold text-[#0057ff] tabular-nums">
          Streak: {streak}
        </span>
      </div>

      <div className="p-5 rounded-[14px] bg-[#ebf2ff]">
        <p className="text-[12px] font-semibold text-[#0057ff] mb-1">Meaning</p>
        <p className="text-[16px] font-semibold text-[rgba(0,0,0,0.88)]">
          “{target.definition}”
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((opt) => {
          const isChosen = selectedSlug === opt.slug;
          const isCorrect = opt.slug === target.slug;
          let style =
            'bg-white border-[rgba(0,0,0,0.12)] hover:border-[#0057ff] hover:bg-[#ebf2ff] text-[rgba(0,0,0,0.88)]';
          if (selectedSlug) {
            if (isCorrect) {
              style = 'bg-[#f1f9f1] border-[#4db251] text-[#2e7d32]';
            } else if (isChosen) {
              style = 'bg-red-50 border-red-400 text-red-700';
            } else {
              style = 'bg-gray-50 border-gray-200 text-gray-400';
            }
          }
          return (
            <button
              key={opt.slug}
              type="button"
              disabled={!!selectedSlug}
              onClick={() => handlePick(opt.slug)}
              className={`p-3.5 rounded-[12px] border text-left font-semibold text-[15px] transition-colors ${style}`}
            >
              <div>{opt.word}</div>
              {opt.pronunciation && (
                <div className="text-[12px] font-normal opacity-75 mt-0.5">
                  /{opt.pronunciation}/
                </div>
              )}
            </button>
          );
        })}
      </div>

      {selectedSlug && (
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onSelectEntry(target.slug);
            }}
            className="text-[14px] font-semibold text-[#0057ff] hover:underline flex items-center gap-1"
          >
            Read full entry for {target.word}
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedSlug(null);
              setIndex((i) => (i + 1) % usable.length);
            }}
            className="px-4 py-2 rounded-[8px] bg-[#0057ff] hover:bg-[#0049d7] text-white text-[14px] font-semibold"
          >
            Next Round
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 3. Daily Quiz (5 Questions) ---------------- */
const QUIZ_QUESTIONS = [
  {
    prompt: 'If someone says “My brother in big gbelleh now,” what is happening?',
    slug: 'gbelleh',
    options: [
      'He just bought new school shoes',
      'He is in big trouble or drama',
      'He is serving refreshments at an event',
      'He is packing his travel luggage',
    ],
    correctIndex: 1,
    explanation: 'Gbelleh means trouble, controversy, or chaos.',
  },
  {
    prompt: 'When guests wait for “Item 13” at a Liberian program, what are they waiting for?',
    slug: 'item-13',
    options: [
      'The closing prayer',
      'The 13th guest speaker',
      'Food and refreshments',
      'The football match kickoff',
    ],
    correctIndex: 2,
    explanation: 'Item 13 is classic Liberian shorthand for event refreshments.',
  },
  {
    prompt: 'In Maryland County and across Liberia, what part of the body is your “pepper jar”?',
    slug: 'pepper-jar',
    options: ['The forehead', 'The elbow', 'The calf (lower leg)', 'The palm'],
    correctIndex: 2,
    explanation: 'Pepper jar refers to the muscular back part of the lower leg (calf).',
  },
  {
    prompt: 'What does “I Freh” mean in casual Monrovia conversation?',
    slug: 'i-freh',
    options: [
      'I am doing good / fine',
      'I am leaving immediately',
      'I am out of money',
      'I have not heard that yet',
    ],
    correctIndex: 0,
    explanation: '“I Freh” is a relaxed greeting reply meaning “I’m good / fine.”',
  },
  {
    prompt: 'Why do students wear “Water Piako” during the rainy season?',
    slug: 'water-piako',
    options: [
      'It is a waterproof umbrella',
      'They are shiny black water-resistant rubber school shoes',
      'It is a warm raincoat',
      'It is a waterproof schoolbag',
    ],
    correctIndex: 1,
    explanation: 'Water Piako are durable black rubber school shoes made for heavy rain.',
  },
];

const DailyQuizGame: React.FC<{
  entries: KoloquaEntry[];
  onSelectEntry: (slug: string) => void;
  onClose: () => void;
}> = ({ onSelectEntry, onClose }) => {
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUIZ_QUESTIONS[step];

  const handleAnswer = (idx: number) => {
    if (chosen !== null) return;
    setChosen(idx);
    if (idx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 < QUIZ_QUESTIONS.length) {
      setStep((s) => s + 1);
      setChosen(null);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="text-center space-y-5 py-2">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#ebf2ff] text-[#0057ff] flex items-center justify-center">
          <Trophy className="w-8 h-8" />
        </div>
        <div>
          <h3 className="text-[22px] font-bold text-[rgba(0,0,0,0.88)]">
            You scored {score} / {QUIZ_QUESTIONS.length}
          </h3>
          <p className="text-[15px] text-[rgba(0,0,0,0.64)] mt-1">
            {score >= 4
              ? 'La ay! Your Koloqua is sharp from Monrovia to Maryland.'
              : 'Solid effort! Explore a few more Koloqua entries and play again.'}
          </p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setChosen(null);
              setScore(0);
              setFinished(false);
            }}
            className="px-4 py-2.5 rounded-[10px] border border-[rgba(0,0,0,0.12)] font-semibold text-[14px] hover:bg-[#f1f4f9]"
          >
            Play Again
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] text-white font-semibold text-[14px]"
          >
            Back to Dictionary
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-[13px] text-[rgba(0,0,0,0.64)]">
        <span className="font-semibold">
          Question {step + 1} of {QUIZ_QUESTIONS.length}
        </span>
        <span className="font-semibold text-[#0057ff] tabular-nums">
          Score: {score}
        </span>
      </div>

      <h3 className="text-[18px] font-bold text-[rgba(0,0,0,0.88)] leading-snug">
        {current.prompt}
      </h3>

      <div className="space-y-2.5">
        {current.options.map((opt, idx) => {
          const isSelected = chosen === idx;
          const isCorrect = idx === current.correctIndex;
          let classes =
            'bg-white border-[rgba(0,0,0,0.12)] hover:border-[#0057ff] hover:bg-[#ebf2ff] text-[rgba(0,0,0,0.88)]';
          if (chosen !== null) {
            if (isCorrect) {
              classes = 'bg-[#f1f9f1] border-[#4db251] text-[#2e7d32]';
            } else if (isSelected) {
              classes = 'bg-red-50 border-red-400 text-red-700';
            } else {
              classes = 'bg-gray-50 border-gray-200 text-gray-400';
            }
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={chosen !== null}
              onClick={() => handleAnswer(idx)}
              className={`w-full p-3.5 rounded-[12px] border text-left text-[15px] font-semibold transition-colors ${classes}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {chosen !== null && (
        <div className="p-4 rounded-[12px] bg-[#f1f4f9] space-y-3">
          <p className="text-[14px] text-[rgba(0,0,0,0.88)]">{current.explanation}</p>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectEntry(current.slug);
              }}
              className="text-[13px] font-semibold text-[#0057ff] hover:underline"
            >
              Open dictionary entry →
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-[8px] bg-[#0057ff] hover:bg-[#0049d7] text-white text-[14px] font-semibold"
            >
              {step + 1 < QUIZ_QUESTIONS.length ? 'Next Question' : 'See Results'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- 4. Koloqua Hurdle (Featured Game) ---------------- */
const HurdleGame: React.FC<{
  onSelectEntry: (slug: string) => void;
  onClose: () => void;
}> = ({ onSelectEntry, onClose }) => {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const puzzle = HURDLE_TARGETS[puzzleIdx % HURDLE_TARGETS.length];
  const target = puzzle.word;
  const maxRows = 5;

  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const won = guesses.includes(target);
  const lost = guesses.length >= maxRows && !won;

  const submitGuess = () => {
    if (won || lost) return;
    const cleaned = currentGuess.trim().toUpperCase();
    if (cleaned.length !== target.length) {
      setErrorMsg(`Enter a ${target.length}-letter guess`);
      return;
    }
    setErrorMsg('');
    setGuesses((g) => [...g, cleaned]);
    setCurrentGuess('');
  };

  const resetPuzzle = (nextIdx: number) => {
    setPuzzleIdx(nextIdx);
    setGuesses([]);
    setCurrentGuess('');
    setErrorMsg('');
  };

  const getLetterStatus = (guess: string, pos: number): 'correct' | 'present' | 'absent' => {
    const ch = guess[pos];
    if (target[pos] === ch) return 'correct';
    if (target.includes(ch)) return 'present';
    return 'absent';
  };

  return (
    <div className="space-y-4">
      <div className="p-3.5 rounded-[12px] bg-[#ebf2ff]">
        <p className="text-[12px] font-semibold text-[#0057ff] mb-0.5">
          Koloqua Hurdle · {target.length} Letters
        </p>
        <p className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)]">
          Hint: {puzzle.hint}
        </p>
      </div>

      {/* Board */}
      <div className="space-y-2 flex flex-col items-center">
        {Array.from({ length: maxRows }).map((_, rowIdx) => {
          const submitted = guesses[rowIdx];
          const isCurrent = rowIdx === guesses.length && !won && !lost;
          return (
            <div key={rowIdx} className="flex gap-2">
              {Array.from({ length: target.length }).map((__, colIdx) => {
                const ch = submitted
                  ? submitted[colIdx]
                  : isCurrent
                    ? currentGuess[colIdx] || ''
                    : '';
                let tileStyle =
                  'bg-white border-[rgba(0,0,0,0.16)] text-[rgba(0,0,0,0.88)]';
                if (submitted) {
                  const status = getLetterStatus(submitted, colIdx);
                  if (status === 'correct') {
                    tileStyle = 'bg-[#4db251] border-[#4db251] text-white';
                  } else if (status === 'present') {
                    tileStyle = 'bg-amber-500 border-amber-500 text-white';
                  } else {
                    tileStyle = 'bg-slate-500 border-slate-500 text-white';
                  }
                } else if (ch) {
                  tileStyle = 'bg-[#ebf2ff] border-[#0057ff] text-[#002670]';
                }
                return (
                  <div
                    key={colIdx}
                    className={`w-11 h-11 rounded-[8px] border-2 font-bold text-[18px] flex items-center justify-center uppercase ${tileStyle}`}
                  >
                    {ch}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {!won && !lost && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitGuess();
          }}
          className="flex items-center gap-2 pt-1"
        >
          <input
            type="text"
            maxLength={target.length}
            value={currentGuess}
            onChange={(e) => {
              setCurrentGuess(e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase());
              setErrorMsg('');
            }}
            placeholder={`Type ${target.length} letters...`}
            className="flex-1 h-[42px] px-3.5 rounded-[10px] border border-[rgba(0,0,0,0.16)] text-[15px] font-semibold uppercase tracking-widest focus:border-[#0057ff] focus:outline-none"
          />
          <button
            type="submit"
            className="h-[42px] px-5 rounded-[10px] bg-[#0057ff] hover:bg-[#0049d7] text-white font-semibold text-[14px] whitespace-nowrap"
          >
            Guess
          </button>
        </form>
      )}

      {errorMsg && (
        <p className="text-[13px] font-semibold text-red-600 text-center">{errorMsg}</p>
      )}

      {(won || lost) && (
        <div
          className={`p-4 rounded-[12px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            won ? 'bg-[#f1f9f1]' : 'bg-[#ebf2ff]'
          }`}
        >
          <div>
            <p className="font-bold text-[15px] text-[rgba(0,0,0,0.88)]">
              {won ? `La ay! You solved ${target}!` : `Answer: ${target}`}
            </p>
            <p className="text-[13px] text-[rgba(0,0,0,0.64)]">
              Explore the full meaning and usage example.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectEntry(puzzle.slug);
              }}
              className="px-3.5 py-2 rounded-[8px] bg-white border border-[#0057ff] text-[#0057ff] text-[13px] font-semibold hover:bg-[#ebf2ff]"
            >
              View Entry
            </button>
            <button
              type="button"
              onClick={() => resetPuzzle(puzzleIdx + 1)}
              className="px-4 py-2 rounded-[8px] bg-[#0057ff] hover:bg-[#0049d7] text-white text-[13px] font-semibold"
            >
              Next Puzzle
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
