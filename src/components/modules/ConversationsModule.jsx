import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Play,
  Square,
  XCircle,
} from 'lucide-react';
import { CONVERSATIONS } from '../../data/conversationsData.js';
import { useProgress } from '../../context/ProgressContext.jsx';
import { speak, stopSpeaking } from '../../utils/speech.js';
import { AudioButton } from '../layout/AudioButton.jsx';

export function ConversationsModule({ initialItemId }) {
  const { completedLessons, markLessonComplete, recordQuizAnswer, setLastVisited } = useProgress();
  const [selectedId, setSelectedId] = useState(
    initialItemId && CONVERSATIONS.some((c) => c.id === initialItemId)
      ? initialItemId
      : CONVERSATIONS[0].id
  );
  const [showUrdu, setShowUrdu] = useState(true);
  const [choices, setChoices] = useState({});
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const cancelAllRef = useRef(false);

  const scenario = CONVERSATIONS.find((c) => c.id === selectedId) || CONVERSATIONS[0];

  useEffect(() => {
    cancelAllRef.current = true;
    stopSpeaking();
    setIsPlayingAll(false);
    setChoices({});
    setLastVisited({
      module: 'conversations',
      itemId: scenario.id,
      title: scenario.title,
      subtitle: 'Real-Life Speaking',
    });
    return () => {
      cancelAllRef.current = true;
      stopSpeaking();
    };
  }, [scenario.id, scenario.title, setLastVisited]);

  const handleChoice = (turnIdx, optIdx, isBest) => {
    if (choices[turnIdx] !== undefined) return;
    setChoices((prev) => ({ ...prev, [turnIdx]: optIdx }));
    recordQuizAnswer(isBest);
  };

  const handlePlayAll = () => {
    if (isPlayingAll) {
      cancelAllRef.current = true;
      stopSpeaking();
      setIsPlayingAll(false);
      return;
    }

    const lines = scenario.turns
      .map((t, idx) => {
        if (t.type === 'line') return t.en;
        const pickedIdx = choices[idx];
        const pickedOpt = pickedIdx !== undefined ? t.options[pickedIdx] : t.options.find((o) => o.isBest);
        return pickedOpt?.en || '';
      })
      .filter(Boolean);

    cancelAllRef.current = false;
    setIsPlayingAll(true);

    const playNext = (i) => {
      if (cancelAllRef.current || i >= lines.length) {
        setIsPlayingAll(false);
        return;
      }
      speak(lines[i], {
        rate: 0.9,
        onEnd: () => {
          if (!cancelAllRef.current) {
            setTimeout(() => playNext(i + 1), 350);
          }
        },
        onError: () => setIsPlayingAll(false),
      });
    };
    playNext(0);
  };

  const isDone = completedLessons.includes(`conv:${scenario.id}`);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Real-Life Speaking & Conversations
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          7 daily situations mein chat-style dialogues sunein aur "What would you reply?" se sahi jawab chunein.
        </p>
      </div>

      {/* Scenario Selector */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {CONVERSATIONS.map((c) => {
          const done = completedLessons.includes(`conv:${c.id}`);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                c.id === scenario.id
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {done && <CheckCircle2 className="h-3.5 w-3.5" />}
              {c.title}
            </button>
          );
        })}
      </div>

      {/* Scenario Header & Controls */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300">
              {scenario.cefr}
            </span>
            <h2 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
              {scenario.title}
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {scenario.urduTitle} — {scenario.settingUr}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowUrdu((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {showUrdu ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showUrdu ? 'Hide Urdu' : 'Show Urdu'}
          </button>
          <button
            type="button"
            onClick={handlePlayAll}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              isPlayingAll
                ? 'bg-rose-600 text-white'
                : 'bg-teal-600 text-white hover:bg-teal-700'
            }`}
          >
            {isPlayingAll ? (
              <>
                <Square className="h-3 w-3 fill-current" /> Stop
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-current" /> Play All
              </>
            )}
          </button>
        </div>
      </div>

      {/* Chat Stream */}
      <div className="rounded-3xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-4 sm:p-6 space-y-4">
        {scenario.turns.map((turn, idx) => {
          if (turn.type === 'line') {
            const isYou = turn.speaker === 'you';
            return (
              <div
                key={idx}
                className={`flex ${isYou ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] sm:max-w-[78%] rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-1.5 ${
                    isYou
                      ? 'bg-teal-600 text-white rounded-br-sm'
                      : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200/70 dark:border-slate-700 rounded-bl-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isYou ? 'text-teal-100' : 'text-teal-600 dark:text-teal-400'
                      }`}
                    >
                      {turn.name}
                    </span>
                    <AudioButton
                      text={turn.en}
                      size="xs"
                      iconOnly
                      variant={isYou ? 'secondary' : 'primary'}
                    />
                  </div>
                  <p className="text-sm sm:text-base font-semibold leading-snug">{turn.en}</p>
                  {showUrdu && (
                    <p
                      className={`text-xs leading-relaxed ${
                        isYou ? 'text-teal-50/90' : 'text-slate-500 dark:text-slate-300'
                      }`}
                    >
                      {turn.ur}
                    </p>
                  )}
                </div>
              </div>
            );
          }

          // Interactive Choice Checkpoint
          const pickedIdx = choices[idx];
          const answered = pickedIdx !== undefined;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 p-4 space-y-3"
            >
              <div className="text-xs font-extrabold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                What would you reply? — {turn.promptUr}
              </div>
              <div className="space-y-2">
                {turn.options.map((opt, oIdx) => {
                  let cls =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-teal-400 text-slate-900 dark:text-white';
                  if (answered) {
                    if (opt.isBest) {
                      cls =
                        'bg-emerald-50 border-emerald-500 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100';
                    } else if (oIdx === pickedIdx) {
                      cls =
                        'bg-rose-50 border-rose-500 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100';
                    } else {
                      cls = 'opacity-55 border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40';
                    }
                  }
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleChoice(idx, oIdx, opt.isBest)}
                      className={`w-full text-left p-3 rounded-xl border-2 transition-all cursor-pointer flex items-start justify-between gap-2 ${cls}`}
                    >
                      <div className="space-y-0.5">
                        <div className="text-sm font-bold">{opt.en}</div>
                        {showUrdu && (
                          <div className="text-xs text-slate-500 dark:text-slate-300">{opt.ur}</div>
                        )}
                      </div>
                      <AudioButton text={opt.en} size="xs" iconOnly variant="secondary" />
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div
                  className={`flex items-start gap-2 text-xs p-2.5 rounded-xl ${
                    turn.options[pickedIdx].isBest
                      ? 'bg-emerald-100/90 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200'
                      : 'bg-rose-100/90 text-rose-900 dark:bg-rose-950/70 dark:text-rose-200'
                  }`}
                >
                  {turn.options[pickedIdx].isBest ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
                  )}
                  <span>{turn.options[pickedIdx].feedbackUr}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => markLessonComplete(`conv:${scenario.id}`)}
        className={`w-full min-h-12 rounded-2xl font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-all ${
          isDone
            ? 'bg-emerald-600 text-white'
            : 'bg-teal-600 hover:bg-teal-700 text-white shadow-sm'
        }`}
      >
        <CheckCircle2 className="h-4 w-4" />
        {isDone ? 'Dialogue Completed ✓' : 'Mark Dialogue as Practiced'}
      </button>
    </div>
  );
}
