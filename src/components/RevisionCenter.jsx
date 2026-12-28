import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { VOCAB_WORDS } from '../data/vocabData.js';
import { GRAMMAR_LESSONS } from '../data/grammarData.js';
import { HELPING_VERBS } from '../data/helpingVerbsData.js';
import { PRONUNCIATION_WORDS } from '../data/pronunciationData.js';
import { formatNextReviewUrdu, getSrsLabelUrdu } from '../utils/srs.js';
import { AudioButton } from './layout/AudioButton.jsx';

export function RevisionCenter({ initialParams, onNavigate }) {
  const {
    vocab,
    dueWordIds,
    bookmarkedWordIds,
    recordSrsResult,
    toggleVocabBookmark,
    resetProgress,
  } = useProgress();

  const [tab, setTab] = useState(initialParams?.tab || 'search');
  const [query, setQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const dueWords = useMemo(
    () => VOCAB_WORDS.filter((w) => dueWordIds.includes(w.id)),
    [dueWordIds]
  );

  const bookmarkedWords = useMemo(
    () => VOCAB_WORDS.filter((w) => bookmarkedWordIds.includes(w.id)),
    [bookmarkedWordIds]
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { words: [], grammar: [], verbs: [], pron: [] };
    return {
      words: VOCAB_WORDS.filter(
        (w) =>
          w.word.toLowerCase().includes(q) ||
          w.urduMeaning.toLowerCase().includes(q) ||
          w.category.toLowerCase().includes(q)
      ),
      grammar: GRAMMAR_LESSONS.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.urduTitle.toLowerCase().includes(q) ||
          g.romanUrduExplanation.toLowerCase().includes(q)
      ),
      verbs: HELPING_VERBS.filter(
        (v) =>
          v.verb.toLowerCase().includes(q) ||
          v.urduMeaning.toLowerCase().includes(q) ||
          v.kab.toLowerCase().includes(q)
      ),
      pron: PRONUNCIATION_WORDS.filter(
        (p) =>
          p.word.toLowerCase().includes(q) ||
          p.urduMeaning.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  const totalMatches =
    searchResults.words.length +
    searchResults.grammar.length +
    searchResults.verbs.length +
    searchResults.pron.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Revision & Global Search
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Apne saved alfaaz, SRS review, aur saari grammar summaries ek hi jagah revise karen.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'search', label: 'Search', icon: Search },
          { id: 'srs', label: `SRS Due (${dueWords.length})`, icon: RotateCcw },
          { id: 'bookmarks', label: `Bookmarks (${bookmarkedWords.length})`, icon: Bookmark },
          { id: 'summaries', label: 'Grammar Cheat Cards', icon: BookOpen },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-teal-300'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* SEARCH TAB */}
      {tab === 'search' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="h-5 w-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search English ya Roman Urdu (e.g. 'present', 'should', 'bukhar', 'knife')..."
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {!query.trim() ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center">
              <Search className="h-8 w-8 mx-auto text-teal-500 mb-2" />
              <p className="font-bold text-slate-700 dark:text-slate-200">
                Koi bhi English word, Urdu matlab, tense ya helping verb dhoondein.
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {['present', 'should', 'receipt', 'breakfast', 'articles', 'comfortable'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 hover:bg-teal-50 text-slate-600 hover:text-teal-700 dark:bg-slate-800 dark:text-slate-300 cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          ) : totalMatches === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
              "{query}" ke liye koi result nahi mila. Koi aur spelling ya chhota lafz try karen.
            </div>
          ) : (
            <div className="space-y-4">
              {searchResults.words.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Vocabulary ({searchResults.words.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {searchResults.words.map((w) => (
                      <div
                        key={w.id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3.5"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 dark:text-white">{w.word}</div>
                          <div className="text-xs text-teal-600 dark:text-teal-400 font-semibold">
                            {w.urduMeaning}
                          </div>
                          <div className="text-[11px] text-slate-500">{w.pronunciation} • {w.category}</div>
                        </div>
                        <AudioButton text={w.word} size="xs" iconOnly />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.grammar.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Grammar Lessons ({searchResults.grammar.length})
                  </h3>
                  <div className="space-y-2">
                    {searchResults.grammar.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => onNavigate('grammar', { itemId: g.id })}
                        className="w-full text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-teal-300 p-3.5 cursor-pointer"
                      >
                        <div className="font-bold text-sm text-slate-900 dark:text-white">
                          {g.title} <span className="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300">{g.cefr}</span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{g.urduTitle}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.verbs.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Helping Verbs ({searchResults.verbs.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {searchResults.verbs.map((v) => (
                      <button
                        key={v.verb}
                        type="button"
                        onClick={() => onNavigate('helping-verbs', { itemId: 'guide' })}
                        className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-amber-300 p-3.5 cursor-pointer"
                      >
                        <div className="font-extrabold text-teal-700 dark:text-teal-400">{v.verb}</div>
                        <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{v.urduMeaning}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.pron.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Pronunciation ({searchResults.pron.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {searchResults.pron.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3.5"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{p.word}</div>
                          <div className="text-xs font-mono text-teal-600 dark:text-teal-400">
                            {p.syllableGuide}
                          </div>
                        </div>
                        <AudioButton text={p.word} rate={0.75} size="xs" label="Slow" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SRS DUE TAB */}
      {tab === 'srs' && (
        <div className="space-y-3">
          {dueWords.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
              <Check className="h-10 w-10 mx-auto text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 p-2 rounded-full" />
              <p className="font-bold text-slate-800 dark:text-slate-100">
                Abhi koi SRS word review ke liye due nahi hai!
              </p>
              <p className="text-xs text-slate-500">
                Vocabulary Builder mein words ko "Review Again" ya "Learned" mark karen taake Spaced Repetition unhein sahi waqt par wapis laaye.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('vocab', { mode: 'flashcard' })}
                className="mt-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold cursor-pointer"
              >
                Flashcards kholein
              </button>
            </div>
          ) : (
            dueWords.map((w) => {
              const entry = vocab[w.id];
              return (
                <div
                  key={w.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-amber-900/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-base text-slate-900 dark:text-white">
                        {w.word}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 font-semibold">
                        {getSrsLabelUrdu(entry?.srsLevel)}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">
                      {w.urduMeaning} <span className="text-xs font-normal text-slate-500">({w.pronunciation})</span>
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{w.exampleEn}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <AudioButton text={w.word} size="xs" iconOnly />
                    <button
                      type="button"
                      onClick={() => recordSrsResult(w.id, false)}
                      className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300 text-xs font-bold cursor-pointer"
                    >
                      Bhool gaya
                    </button>
                    <button
                      type="button"
                      onClick={() => recordSrsResult(w.id, true)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-bold cursor-pointer"
                    >
                      Yaad tha ✓
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* BOOKMARKS TAB */}
      {tab === 'bookmarks' && (
        <div className="space-y-3">
          {bookmarkedWords.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center">
              <Bookmark className="h-8 w-8 mx-auto text-slate-300 mb-2" />
              <p className="font-bold text-slate-700 dark:text-slate-200">
                Abhi koi word bookmark nahi hai.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Mushkil alfaaz par bookmark icon dabayen taake woh yahan save rahein.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {bookmarkedWords.map((w) => {
                const entry = vocab[w.id];
                return (
                  <div
                    key={w.id}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-extrabold text-slate-900 dark:text-white">{w.word}</div>
                        <div className="text-sm font-semibold text-teal-600 dark:text-teal-400">
                          {w.urduMeaning}
                        </div>
                        <div className="text-[11px] text-slate-500">{w.pronunciation} • {formatNextReviewUrdu(entry?.nextReviewAt)}</div>
                      </div>
                      <div className="flex gap-1.5">
                        <AudioButton text={w.word} size="xs" iconOnly />
                        <button
                          type="button"
                          onClick={() => toggleVocabBookmark(w.id)}
                          aria-label="Remove bookmark"
                          className="h-8 w-8 rounded-lg flex items-center justify-center bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400 cursor-pointer"
                        >
                          <Bookmark className="h-4 w-4 fill-current" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-2">
                      {w.exampleEn} — <span className="text-slate-500">{w.exampleUr}</span>
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* GRAMMAR CHEAT CARDS TAB */}
      {tab === 'summaries' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {GRAMMAR_LESSONS.map((lesson) => (
            <div
              key={lesson.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                    {lesson.cefr} • #{lesson.order}
                  </span>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-1">
                    {lesson.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('grammar', { itemId: lesson.id })}
                  className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline shrink-0 cursor-pointer"
                >
                  Open →
                </button>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2 font-mono text-[11px] text-slate-700 dark:text-slate-200">
                {lesson.formulas.affirmative}
              </div>
              <ul className="space-y-1">
                {lesson.summaryPoints.map((pt, i) => (
                  <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex gap-2">
                    <span className="text-teal-500 font-bold">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Reset Local Progress */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Saari progress aap ke phone/browser ke <code className="font-mono text-[11px]">localStorage</code> mein mehfooz hai (login ki zaroorat nahi).
        </p>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Reset Progress
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-rose-600">Pakka delete karen?</span>
            <button
              type="button"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
              className="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
            >
              Haan, Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-xs font-bold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
