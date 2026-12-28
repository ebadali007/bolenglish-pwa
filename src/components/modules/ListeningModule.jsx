import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  XCircle,
} from 'lucide-react';
import { LISTENING_CLIPS } from '../../data/listeningData.js';
import { useProgress } from '../../context/ProgressContext.jsx';
import { AudioButton } from '../layout/AudioButton.jsx';

export function ListeningModule({ initialItemId }) {
  const { completedLessons, markLessonComplete, recordQuizAnswer, setLastVisited } = useProgress();
  const [selectedId, setSelectedId] = useState(
    initialItemId && LISTENING_CLIPS.some((c) => c.id === initialItemId)
      ? initialItemId
      : LISTENING_CLIPS[0].id
  );
  const [speed, setSpeed] = useState(0.85);
  const [showTranscript, setShowTranscript] = useState(false);
  const [compAnswer, setCompAnswer] = useState(null);
  const [replyAnswer, setReplyAnswer] = useState(null);

  const clip = LISTENING_CLIPS.find((c) => c.id === selectedId) || LISTENING_CLIPS[0];

  useEffect(() => {
    setShowTranscript(false);
    setCompAnswer(null);
    setReplyAnswer(null);
    setLastVisited({
      module: 'listening',
      itemId: clip.id,
      title: clip.title,
      subtitle: 'Listening & Reply Trainer',
    });
  }, [clip.id, clip.title, setLastVisited]);

  const handleComp = (idx) => {
    if (compAnswer !== null) return;
    setCompAnswer(idx);
    recordQuizAnswer(idx === clip.comprehension.answerIndex);
  };

  const handleReply = (idx) => {
    if (replyAnswer !== null) return;
    setReplyAnswer(idx);
    recordQuizAnswer(idx === clip.replyChallenge.answerIndex);
    markLessonComplete(`listening:${clip.id}`);
  };

  const isDone = completedLessons.includes(`listening:${clip.id}`);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Listening & Reply Comprehension
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          3-step method: pehle bina text ke sunein → samjhein kya kaha → sahi English reply chunein!
        </p>
      </div>

      {/* Clip Selector */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {LISTENING_CLIPS.map((c, idx) => {
          const done = completedLessons.includes(`listening:${c.id}`);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                c.id === clip.id
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {done && <CheckCircle2 className="h-3.5 w-3.5" />}
              {idx + 1}. {c.title}
            </button>
          );
        })}
      </div>

      {/* STEP 1: LISTEN */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-7 w-7 rounded-lg bg-teal-600 text-white text-xs font-extrabold flex items-center justify-center">
              1
            </span>
            <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
              Listen Without Text (Ghaur se Sunein)
            </h2>
          </div>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300">
            {clip.cefr}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
          <strong>Situation:</strong> {clip.contextUr}
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
            {[
              { val: 0.7, label: 'Slow 0.7x' },
              { val: 0.85, label: 'Clear 0.85x' },
              { val: 1.0, label: 'Normal 1.0x' },
            ].map((sp) => (
              <button
                key={sp.val}
                type="button"
                onClick={() => setSpeed(sp.val)}
                className={`flex-1 sm:flex-none px-3 py-2 rounded-lg cursor-pointer transition-all ${
                  speed === sp.val
                    ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                    : 'text-slate-500'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>

          <AudioButton
            text={clip.speakerText}
            rate={speed}
            size="md"
            variant="solid"
            label={`Play Audio (${speed}x)`}
          />
        </div>

        <div className="border-t border-slate-100 dark:border-slate-800 pt-3 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {showTranscript ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showTranscript ? 'Hide Transcript' : 'Show Transcript & Roman Urdu Meaning'}
          </button>

          {showTranscript && (
            <div className="rounded-2xl bg-teal-50/80 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-800/70 p-4 space-y-1 animate-fade-in">
              <div className="font-bold text-base text-teal-950 dark:text-teal-100">
                “{clip.speakerText}”
              </div>
              <div className="text-xs sm:text-sm text-teal-800 dark:text-teal-300">
                {clip.transcriptUr}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* STEP 2: WHAT DID THE SPEAKER SAY? */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-lg bg-sky-600 text-white text-xs font-extrabold flex items-center justify-center">
            2
          </span>
          <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
            What did the speaker say?
          </h2>
        </div>
        <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
          {clip.comprehension.question}
        </p>
        <div className="grid sm:grid-cols-2 gap-2">
          {clip.comprehension.options.map((opt, idx) => {
            const answered = compAnswer !== null;
            let cls =
              'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-400';
            if (answered) {
              if (idx === clip.comprehension.answerIndex) {
                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
              } else if (idx === compAnswer) {
                cls = 'bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
              } else {
                cls = 'opacity-50 border-slate-200 dark:border-slate-800';
              }
            }
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleComp(idx)}
                className={`text-left px-3.5 py-3 min-h-11 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {compAnswer !== null && (
          <div className="flex items-start gap-2 text-xs p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
            {compAnswer === clip.comprehension.answerIndex ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            )}
            <span>{clip.comprehension.explanationUr}</span>
          </div>
        )}
      </section>

      {/* STEP 3: HOW SHOULD YOU ANSWER? */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-lg bg-amber-500 text-white text-xs font-extrabold flex items-center justify-center">
            3
          </span>
          <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
            How should you answer?
          </h2>
        </div>
        <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
          {clip.replyChallenge.question}
        </p>
        <div className="space-y-2">
          {clip.replyChallenge.options.map((opt, idx) => {
            const answered = replyAnswer !== null;
            let cls =
              'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-400';
            if (answered) {
              if (idx === clip.replyChallenge.answerIndex) {
                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
              } else if (idx === replyAnswer) {
                cls = 'bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
              } else {
                cls = 'opacity-50 border-slate-200 dark:border-slate-800';
              }
            }
            return (
              <div
                key={idx}
                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border ${cls}`}
              >
                <button
                  type="button"
                  onClick={() => handleReply(idx)}
                  className="text-left flex-1 text-xs sm:text-sm font-semibold min-h-9 cursor-pointer"
                >
                  {opt}
                </button>
                <AudioButton text={opt} size="xs" iconOnly variant="secondary" />
              </div>
            );
          })}
        </div>
        {replyAnswer !== null && (
          <div className="flex items-start gap-2 text-xs p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200">
            <Headphones className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{clip.replyChallenge.explanationUr}</span>
          </div>
        )}

        {isDone && (
          <div className="pt-1 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" /> Clip Completed!
            </span>
            {LISTENING_CLIPS.findIndex((c) => c.id === clip.id) < LISTENING_CLIPS.length - 1 && (
              <button
                type="button"
                onClick={() => {
                  const next = LISTENING_CLIPS[LISTENING_CLIPS.findIndex((c) => c.id === clip.id) + 1];
                  setSelectedId(next.id);
                }}
                className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold cursor-pointer"
              >
                Next Clip →
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
