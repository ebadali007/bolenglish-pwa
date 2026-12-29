import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  MessageSquare,
  Puzzle,
  RotateCcw,
  Sparkles,
  Star,
  Type,
  XCircle,
} from 'lucide-react';
import {
  BLANK_DRILLS,
  LISTEN_PICK_DRILLS,
  REPLY_QUIZ_DRILLS,
  SENTENCE_BUILDER_DRILLS,
} from '../data/practiceData.js';
import { useProgress } from '../context/ProgressContext.jsx';
import { AudioButton } from './layout/AudioButton.jsx';

function shuffleStable(words, seedText = '') {
  const arr = words.map((word, idx) => ({ word, id: `${idx}-${word}` }));
  let seed = 23;
  for (let i = 0; i < seedText.length; i += 1) {
    seed = (seed * 31 + seedText.charCodeAt(i)) % 991;
  }
  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (seed * 19 + 7) % 991;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const MODES = [
  { id: 'builder', label: 'Jumla Banayen', sub: 'Word Tiles (18)', icon: Puzzle },
  { id: 'reply', label: 'Kya Jawab Dein?', sub: 'Real Replies (15)', icon: MessageSquare },
  { id: 'blank', label: 'Fill the Blank', sub: 'Daily Grammar (15)', icon: Type },
  { id: 'listen', label: 'Suno & Chuno', sub: 'Quick Audio (12)', icon: Headphones },
];

export function PracticeView({ initialItemId }) {
  const { xp, recordQuizAnswer, addXp } = useProgress();
  const [mode, setMode] = useState(
    MODES.some((m) => m.id === initialItemId) ? initialItemId : 'builder'
  );
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Builder state
  const [pickedTiles, setPickedTiles] = useState([]);
  // Choice / blank state
  const [pickedAnswer, setPickedAnswer] = useState(null);
  // Shared check result
  const [checked, setChecked] = useState(null); // { ok }

  const list =
    mode === 'builder'
      ? SENTENCE_BUILDER_DRILLS
      : mode === 'reply'
        ? REPLY_QUIZ_DRILLS
        : mode === 'blank'
          ? BLANK_DRILLS
          : LISTEN_PICK_DRILLS;

  const item = list[index] || list[0];

  const builderPool = useMemo(() => {
    if (mode !== 'builder' || !item) return [];
    const baseWords = Array.isArray(item.words) ? item.words : [];
    const extra = Array.isArray(item.distractors) ? item.distractors : [];
    return shuffleStable([...baseWords, ...extra], item.id);
  }, [mode, item]);

  useEffect(() => {
    if (initialItemId && MODES.some((m) => m.id === initialItemId)) {
      setMode(initialItemId);
      setIndex(0);
      setScore(0);
      setFinished(false);
      setPickedTiles([]);
      setPickedAnswer(null);
      setChecked(null);
    }
  }, [initialItemId]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setIndex(0);
    setScore(0);
    setFinished(false);
    setPickedTiles([]);
    setPickedAnswer(null);
    setChecked(null);
  };

  const resetCurrent = () => {
    setPickedTiles([]);
    setPickedAnswer(null);
    setChecked(null);
  };

  const advance = () => {
    if (index + 1 >= list.length) {
      setFinished(true);
      addXp(25);
    } else {
      setIndex((i) => i + 1);
      resetCurrent();
    }
  };

  const handleCheckBuilder = () => {
    if (checked) return;
    const expected = (item.words || []).join(' ');
    const ok =
      pickedTiles.map((t) => t.word).join(' ').toLowerCase() ===
      expected.toLowerCase();
    setChecked({ ok });
    if (ok) setScore((s) => s + 1);
    recordQuizAnswer(ok);
  };

  const formatFilledBlank = (sentence, answer) => {
    if (!sentence) return '';
    if (!answer) return sentence;
    if (answer.startsWith('(')) {
      return sentence.replace(/\s*___\s*/g, ' ').replace(/\s+/g, ' ').trim();
    }
    return sentence.replace('___', answer);
  };

  const handlePickOption = (val, isCorrect) => {
    if (checked) return;
    setPickedAnswer(val);
    setChecked({ ok: isCorrect });
    if (isCorrect) setScore((s) => s + 1);
    recordQuizAnswer(isCorrect);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Practice Arena
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Sirf parhna nahi — khud jumle banao, suno aur jawab do!
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 text-xs font-extrabold border border-amber-200/80 dark:border-amber-800/70">
          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
          {xp} XP
        </div>
      </div>

      {/* Mode Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {MODES.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => switchMode(m.id)}
              className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                active
                  ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-200/80 dark:border-slate-800 hover:border-teal-300'
              }`}
            >
              <Icon className={`h-5 w-5 mb-1.5 ${active ? 'text-white' : 'text-teal-600 dark:text-teal-400'}`} />
              <div className="text-xs sm:text-sm font-extrabold leading-tight">{m.label}</div>
              <div className={`text-[11px] mt-0.5 ${active ? 'text-teal-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {m.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Drill Card */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 space-y-5">
        {finished ? (
          <div className="text-center space-y-4 py-4 animate-fade-in">
            <div className="text-5xl">🏆</div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Round Complete! Score: {score} / {list.length}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Shabash! Bonus <strong>+25 XP</strong> mil gaya. Roz ek chhota round aap ki English ko bohat tez behtar karega!
            </p>
            <button
              type="button"
              onClick={() => switchMode(mode)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Dobara Khelein
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-teal-700 dark:text-teal-400">
                Question {index + 1} / {list.length}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                Score: {score}
              </span>
            </div>

            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-600 to-emerald-500 transition-all duration-300"
                style={{ width: `${((index + 1) / list.length) * 100}%` }}
              />
            </div>

            {/* BUILDER MODE */}
            {mode === 'builder' && (
              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {item.level} • Roman Urdu se English banayen
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                    “{item.promptUr}”
                  </h2>
                </div>

                <div className="min-h-16 p-3 rounded-2xl border-2 border-dashed border-teal-300 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20 flex flex-wrap gap-2 items-center">
                  {pickedTiles.length === 0 ? (
                    <span className="text-xs text-slate-400">Sahi tarteeb mein words tap karen...</span>
                  ) : (
                    pickedTiles.map((tile) => (
                      <button
                        key={tile.id}
                        type="button"
                        disabled={Boolean(checked)}
                        onClick={() => setPickedTiles((prev) => prev.filter((t) => t.id !== tile.id))}
                        className="px-3.5 py-2 rounded-xl bg-teal-600 text-white font-bold text-sm cursor-pointer active:scale-95"
                      >
                        {tile.word}
                      </button>
                    ))
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {builderPool.map((tile) => {
                    const used = pickedTiles.some((t) => t.id === tile.id);
                    return (
                      <button
                        key={tile.id}
                        type="button"
                        disabled={used || Boolean(checked)}
                        onClick={() => setPickedTiles((prev) => [...prev, tile])}
                        className={`px-3.5 py-2.5 min-h-11 rounded-xl font-bold text-sm border-2 transition-all cursor-pointer ${
                          used
                            ? 'opacity-25 bg-slate-100 border-slate-200 dark:bg-slate-800 dark:border-slate-700'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-500 active:scale-95'
                        }`}
                      >
                        {tile.word}
                      </button>
                    );
                  })}
                </div>

                {!checked ? (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPickedTiles([])}
                      className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Clear
                    </button>
                    <button
                      type="button"
                      disabled={pickedTiles.length === 0}
                      onClick={handleCheckBuilder}
                      className="flex-1 min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold text-sm cursor-pointer"
                    >
                      Check Jumla
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 animate-fade-in">
                    <div
                      className={`p-4 rounded-2xl flex items-start justify-between gap-2 text-sm ${
                        checked.ok
                          ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                          : 'bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="font-extrabold flex items-center gap-1.5">
                          {checked.ok ? (
                            <>
                              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                              Shabash! Bilkul Sahi!
                            </>
                          ) : (
                            <>
                              <XCircle className="h-5 w-5 text-rose-600" />
                              Sahi: “{item.answer || (item.words || []).join(' ')}”
                            </>
                          )}
                        </div>
                        <p className="text-xs opacity-90">{item.whyUr}</p>
                      </div>
                      <AudioButton text={item.answer || (item.words || []).join(' ')} size="xs" iconOnly />
                    </div>
                    <button
                      type="button"
                      onClick={advance}
                      className="w-full min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
                    >
                      {index + 1 >= list.length ? 'Finish & Collect +25 XP' : 'Next Jumla →'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* REPLY QUIZ MODE */}
            {mode === 'reply' && (
              <div className="space-y-4">
                <p className="text-xs font-bold text-teal-700 dark:text-teal-400">
                  {item.situationUr}
                </p>
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 p-4 flex items-center justify-between gap-3">
                  <span className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                    “{item.theySay}”
                  </span>
                  <AudioButton text={item.theySay} size="xs" iconOnly />
                </div>
                <div className="text-xs font-bold text-slate-500">Aap kya jawab denge?</div>
                <div className="space-y-2">
                  {item.options.map((opt, idx) => {
                    let cls =
                      'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-400';
                    if (checked) {
                      if (idx === item.answerIndex) {
                        cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
                      } else if (idx === pickedAnswer) {
                        cls = 'bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
                      } else {
                        cls = 'opacity-50 border-slate-200 dark:border-slate-800';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handlePickOption(idx, idx === item.answerIndex)}
                        className={`w-full text-left px-4 py-3 min-h-11 rounded-xl border-2 text-sm font-bold cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {checked && (
                  <div className="space-y-3 animate-fade-in">
                    <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-start gap-2">
                      <Sparkles className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>{checked.ok ? 'Perfect!' : 'Note:'}</strong> {item.explanationUr}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={advance}
                      className="w-full min-h-12 rounded-2xl bg-teal-600 text-white font-bold text-sm cursor-pointer"
                    >
                      {index + 1 >= list.length ? 'Finish & Collect +25 XP' : 'Next Situation →'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* FILL IN THE BLANK MODE */}
            {mode === 'blank' && (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
                      {checked
                        ? formatFilledBlank(item.sentence, item.answer)
                        : item.sentence}
                    </div>
                    <p className="text-sm font-medium text-teal-700 dark:text-teal-400">
                      Hint: {item.urduHint}
                    </p>
                  </div>
                  <AudioButton text={formatFilledBlank(item.sentence, item.answer)} size="xs" iconOnly />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {item.options.map((opt) => {
                    let cls =
                      'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-400';
                    if (checked) {
                      if (opt === item.answer) {
                        cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
                      } else if (opt === pickedAnswer) {
                        cls = 'bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
                      } else {
                        cls = 'opacity-50 border-slate-200 dark:border-slate-800';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handlePickOption(opt, opt === item.answer)}
                        className={`min-h-12 px-4 py-3 rounded-2xl border-2 font-extrabold text-sm cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {checked && (
                  <div className="space-y-3 animate-fade-in">
                    <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-100">
                      <strong>{checked.ok ? 'Sahi!' : `Sahi: "${item.answer}"`}</strong> — {item.explanationUr}
                    </div>
                    <button
                      type="button"
                      onClick={advance}
                      className="w-full min-h-12 rounded-2xl bg-teal-600 text-white font-bold text-sm cursor-pointer"
                    >
                      {index + 1 >= list.length ? 'Finish & Collect +25 XP' : 'Next Blank →'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* LISTEN & PICK MODE */}
            {mode === 'listen' && (
              <div className="space-y-4">
                <div className="rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-900/60 p-5 text-center space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                    Pehle audio sunein, phir sahi matlab chunein!
                  </p>
                  <div className="flex items-center justify-center gap-2.5">
                    <AudioButton text={item.audioText} rate={0.72} size="md" variant="secondary" label="Slow" />
                    <AudioButton text={item.audioText} rate={0.95} size="md" variant="solid" label="Listen" />
                  </div>
                  {checked && (
                    <p className="text-sm font-bold text-teal-950 dark:text-teal-100 pt-1">
                      “{item.audioText}”
                    </p>
                  )}
                </div>

                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {item.questionUr}
                </h2>
                <div className="grid sm:grid-cols-2 gap-2">
                  {item.options.map((opt, idx) => {
                    let cls =
                      'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-400';
                    if (checked) {
                      if (idx === item.answerIndex) {
                        cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
                      } else if (idx === pickedAnswer) {
                        cls = 'bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
                      } else {
                        cls = 'opacity-50 border-slate-200 dark:border-slate-800';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handlePickOption(idx, idx === item.answerIndex)}
                        className={`text-left px-4 py-3 min-h-11 rounded-xl border-2 text-xs sm:text-sm font-bold cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {checked && (
                  <div className="space-y-3 animate-fade-in">
                    <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm">
                      <strong>{checked.ok ? 'Sahi suna!' : 'Dubara sun kar note karen:'}</strong> {item.explanationUr}
                    </div>
                    <button
                      type="button"
                      onClick={advance}
                      className="w-full min-h-12 rounded-2xl bg-teal-600 text-white font-bold text-sm cursor-pointer"
                    >
                      {index + 1 >= list.length ? 'Finish & Collect +25 XP' : 'Next Audio →'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
