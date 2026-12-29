import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  MessagesSquare,
  Search,
} from 'lucide-react';
import { SITUATIONS } from '../data/situationsData.js';
import { useProgress } from '../context/ProgressContext.jsx';
import { AudioButton } from './layout/AudioButton.jsx';

export function SituationsView({ initialItemId, onNavigate }) {
  const { setLastVisited } = useProgress();
  const [selectedId, setSelectedId] = useState(
    initialItemId && SITUATIONS.some((s) => s.id === initialItemId) ? initialItemId : null
  );
  const [search, setSearch] = useState('');

  const active = SITUATIONS.find((s) => s.id === selectedId) || null;

  useEffect(() => {
    if (active) {
      setLastVisited({
        module: 'situations',
        itemId: active.id,
        title: active.title,
        subtitle: 'Real-Life Situation Pack',
      });
    }
  }, [active, setLastVisited]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SITUATIONS;
    return SITUATIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.urduTitle.toLowerCase().includes(q) ||
        s.phrases.some(
          (p) => p.en.toLowerCase().includes(q) || p.ur.toLowerCase().includes(q)
        )
    );
  }, [search]);

  if (active) {
    return (
      <div className="space-y-4 animate-fade-in">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            All Situations
          </button>
          <span className="px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 text-xs font-bold">
            {active.cefr}
          </span>
        </div>

        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{active.emoji}</span>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {active.title}
              </h1>
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                {active.urduTitle}
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
            {active.introUr}
          </p>
        </div>

        {/* Phrase Cards */}
        <div className="space-y-2.5">
          {active.phrases.map((p, i) => (
            <article
              key={i}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5 min-w-0">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300 mb-1">
                    {p.tag}
                  </span>
                  <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                    {p.en}
                  </div>
                  <div className="text-sm font-semibold text-teal-700 dark:text-teal-400">
                    {p.ur}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500">/{p.pron}/</div>
                </div>
                <div className="flex flex-col sm:flex-row gap-1.5 shrink-0">
                  <AudioButton text={p.en} rate={0.75} size="xs" label="Slow" variant="secondary" />
                  <AudioButton text={p.en} rate={0.95} size="xs" iconOnly />
                </div>
              </div>
              {p.noteUr && (
                <div className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 rounded-lg px-2.5 py-1.5">
                  💡 {p.noteUr}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Avoid Mistake */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
          <div className="px-4 py-2.5 bg-rose-50 dark:bg-rose-950/40 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs font-extrabold text-rose-700 dark:text-rose-300">
            <AlertTriangle className="h-4 w-4" />
            Yeh Ghalti Mat Karna!
          </div>
          <div className="grid sm:grid-cols-2">
            <div className="p-3.5 border-b sm:border-b-0 sm:border-r border-slate-100 dark:border-slate-800">
              <div className="text-[10px] font-bold uppercase text-rose-600">Wrong ✗</div>
              <div className="text-sm font-semibold line-through text-rose-800 dark:text-rose-300 mt-0.5">
                {active.avoidMistake.wrong}
              </div>
            </div>
            <div className="p-3.5 bg-emerald-50/60 dark:bg-emerald-950/25">
              <div className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">Right ✓</div>
              <div className="text-sm font-bold text-emerald-900 dark:text-emerald-200 mt-0.5">
                {active.avoidMistake.right}
              </div>
            </div>
          </div>
          <div className="px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50">
            {active.avoidMistake.whyUr}
          </div>
        </div>

        {/* Role-Play CTA */}
        {active.conversationId && (
          <button
            type="button"
            onClick={() => onNavigate('conversations', { itemId: active.conversationId })}
            className="w-full min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <MessagesSquare className="h-4 w-4" />
            Ab Role-Play Chat Mein Practice Karen →
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Situations — “Abhi Kya Bolun?”
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Jis jagah ya haalat mein aap hain, us card ko kholein — foran bolne wali lines audio ke saath mil jayengi!
        </p>
      </div>

      <div className="relative">
        <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search: doctor, bill, phone, samajh, interview..."
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-teal-500 outline-none text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-700 p-4 flex items-center gap-3.5 transition-all cursor-pointer active:scale-[0.99]"
          >
            <div className="h-12 w-12 shrink-0 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-2xl">
              {s.emoji}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">
                  {s.title}
                </h2>
                <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                  {s.cefr}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {s.urduTitle}
              </p>
              <div className="mt-1 text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                {s.phrases.length} ready lines {s.conversationId ? '• + Role-Play Chat' : ''}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-teal-500" />
          </button>
        ))}
      </div>
    </div>
  );
}
