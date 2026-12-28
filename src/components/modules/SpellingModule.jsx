import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Headphones,
  RotateCcw,
  Shuffle,
  SpellCheck2,
  XCircle,
} from 'lucide-react';
import { SPELLING_RULES, SPELLING_WORDS } from '../../data/spellingData.js';
import { useProgress } from '../../context/ProgressContext.jsx';
import { AudioButton } from '../layout/AudioButton.jsx';

function shuffleLetters(word) {
  const arr = word.split('').map((ch, idx) => ({ ch, id: `${idx}-${ch}` }));
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = (i * 7 + 3) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.map((x) => x.ch).join('') === word && word.length > 1) {
    arr.reverse();
  }
  return arr;
}

export function SpellingModule({ initialItemId }) {
  const { markLessonComplete, recordQuizAnswer, setLastVisited } = useProgress();
  const [mode, setMode] = useState(
    ['rules', 'dictation', 'missing', 'unscramble'].includes(initialItemId)
      ? initialItemId
      : 'rules'
  );
  const [wordIdx, setWordIdx] = useState(0);

  // Dictation state
  const [dictInput, setDictInput] = useState('');
  const [dictResult, setDictResult] = useState(null);

  // Missing letters state
  const [missingVals, setMissingVals] = useState({});
  const [missingChecked, setMissingChecked] = useState(false);

  // Unscramble state
  const [pickedTiles, setPickedTiles] = useState([]);
  const [scrambleChecked, setScrambleChecked] = useState(false);

  const currentWord = SPELLING_WORDS[wordIdx % SPELLING_WORDS.length];
  const scrambledPool = useMemo(() => shuffleLetters(currentWord.word), [currentWord.word]);

  useEffect(() => {
    setLastVisited({
      module: 'spelling',
      itemId: mode,
      title: 'Spelling Mastery Lab',
      subtitle: 'Silent letters, Dictation & Scramble',
    });
  }, [mode, setLastVisited]);

  useEffect(() => {
    setDictInput('');
    setDictResult(null);
    setMissingVals({});
    setMissingChecked(false);
    setPickedTiles([]);
    setScrambleChecked(false);
  }, [wordIdx, mode]);

  const checkDictation = (e) => {
    e.preventDefault();
    if (!dictInput.trim()) return;
    const ok = dictInput.trim().toLowerCase() === currentWord.word.toLowerCase();
    setDictResult({ ok, typed: dictInput.trim().toLowerCase() });
    recordQuizAnswer(ok);
    markLessonComplete('spelling:practice-done');
  };

  const checkMissing = () => {
    const ok = currentWord.missingPositions.every(
      (pos) => (missingVals[pos] || '').toLowerCase() === currentWord.word[pos].toLowerCase()
    );
    setMissingChecked(true);
    recordQuizAnswer(ok);
    markLessonComplete('spelling:practice-done');
  };

  const builtWord = pickedTiles.map((t) => t.ch).join('');
  const checkScramble = () => {
    if (pickedTiles.length !== currentWord.word.length) return;
    const ok = builtWord.toLowerCase() === currentWord.word.toLowerCase();
    setScrambleChecked(true);
    recordQuizAnswer(ok);
    markLessonComplete('spelling:practice-done');
  };

  const nextWord = () => setWordIdx((i) => (i + 1) % SPELLING_WORDS.length);
  const prevWord = () => setWordIdx((i) => (i - 1 + SPELLING_WORDS.length) % SPELLING_WORDS.length);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Spelling Mastery Lab
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Silent letters, double letters, ie/ei aur -tion/-sion ki rules + 3 interactive spelling games!
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'rules', label: 'Spelling Rules', icon: BookOpen },
          { id: 'dictation', label: 'Listen & Type', icon: Headphones },
          { id: 'missing', label: 'Missing Letters', icon: SpellCheck2 },
          { id: 'unscramble', label: 'Unscramble', icon: Shuffle },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                mode === t.id
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* RULES TAB */}
      {mode === 'rules' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SPELLING_RULES.map((rule) => (
            <article
              key={rule.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3"
            >
              <h2 className="font-extrabold text-base text-teal-700 dark:text-teal-400">
                {rule.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {rule.urduSummary}
              </p>
              <div className="space-y-2 pt-1">
                {rule.patterns.map((p, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-xs flex flex-col gap-0.5"
                  >
                    <span className="font-extrabold text-slate-900 dark:text-white">{p.rule}</span>
                    <span className="font-mono text-teal-700 dark:text-teal-300">{p.examples}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* PRACTICE MODES HEADER */}
      {mode !== 'rules' && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300">
                Word {wordIdx + 1} / {SPELLING_WORDS.length}
              </span>
              <span className="text-xs font-semibold text-slate-500">{currentWord.category}</span>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={prevWord}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={nextWord}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase text-slate-400">Meaning (Roman Urdu)</div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                {currentWord.urduMeaning}
              </div>
              <div className="text-xs text-slate-500">Hint: {currentWord.pronunciation}</div>
            </div>
            <div className="flex items-center gap-2">
              <AudioButton text={currentWord.word} rate={0.75} size="sm" label="Slow" variant="secondary" />
              <AudioButton text={currentWord.word} rate={0.95} size="sm" label="Listen" variant="solid" />
            </div>
          </div>

          {/* DICTATION MODE */}
          {mode === 'dictation' && (
            <form onSubmit={checkDictation} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Audio sunein aur exact spelling type karen:
                </label>
                <input
                  type="text"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck="false"
                  value={dictInput}
                  onChange={(e) => setDictInput(e.target.value)}
                  placeholder="Type the English word here..."
                  className="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-700 focus:border-teal-500 outline-none text-lg font-mono font-bold tracking-wider"
                />
              </div>
              <button
                type="submit"
                className="w-full min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
              >
                Check Spelling
              </button>

              {dictResult && (
                <div
                  className={`p-4 rounded-2xl space-y-3 ${
                    dictResult.ok
                      ? 'bg-emerald-50 border border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800'
                      : 'bg-rose-50 border border-rose-200 dark:bg-rose-950/40 dark:border-rose-800'
                  }`}
                >
                  <div className="flex items-center gap-2 font-extrabold text-sm">
                    {dictResult.ok ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        <span className="text-emerald-800 dark:text-emerald-300">
                          Bilkul Sahi! "{currentWord.word}"
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-rose-600" />
                        <span className="text-rose-800 dark:text-rose-300">
                          Sahi spelling check karen:
                        </span>
                      </>
                    )}
                  </div>

                  {/* Letter-by-letter diff */}
                  <div className="flex flex-wrap gap-1.5">
                    {currentWord.word.split('').map((ch, idx) => {
                      const typedCh = dictResult.typed[idx];
                      const match = typedCh === ch;
                      return (
                        <div key={idx} className="text-center">
                          <div
                            className={`h-9 w-9 rounded-lg flex items-center justify-center font-mono font-extrabold text-base border ${
                              match
                                ? 'bg-emerald-100 border-emerald-400 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200'
                                : 'bg-rose-100 border-rose-400 text-rose-900 dark:bg-rose-900/60 dark:text-rose-200'
                            }`}
                          >
                            {ch.toUpperCase()}
                          </div>
                          {!match && (
                            <div className="text-[10px] font-mono text-rose-600 mt-0.5">
                              {typedCh ? typedCh.toUpperCase() : '·'}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <strong>Rule Tip:</strong> {currentWord.ruleTipUr}
                  </p>
                  <button
                    type="button"
                    onClick={nextWord}
                    className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Next Word →
                  </button>
                </div>
              )}
            </form>
          )}

          {/* MISSING LETTERS MODE */}
          {mode === 'missing' && (
            <div className="space-y-4">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Khali boxes mein sahi missing letters bharein:
              </div>
              <div className="flex flex-wrap justify-center gap-2 py-2">
                {currentWord.word.split('').map((ch, pos) => {
                  const isMissing = currentWord.missingPositions.includes(pos);
                  if (!isMissing) {
                    return (
                      <div
                        key={pos}
                        className="h-12 w-10 sm:w-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-mono font-extrabold text-lg text-slate-900 dark:text-white"
                      >
                        {ch.toUpperCase()}
                      </div>
                    );
                  }
                  const val = missingVals[pos] || '';
                  const isRight = missingChecked && val.toLowerCase() === ch.toLowerCase();
                  const isWrong = missingChecked && !isRight;
                  return (
                    <input
                      key={pos}
                      type="text"
                      maxLength={1}
                      value={val}
                      onChange={(e) =>
                        setMissingVals((prev) => ({ ...prev, [pos]: e.target.value.slice(-1) }))
                      }
                      aria-label={`Letter ${pos + 1}`}
                      className={`h-12 w-10 sm:w-11 rounded-xl text-center font-mono font-extrabold text-lg uppercase border-2 outline-none ${
                        isRight
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                          : isWrong
                            ? 'bg-rose-50 border-rose-500 text-rose-800'
                            : 'bg-white dark:bg-slate-950 border-teal-400 focus:ring-2 focus:ring-teal-500/30'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={checkMissing}
                className="w-full min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
              >
                Check Answer
              </button>

              {missingChecked && (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 space-y-2 text-sm">
                  <div className="font-extrabold">
                    Sahi lafz:{' '}
                    <span className="font-mono text-teal-700 dark:text-teal-300 uppercase tracking-wider">
                      {currentWord.word}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{currentWord.ruleTipUr}</p>
                  <button
                    type="button"
                    onClick={nextWord}
                    className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Next Word →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* UNSCRAMBLE MODE */}
          {mode === 'unscramble' && (
            <div className="space-y-4">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Neeche diye gaye letters ko sahi tarteeb mein tap karke word banayen:
              </div>

              {/* Answer slots */}
              <div className="min-h-16 p-3 rounded-2xl border-2 border-dashed border-teal-300 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20 flex flex-wrap items-center justify-center gap-2">
                {pickedTiles.length === 0 ? (
                  <span className="text-xs text-slate-400">Tap letters below...</span>
                ) : (
                  pickedTiles.map((tile) => (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => {
                        setScrambleChecked(false);
                        setPickedTiles((prev) => prev.filter((t) => t.id !== tile.id));
                      }}
                      className="h-11 w-10 rounded-xl bg-teal-600 text-white font-mono font-extrabold text-base uppercase shadow-xs cursor-pointer active:scale-95"
                    >
                      {tile.ch}
                    </button>
                  ))
                )}
              </div>

              {/* Scrambled bank */}
              <div className="flex flex-wrap justify-center gap-2">
                {scrambledPool.map((tile) => {
                  const used = pickedTiles.some((p) => p.id === tile.id);
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      disabled={used}
                      onClick={() => {
                        setScrambleChecked(false);
                        setPickedTiles((prev) => [...prev, tile]);
                      }}
                      className={`h-11 w-10 rounded-xl font-mono font-extrabold text-base uppercase border transition-all cursor-pointer ${
                        used
                          ? 'opacity-25 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 hover:border-teal-500 active:scale-95'
                      }`}
                    >
                      {tile.ch}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPickedTiles([]);
                    setScrambleChecked(false);
                  }}
                  className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" /> Clear
                </button>
                <button
                  type="button"
                  onClick={checkScramble}
                  disabled={pickedTiles.length !== currentWord.word.length}
                  className="flex-1 min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold text-sm cursor-pointer"
                >
                  Check Word
                </button>
              </div>

              {scrambleChecked && (
                <div
                  className={`p-4 rounded-2xl space-y-2 text-sm ${
                    builtWord.toLowerCase() === currentWord.word.toLowerCase()
                      ? 'bg-emerald-50 border border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800'
                      : 'bg-rose-50 border border-rose-200 dark:bg-rose-950/40 dark:border-rose-800'
                  }`}
                >
                  <div className="font-extrabold">
                    {builtWord.toLowerCase() === currentWord.word.toLowerCase()
                      ? `Shabash! Sahi banaya: ${currentWord.word.toUpperCase()}`
                      : `Kareeb the! Sahi spelling: ${currentWord.word.toUpperCase()}`}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{currentWord.ruleTipUr}</p>
                  <button
                    type="button"
                    onClick={nextWord}
                    className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Next Word →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
