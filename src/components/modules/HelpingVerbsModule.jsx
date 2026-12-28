import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, Table2, XCircle, Zap } from 'lucide-react';
import {
  HELPING_VERB_DRILL,
  HELPING_VERB_GROUPS,
  HELPING_VERBS,
  SUBJECT_VERB_CHART,
} from '../../data/helpingVerbsData.js';
import { useProgress } from '../../context/ProgressContext.jsx';
import { AudioButton } from '../layout/AudioButton.jsx';

export function HelpingVerbsModule({ initialItemId }) {
  const { markLessonComplete, recordQuizAnswer, setLastVisited } = useProgress();
  const [subTab, setSubTab] = useState(
    initialItemId === 'drill' ? 'drill' : initialItemId === 'chart' ? 'chart' : 'guide'
  );
  const [groupFilter, setGroupFilter] = useState('all');
  const [selectedSubjectIdx, setSelectedSubjectIdx] = useState(0);

  // Drill state
  const [drillIdx, setDrillIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [drillFinished, setDrillFinished] = useState(false);

  useEffect(() => {
    setLastVisited({
      module: 'helping-verbs',
      itemId: subTab,
      title: 'Helping Verbs Guide',
      subtitle: 'is/am/are, do/does & Modals',
    });
  }, [subTab, setLastVisited]);

  const filteredVerbs =
    groupFilter === 'all'
      ? HELPING_VERBS
      : HELPING_VERBS.filter((v) => v.group === groupFilter);

  const currentQ = HELPING_VERB_DRILL[drillIdx];
  const activeSubject = SUBJECT_VERB_CHART[selectedSubjectIdx];

  const handleDrillPick = (opt) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(opt);
    const ok = opt === currentQ.answer;
    if (ok) setScore((s) => s + 1);
    recordQuizAnswer(ok);
  };

  const handleNextDrill = () => {
    if (drillIdx + 1 >= HELPING_VERB_DRILL.length) {
      setDrillFinished(true);
      markLessonComplete('hv:drill-done');
    } else {
      setDrillIdx((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  const restartDrill = () => {
    setDrillIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setDrillFinished(false);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Helping Verbs Guide (Kab, Kese, Kahan)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          To Be, To Do, To Have aur Modals ka complete Roman Urdu reference, Subject-Verb chart aur interactive drill.
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {[
          { id: 'guide', label: 'Verb Guide (20)', icon: Zap },
          { id: 'chart', label: 'Subject-Verb Chart', icon: Table2 },
          { id: 'drill', label: 'Pick Correct Verb Drill', icon: CheckCircle2 },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                subTab === t.id
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* VERB GUIDE TAB */}
      {subTab === 'guide' && (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {HELPING_VERB_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroupFilter(g.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 cursor-pointer ${
                  groupFilter === g.id
                    ? 'bg-slate-900 text-white dark:bg-teal-500 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredVerbs.map((item) => (
              <article
                key={item.verb}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-extrabold text-teal-700 dark:text-teal-400">
                        {item.verb}
                      </span>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {item.group}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                      Matlab: {item.urduMeaning}
                    </p>
                  </div>
                  <AudioButton text={item.verb} size="xs" iconOnly />
                </div>

                <div className="space-y-2 text-xs leading-relaxed">
                  <div className="p-2.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/35">
                    <span className="font-extrabold text-teal-800 dark:text-teal-300">Kab: </span>
                    <span className="text-slate-700 dark:text-slate-200">{item.kab}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <span className="font-extrabold text-slate-800 dark:text-slate-200">Kese: </span>
                    <span className="text-slate-600 dark:text-slate-300">{item.kese}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <span className="font-extrabold text-slate-800 dark:text-slate-200">Kahan: </span>
                    <span className="text-slate-600 dark:text-slate-300">{item.kahan}</span>
                  </div>
                </div>

                {item.contractions && (
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Short forms: <span className="text-teal-700 dark:text-teal-300 font-semibold">{item.contractions}</span>
                  </div>
                )}

                <div className="space-y-1.5 border-t border-slate-100 dark:border-slate-800 pt-2.5">
                  {item.examples.map((ex, i) => (
                    <div key={i} className="flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <span className="font-bold text-slate-800 dark:text-slate-100">{ex.en}</span>
                        <span className="text-slate-500 dark:text-slate-400"> — {ex.ur}</span>
                      </div>
                      <AudioButton text={ex.en} size="xs" iconOnly variant="secondary" />
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/60 px-3 py-2 text-[11px] text-amber-900 dark:text-amber-200">
                  <strong>Tip:</strong> {item.mistakeTipUr}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* SUBJECT-VERB PAIRING CHART */}
      {subTab === 'chart' && (
        <div className="space-y-4">
          {/* Interactive Quick Picker */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <div>
              <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                Interactive Pairing Checker
              </h2>
              <p className="text-xs text-slate-500">
                Koi bhi Subject tap karen aur dekhein uske saath konsa helping verb lagta hai!
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SUBJECT_VERB_CHART.map((row, idx) => (
                <button
                  key={row.subject}
                  type="button"
                  onClick={() => setSelectedSubjectIdx(idx)}
                  className={`px-4 py-2.5 min-h-11 rounded-xl font-bold text-sm cursor-pointer transition-all ${
                    selectedSubjectIdx === idx
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {row.subject}
                  <span className="ml-1.5 text-[11px] opacity-80">({row.urdu})</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { label: 'To Be (Present)', value: activeSubject.toBePresent },
                { label: 'To Be (Past)', value: activeSubject.toBePast },
                { label: 'To Do (Present)', value: activeSubject.toDoPresent },
                { label: 'To Do (Past)', value: activeSubject.toDoPast },
                { label: 'To Have (Present)', value: activeSubject.toHavePresent },
                { label: 'To Have (Past)', value: activeSubject.toHavePast },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/60 p-3 text-center"
                >
                  <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                    {cell.label}
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
                    {activeSubject.subject} → {cell.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full Matrix Table */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm min-w-[620px]">
                <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-4 py-3 font-extrabold">Subject</th>
                    <th className="px-3 py-3 font-bold">To Be (Now)</th>
                    <th className="px-3 py-3 font-bold">To Be (Past)</th>
                    <th className="px-3 py-3 font-bold">To Do (Now)</th>
                    <th className="px-3 py-3 font-bold">To Have (Now)</th>
                    <th className="px-3 py-3 font-bold">Past (Do / Have)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {SUBJECT_VERB_CHART.map((row) => (
                    <tr key={row.subject} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                      <td className="px-4 py-3 font-extrabold text-teal-700 dark:text-teal-400">
                        {row.subject}{' '}
                        <span className="text-[11px] font-normal text-slate-500">({row.urdu})</span>
                      </td>
                      <td className="px-3 py-3 font-bold">{row.toBePresent}</td>
                      <td className="px-3 py-3 font-semibold">{row.toBePast}</td>
                      <td className="px-3 py-3 font-bold">{row.toDoPresent}</td>
                      <td className="px-3 py-3 font-bold">{row.toHavePresent}</td>
                      <td className="px-3 py-3 font-mono text-xs">{row.toDoPast} / {row.toHavePast}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800">
              <strong>Modals Note:</strong> will, can, could, may, might, should, must, would sab subjects ke saath BILKUL SAME rehte hain (+ V1)!
            </div>
          </div>
        </div>
      )}

      {/* INTERACTIVE DRILL */}
      {subTab === 'drill' && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 space-y-5">
          {drillFinished ? (
            <div className="text-center space-y-4 py-4">
              <div className="h-16 w-16 mx-auto rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Drill Complete! Score: {score} / {HELPING_VERB_DRILL.length}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                {score >= 16
                  ? 'Zabardast! Aap ki helping verbs par pakar bohat mazboot hai!'
                  : 'Achhi practice! Verb Guide aur Pairing Chart dobara dekh kar ek aur round lagayen.'}
              </p>
              <button
                type="button"
                onClick={restartDrill}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Practice Again
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                <span className="text-teal-700 dark:text-teal-400">
                  Question {drillIdx + 1} / {HELPING_VERB_DRILL.length}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                  Score: {score}
                </span>
              </div>

              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-teal-600 transition-all duration-300"
                  style={{ width: `${((drillIdx + 1) / HELPING_VERB_DRILL.length) * 100}%` }}
                />
              </div>

              <div className="space-y-2 py-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
                    {selectedOpt
                      ? currentQ.sentence.replace('___', currentQ.answer)
                      : currentQ.sentence}
                  </div>
                  <AudioButton
                    text={currentQ.sentence.replace('___', currentQ.answer)}
                    size="xs"
                    iconOnly
                  />
                </div>
                <p className="text-sm font-medium text-teal-700 dark:text-teal-400">
                  Hint: {currentQ.urduHint}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {currentQ.options.map((opt) => {
                  const answered = selectedOpt !== null;
                  let cls =
                    'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-400 text-slate-900 dark:text-white';
                  if (answered) {
                    if (opt === currentQ.answer) {
                      cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
                    } else if (opt === selectedOpt) {
                      cls = 'bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
                    } else {
                      cls = 'opacity-50 border-slate-200 dark:border-slate-800';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleDrillPick(opt)}
                      className={`min-h-12 px-4 py-3 rounded-2xl border-2 text-base font-extrabold transition-all cursor-pointer active:scale-95 ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="space-y-3 animate-fade-in">
                  <div
                    className={`p-3.5 rounded-xl flex items-start gap-2.5 text-sm ${
                      selectedOpt === currentQ.answer
                        ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                    }`}
                  >
                    {selectedOpt === currentQ.answer ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
                    )}
                    <div>
                      <strong>
                        {selectedOpt === currentQ.answer ? 'Bilkul Sahi!' : `Sahi jawab: "${currentQ.answer}"`}
                      </strong>{' '}
                      — {currentQ.explanationUr}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextDrill}
                    className="w-full min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
                  >
                    {drillIdx + 1 >= HELPING_VERB_DRILL.length ? 'Finish & See Score' : 'Next Question →'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
