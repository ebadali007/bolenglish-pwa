import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  RotateCcw,
  Search,
} from 'lucide-react';
import { VOCAB_CATEGORIES, VOCAB_WORDS } from '../../data/vocabData.js';
import { useProgress } from '../../context/ProgressContext.jsx';
import { formatNextReviewUrdu, getSrsLabelUrdu, isDueForReview } from '../../utils/srs.js';
import { AudioButton } from '../layout/AudioButton.jsx';

export function VocabModule({ initialParams }) {
  const {
    vocab,
    toggleVocabBookmark,
    toggleVocabLearned,
    recordSrsResult,
    setLastVisited,
    markLessonComplete,
  } = useProgress();

  const [category, setCategory] = useState(
    initialParams?.itemId && VOCAB_CATEGORIES.includes(initialParams.itemId)
      ? initialParams.itemId
      : 'All'
  );
  const [statusFilter, setStatusFilter] = useState(initialParams?.status || 'all');
  const [mode, setMode] = useState(initialParams?.mode || 'list');
  const [search, setSearch] = useState('');

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setLastVisited({
      module: 'vocab',
      itemId: category === 'All' ? 'Daily Life' : category,
      title: 'Vocabulary Builder',
      subtitle: `${VOCAB_WORDS.length} high-frequency words`,
    });
    markLessonComplete('vocab:daily-life-start');
  }, [category, setLastVisited, markLessonComplete]);

  const filteredWords = useMemo(() => {
    const q = search.trim().toLowerCase();
    const now = Date.now();
    return VOCAB_WORDS.filter((w) => {
      if (category !== 'All' && w.category !== category) return false;
      const entry = vocab[w.id];
      if (statusFilter === 'learned' && !entry?.learned) return false;
      if (statusFilter === 'bookmarked' && !entry?.bookmarked) return false;
      if (statusFilter === 'due' && !isDueForReview(entry, now)) return false;
      if (
        q &&
        !w.word.toLowerCase().includes(q) &&
        !w.urduMeaning.toLowerCase().includes(q) &&
        !w.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, statusFilter, search, vocab]);

  useEffect(() => {
    setCardIndex(0);
    setFlipped(false);
  }, [category, statusFilter, search]);

  const safeIndex = filteredWords.length > 0 ? cardIndex % filteredWords.length : 0;
  const activeCard = filteredWords[safeIndex] || null;

  const handleFlashcardSrs = (remembered) => {
    if (!activeCard) return;
    recordSrsResult(activeCard.id, remembered);
    setFlipped(false);
    setCardIndex((prev) => (prev + 1) % Math.max(1, filteredWords.length));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Vocabulary Builder & SRS
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            80 high-frequency daily words (Oxford 3000 style) pronunciation hint, audio aur Spaced Repetition ke saath.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 self-start">
          <button
            type="button"
            onClick={() => setMode('list')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              mode === 'list'
                ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Cards
          </button>
          <button
            type="button"
            onClick={() => setMode('flashcard')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              mode === 'flashcard'
                ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Flashcards
          </button>
        </div>
      </div>

      {/* Search & Status Filters */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Word ya Roman Urdu matlab search karen..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-teal-500 outline-none text-sm"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'All' },
            { id: 'due', label: 'SRS Due' },
            { id: 'bookmarked', label: 'Saved' },
            { id: 'learned', label: 'Learned' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStatusFilter(s.id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer ${
                statusFilter === s.id
                  ? 'bg-slate-900 text-white dark:bg-teal-500 dark:text-slate-950'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {['All', ...VOCAB_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 cursor-pointer transition-all ${
              category === cat
                ? 'bg-teal-600 text-white'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredWords.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
          <p className="font-bold text-slate-700 dark:text-slate-200">
            Is filter mein koi word nahi mila.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setStatusFilter('all');
              setSearch('');
            }}
            className="text-xs font-bold text-teal-600 dark:text-teal-400 underline cursor-pointer"
          >
            Sab filters clear karen
          </button>
        </div>
      ) : mode === 'flashcard' && activeCard ? (
        <div className="max-w-lg mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>
              Card {safeIndex + 1} / {filteredWords.length}
            </span>
            <span>{activeCard.category} • {activeCard.cefr}</span>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="perspective-1000 cursor-pointer select-none"
          >
            <div className={`relative h-72 w-full preserve-3d ${flipped ? 'rotate-y-180' : ''}`}>
              {/* Front */}
              <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-slate-900 border-2 border-teal-200 dark:border-teal-800/80 shadow-md p-6 flex flex-col items-center justify-center text-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                  {activeCard.pos}
                </span>
                <div className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {activeCard.word}
                </div>
                <div className="text-sm font-mono text-teal-600 dark:text-teal-400">
                  /{activeCard.pronunciation}/
                </div>
                <AudioButton text={activeCard.word} size="sm" label="Listen" />
                <div className="text-[11px] text-slate-400 mt-1">
                  Tap card to reveal Roman Urdu meaning →
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-teal-700 to-emerald-600 text-white shadow-md p-6 flex flex-col items-center justify-center text-center gap-3">
                <div className="text-xs font-bold uppercase tracking-wider text-teal-100">
                  Roman Urdu Matlab
                </div>
                <div className="text-3xl font-extrabold">{activeCard.urduMeaning}</div>
                <div className="text-sm bg-white/15 rounded-xl px-4 py-2.5 space-y-1 max-w-sm">
                  <div className="font-bold">{activeCard.exampleEn}</div>
                  <div className="text-xs text-teal-50">{activeCard.exampleUr}</div>
                </div>
                <p className="text-[11px] text-teal-100/90">{activeCard.tipUr}</p>
              </div>
            </div>
          </div>

          {/* SRS Recall Controls */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleFlashcardSrs(false)}
              className="min-h-12 px-4 py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 font-bold text-sm cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 inline mr-1.5" />
              Review Again
            </button>
            <button
              type="button"
              onClick={() => handleFlashcardSrs(true)}
              className="min-h-12 px-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4 inline mr-1.5" />
              Yaad Hai ✓
            </button>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i - 1 + filteredWords.length) % filteredWords.length);
              }}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i + 1) % filteredWords.length);
              }}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredWords.map((w) => {
            const entry = vocab[w.id];
            const isBookmarked = Boolean(entry?.bookmarked);
            const isLearned = Boolean(entry?.learned);
            return (
              <article
                key={w.id}
                className={`rounded-2xl border p-4 space-y-2.5 transition-all ${
                  isLearned
                    ? 'bg-emerald-50/40 border-emerald-200/80 dark:bg-emerald-950/20 dark:border-emerald-900/60'
                    : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                        {w.word}
                      </h3>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {w.pos}
                      </span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                        {w.cefr}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-teal-700 dark:text-teal-400">
                      {w.urduMeaning}
                    </div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {w.word} → {w.pronunciation}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <AudioButton text={w.word} size="xs" iconOnly />
                    <button
                      type="button"
                      onClick={() => toggleVocabBookmark(w.id)}
                      aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark word'}
                      className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                        isBookmarked
                          ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300'
                          : 'bg-slate-100 text-slate-400 hover:text-amber-600 dark:bg-slate-800'
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 flex items-start justify-between gap-2">
                  <div className="text-xs space-y-0.5">
                    <div className="font-bold text-slate-800 dark:text-slate-100">{w.exampleEn}</div>
                    <div className="text-slate-500 dark:text-slate-400">{w.exampleUr}</div>
                  </div>
                  <AudioButton text={w.exampleEn} size="xs" iconOnly variant="secondary" />
                </div>

                {w.tipUr && (
                  <p className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 rounded-lg px-2.5 py-1.5">
                    <strong>Tip:</strong> {w.tipUr}
                  </p>
                )}

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] font-medium text-slate-400">
                    {entry ? `${getSrsLabelUrdu(entry.srsLevel)} • ${formatNextReviewUrdu(entry.nextReviewAt)}` : w.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => recordSrsResult(w.id, false)}
                      className="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300 text-[11px] font-bold cursor-pointer"
                    >
                      Review Again
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleVocabLearned(w.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                        isLearned
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {isLearned ? 'Learned ✓' : 'Mark Learned'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
