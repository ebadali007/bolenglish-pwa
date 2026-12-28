import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { GRAMMAR_LESSONS } from '../../data/grammarData.js';
import { useProgress } from '../../context/ProgressContext.jsx';
import { AudioButton } from '../layout/AudioButton.jsx';

export function GrammarModule({ initialItemId }) {
  const { completedLessons, markLessonComplete, recordQuizAnswer, setLastVisited } = useProgress();

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [cefrFilter, setCefrFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(initialItemId || null);
  const [quizAnswers, setQuizAnswers] = useState({});

  useEffect(() => {
    if (initialItemId && GRAMMAR_LESSONS.some((l) => l.id === initialItemId)) {
      setSelectedId(initialItemId);
    }
  }, [initialItemId]);

  const selectedLesson = useMemo(
    () => GRAMMAR_LESSONS.find((l) => l.id === selectedId) || null,
    [selectedId]
  );

  useEffect(() => {
    if (selectedLesson) {
      setQuizAnswers({});
      setLastVisited({
        module: 'grammar',
        itemId: selectedLesson.id,
        title: selectedLesson.title,
        subtitle: `Grammar • ${selectedLesson.cefr}`,
      });
    }
  }, [selectedLesson, setLastVisited]);

  const filteredLessons = useMemo(() => {
    return GRAMMAR_LESSONS.filter((l) => {
      const catOk = categoryFilter === 'all' || l.category === categoryFilter;
      const cefrOk = cefrFilter === 'all' || l.cefr === cefrFilter;
      return catOk && cefrOk;
    });
  }, [categoryFilter, cefrFilter]);

  const handleSelectQuiz = (qIdx, optIdx, answerIndex) => {
    if (quizAnswers[qIdx] !== undefined) return;
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    recordQuizAnswer(optIdx === answerIndex);
  };

  if (selectedLesson) {
    const isDone = completedLessons.includes(`grammar:${selectedLesson.id}`);
    const currentIdx = GRAMMAR_LESSONS.findIndex((l) => l.id === selectedLesson.id);
    const nextLesson = GRAMMAR_LESSONS[currentIdx + 1] || null;
    const allQuizAnswered =
      Object.keys(quizAnswers).length === selectedLesson.quiz.length;

    return (
      <div className="space-y-5 animate-fade-in">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-teal-400 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            All Lessons
          </button>
          <span className="px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 text-xs font-bold">
            Lesson {selectedLesson.order} • {selectedLesson.cefr}
          </span>
        </div>

        {/* Title Header */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {selectedLesson.category === 'tenses' ? '12 Tenses Series' : 'Foundation Basics'}
            </span>
            {isDone && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Completed
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {selectedLesson.title}
          </h1>
          <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">
            {selectedLesson.urduTitle}
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {selectedLesson.romanUrduExplanation}
          </p>
        </div>

        {/* SLA Research Tip */}
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-800/60 p-4 flex gap-3">
          <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="text-xs font-extrabold uppercase tracking-wide text-amber-800 dark:text-amber-300">
              Research Tip • Why this works
            </div>
            <p className="text-sm text-amber-900/90 dark:text-amber-100/90 leading-relaxed">
              {selectedLesson.researchTip}
            </p>
          </div>
        </div>

        {/* Formula Box */}
        <div className="rounded-2xl bg-slate-900 text-slate-100 p-5 space-y-3 border border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400">
            <Sparkles className="h-4 w-4" />
            Formula Box (Yaad Rakhne ka Rule)
          </div>
          <div className="space-y-2.5">
            <div className="rounded-xl bg-slate-800/90 px-3.5 py-2.5">
              <div className="text-[10px] font-bold uppercase text-emerald-400 mb-0.5">Affirmative (+) / Rule</div>
              <div className="font-mono text-xs sm:text-sm text-white">{selectedLesson.formulas.affirmative}</div>
            </div>
            <div className="rounded-xl bg-slate-800/90 px-3.5 py-2.5">
              <div className="text-[10px] font-bold uppercase text-rose-400 mb-0.5">Negative (−) / Exception</div>
              <div className="font-mono text-xs sm:text-sm text-white">{selectedLesson.formulas.negative}</div>
            </div>
            <div className="rounded-xl bg-slate-800/90 px-3.5 py-2.5">
              <div className="text-[10px] font-bold uppercase text-sky-400 mb-0.5">Question (?) / Pattern</div>
              <div className="font-mono text-xs sm:text-sm text-white">{selectedLesson.formulas.question}</div>
            </div>
          </div>
        </div>

        {/* 5+ Real-Life Examples */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
          <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
            Real-Life Examples (English + Roman Urdu)
          </h2>
          <div className="space-y-2.5">
            {selectedLesson.examples.map((ex, i) => (
              <div
                key={i}
                className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
              >
                <div className="space-y-0.5">
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{ex.en}</div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{ex.ur}</div>
                </div>
                <AudioButton text={ex.en.split('—')[0]} size="xs" iconOnly />
              </div>
            ))}
          </div>
        </div>

        {/* Common Mistakes (Ghalti vs Sahi) */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-rose-500" />
            <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
              Common Mistakes (Urdu → English Ghalti vs Sahi)
            </h2>
          </div>
          <div className="space-y-3">
            {selectedLesson.commonMistakes.map((m, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <div className="grid sm:grid-cols-2">
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/35 border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-800">
                    <div className="text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400">
                      Ghalti (Wrong) ✗
                    </div>
                    <div className="text-sm font-semibold text-rose-900 dark:text-rose-200 line-through decoration-rose-400 mt-0.5">
                      {m.wrong}
                    </div>
                  </div>
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/35">
                    <div className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                      Sahi (Correct) ✓
                    </div>
                    <div className="text-sm font-bold text-emerald-900 dark:text-emerald-200 mt-0.5">
                      {m.right}
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2 bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-bold">Wajah:</span> {m.whyUr}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Summary Card */}
        <div className="rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-800/70 p-5 space-y-2.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-teal-800 dark:text-teal-300">
            Quick Summary Card (Revision ke liye)
          </div>
          <ul className="space-y-1.5">
            {selectedLesson.summaryPoints.map((pt, i) => (
              <li key={i} className="text-sm text-teal-950 dark:text-teal-100 flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Mini Quiz */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
          <div>
            <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
              Mini Quiz (Active Recall Check)
            </h2>
            <p className="text-xs text-slate-500">
              Sahi option chunein — foran Roman Urdu mein wajah milegi.
            </p>
          </div>
          <div className="space-y-4">
            {selectedLesson.quiz.map((q, qIdx) => {
              const picked = quizAnswers[qIdx];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === q.answerIndex;
              return (
                <div
                  key={qIdx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 space-y-3"
                >
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {qIdx + 1}. {q.question}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      let cls =
                        'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-teal-400 text-slate-800 dark:text-slate-100';
                      if (isAnswered) {
                        if (oIdx === q.answerIndex) {
                          cls =
                            'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:border-emerald-500 dark:text-emerald-200';
                        } else if (oIdx === picked) {
                          cls =
                            'bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/60 dark:border-rose-500 dark:text-rose-200';
                        } else {
                          cls =
                            'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400';
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleSelectQuiz(qIdx, oIdx, q.answerIndex)}
                          className={`text-left px-3.5 py-2.5 min-h-11 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div
                      className={`flex items-start gap-2 text-xs p-2.5 rounded-lg ${
                        isCorrect
                          ? 'bg-emerald-100/80 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                          : 'bg-rose-100/80 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
                      )}
                      <span>
                        <strong>{isCorrect ? 'Shabash!' : 'Dobara note karen:'}</strong> {q.explanationUr}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => markLessonComplete(`grammar:${selectedLesson.id}`)}
              className={`flex-1 inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                isDone
                  ? 'bg-emerald-600 text-white'
                  : 'bg-teal-600 hover:bg-teal-700 text-white shadow-sm'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isDone
                ? 'Lesson Completed ✓'
                : allQuizAnswered
                  ? 'Mark Lesson Complete'
                  : 'Mark as Completed'}
            </button>
            {nextLesson && (
              <button
                type="button"
                onClick={() => setSelectedId(nextLesson.id)}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 font-bold text-sm text-slate-800 dark:text-slate-100 cursor-pointer"
              >
                Next: {nextLesson.title} →
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Grammar Mastery (Zero to Pro)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          21 structured lessons (Basics + All 12 Tenses) Roman Urdu explanations, Formula Boxes aur Ghalti-vs-Sahi cards ke saath.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: `All (${GRAMMAR_LESSONS.length})` },
            { id: 'basics', label: 'Basics (9)' },
            { id: 'tenses', label: 'All 12 Tenses' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setCategoryFilter(f.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer transition-all ${
                categoryFilter === f.id
                  ? 'bg-teal-600 text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {['all', 'A0', 'A1', 'A2', 'B1', 'B2'].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setCefrFilter(lvl)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold shrink-0 cursor-pointer ${
                cefrFilter === lvl
                  ? 'bg-slate-900 text-white dark:bg-teal-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {lvl === 'all' ? 'All CEFR' : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Lessons List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredLessons.map((lesson) => {
          const done = completedLessons.includes(`grammar:${lesson.id}`);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => setSelectedId(lesson.id)}
              className={`text-left rounded-2xl border p-4 flex items-start gap-3.5 transition-all cursor-pointer active:scale-[0.99] ${
                done
                  ? 'bg-emerald-50/40 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900/60'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-700'
              }`}
            >
              <div
                className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center font-extrabold text-xs ${
                  done
                    ? 'bg-emerald-600 text-white'
                    : lesson.category === 'tenses'
                      ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300'
                }`}
              >
                {done ? <CheckCircle2 className="h-5 w-5" /> : lesson.order}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white truncate">
                    {lesson.title}
                  </span>
                  <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {lesson.cefr}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {lesson.urduTitle}
                </p>
                <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{lesson.examples.length} examples • {lesson.quiz.length} quiz Qs</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
