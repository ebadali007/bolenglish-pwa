import React, { useEffect, useState } from 'react';
import { Lightbulb, MessageCircle, Sparkles } from 'lucide-react';
import { COMMUNICATION_TOPICS } from '../../data/communicationData.js';
import { useProgress } from '../../context/ProgressContext.jsx';
import { AudioButton } from '../layout/AudioButton.jsx';

export function CommunicationModule({ initialItemId }) {
  const { markLessonComplete, setLastVisited } = useProgress();
  const [selectedId, setSelectedId] = useState(
    initialItemId && COMMUNICATION_TOPICS.some((t) => t.id === initialItemId)
      ? initialItemId
      : COMMUNICATION_TOPICS[0].id
  );

  const topic =
    COMMUNICATION_TOPICS.find((t) => t.id === selectedId) || COMMUNICATION_TOPICS[0];

  useEffect(() => {
    setLastVisited({
      module: 'communication',
      itemId: topic.id,
      title: topic.title,
      subtitle: 'Communication Foundation',
    });
    markLessonComplete(`comm:${topic.id}`);
  }, [topic, setLastVisited, markLessonComplete]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Communication Skills Foundation
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Real English log kaise bolte hain — polite tone, ready-to-use templates aur textbook vs. natural English.
        </p>
      </div>

      {/* Topic Selector */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {COMMUNICATION_TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSelectedId(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer transition-all ${
              t.id === topic.id
                ? 'bg-teal-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>

      {/* Active Topic Card */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-3 animate-fade-in">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 text-xs font-bold">
            {topic.cefr}
          </span>
          <span className="text-xs font-semibold text-slate-500">{topic.urduTitle}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
          {topic.title}
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
          {topic.explanationUr}
        </p>
      </div>

      {/* Research Tip */}
      <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-800/60 p-4 flex gap-3">
        <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-sm text-amber-900 dark:text-amber-100 leading-relaxed">
          <strong className="uppercase text-xs tracking-wide block mb-0.5">Research Tip</strong>
          {topic.researchTipUr}
        </p>
      </div>

      {/* Ready-to-Use Templates */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3.5">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Ready-to-Use Sentence Templates
          </h3>
        </div>
        <div className="space-y-3">
          {topic.templates.map((tpl, i) => (
            <div
              key={i}
              className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 p-4 space-y-2"
            >
              <div className="font-mono text-xs sm:text-sm font-bold text-teal-700 dark:text-teal-300">
                {tpl.template}
              </div>
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    “{tpl.exampleEn}”
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    {tpl.exampleUr}
                  </div>
                </div>
                <AudioButton text={tpl.exampleEn} size="xs" iconOnly />
              </div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Kab use karen: {tpl.whenUr}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Textbook vs Real-Life English */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Textbook vs. Real-Life Natural English
          </h3>
        </div>
        <div className="space-y-3">
          {topic.textbookVsReal.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              <div className="grid sm:grid-cols-2">
                <div className="p-3 bg-slate-100/80 dark:bg-slate-800/70 border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-700">
                  <div className="text-[10px] font-bold uppercase text-slate-500">
                    Purani / Textbook English
                  </div>
                  <div className="text-sm font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                    {item.textbook}
                  </div>
                </div>
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/35 flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                      Real-Life Spoken English ✓
                    </div>
                    <div className="text-sm font-bold text-emerald-900 dark:text-emerald-200 mt-0.5">
                      {item.realLife}
                    </div>
                  </div>
                  <AudioButton text={item.realLife.split('/')[0]} size="xs" iconOnly />
                </div>
              </div>
              <div className="px-3 py-2 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900">
                <strong>Kyun behtar hai:</strong> {item.whyUr}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
