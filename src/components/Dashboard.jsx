import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Flame,
  Headphones,
  Layers,
  MessageCircle,
  MessagesSquare,
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  SpellCheck2,
  Target,
  WifiOff,
  Zap,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { useOfflinePwa } from '../hooks/useOfflinePwa.js';
import { OfflineInstallModal } from './layout/OfflineInstallModal.jsx';
import { GRAMMAR_LESSONS } from '../data/grammarData.js';
import { VOCAB_WORDS } from '../data/vocabData.js';
import { CONVERSATIONS } from '../data/conversationsData.js';
import { READING_PASSAGES } from '../data/readingData.js';
import { LISTENING_CLIPS } from '../data/listeningData.js';
import { ROADMAP_DAYS } from '../data/roadmapData.js';

export function Dashboard({ onNavigate }) {
  const {
    displayStreak,
    completedLessons,
    learnedCount,
    dueWordIds,
    quizAccuracy,
    quizStats,
    lastVisited,
  } = useProgress();
  const [showAllDays, setShowAllDays] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const { isOnline, offlineReady, canInstall, promptInstall, isStandalone, isIOS } = useOfflinePwa();

  const grammarDone = completedLessons.filter((id) => id.startsWith('grammar:')).length;
  const convDone = completedLessons.filter((id) => id.startsWith('conv:')).length;
  const readDone = completedLessons.filter((id) => id.startsWith('reading:')).length;
  const listenDone = completedLessons.filter((id) => id.startsWith('listening:')).length;

  const totalRoadmapDone = ROADMAP_DAYS.filter((d) => completedLessons.includes(d.lessonKey)).length;
  const visibleDays = showAllDays ? ROADMAP_DAYS : ROADMAP_DAYS.slice(0, 5);

  const modules = [
    {
      id: 'grammar',
      title: 'Grammar Mastery',
      urdu: 'Zero se 12 Tenses tak',
      stat: `${grammarDone}/${GRAMMAR_LESSONS.length} done`,
      icon: BookOpen,
      tone: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300',
    },
    {
      id: 'helping-verbs',
      title: 'Helping Verbs',
      urdu: 'is/am/are, do/does & Modals',
      stat: completedLessons.includes('hv:drill-done') ? 'Drill passed' : '20 verbs + drill',
      icon: Zap,
      tone: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    },
    {
      id: 'vocab',
      title: 'Vocabulary & SRS',
      urdu: 'High-frequency words + Flashcards',
      stat: `${learnedCount}/${VOCAB_WORDS.length} learned`,
      icon: Layers,
      tone: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
    },
    {
      id: 'communication',
      title: 'Communication',
      urdu: 'Polite templates & real tone',
      stat: '6 cheat sheets',
      icon: MessageCircle,
      tone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    },
    {
      id: 'conversations',
      title: 'Real-Life Speaking',
      urdu: 'Interactive chat scenarios',
      stat: `${convDone}/${CONVERSATIONS.length} chats`,
      icon: MessagesSquare,
      tone: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
    },
    {
      id: 'spelling',
      title: 'Spelling Lab',
      urdu: 'Dictation, blanks & scramble',
      stat: '4 rules + 24 words',
      icon: SpellCheck2,
      tone: 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
    },
    {
      id: 'reading',
      title: 'Guided Reading',
      urdu: 'Tap any word for Roman Urdu',
      stat: `${readDone}/${READING_PASSAGES.length} stories`,
      icon: BookMarked,
      tone: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
    },
    {
      id: 'listening',
      title: 'Listening & Replies',
      urdu: 'Slow/Clear/Normal audio clips',
      stat: `${listenDone}/${LISTENING_CLIPS.length} clips`,
      icon: Headphones,
      tone: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300',
    },
    {
      id: 'pronunciation',
      title: 'Pronunciation Coach',
      urdu: 'Syllables, Shadowing & Mic',
      stat: '20 tricky words',
      icon: Mic,
      tone: 'bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero / Continue Learning Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-600 text-white p-5 sm:p-7 shadow-lg shadow-teal-900/15">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -left-8 -bottom-12 h-40 w-40 rounded-full bg-amber-300/20 blur-2xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-bold tracking-wide uppercase">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              CEFR A0 → B2 • Roman Urdu Guided
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Assalam-o-Alaikum! Aaj English bolne ka ek naya qadam uthayen.
            </h1>
            <p className="text-sm text-teal-50/95 leading-relaxed">
              Research-backed lessons: pehle suno, samjho, phir zor se repeat karo. Koi ratta nahi — seedha real-life English.
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onNavigate(lastVisited?.module || 'grammar', { itemId: lastVisited?.itemId })
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-12 rounded-2xl bg-white text-teal-800 hover:bg-teal-50 font-bold text-sm shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Play className="h-4 w-4 fill-teal-700 text-teal-700" />
              Continue Learning
            </button>
            <div className="text-xs text-teal-100/90 font-medium sm:text-right">
              Next: {lastVisited?.title || 'Alphabet & Sounds'}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Offline Ready Banner */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-teal-200/80 dark:border-teal-900/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
            {isOnline && !offlineReady ? (
              <Download className="h-5 w-5" />
            ) : (
              <WifiOff className="h-5 w-5" />
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Mobile Offline Mode
              </h2>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  offlineReady
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                }`}
              >
                {offlineReady ? 'Offline Ready ✓' : 'Ready to Install'}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isStandalone
                ? 'App phone par installed hai — Wi-Fi/Data band hone par bhi saare lessons chalte hain.'
                : 'Ek baar "Add to Home Screen" kar lein, phir poori app bina internet ke chalegi!'}
            </p>
          </div>
        </div>
        {!isStandalone && (
          <button
            type="button"
            onClick={async () => {
              if (canInstall) {
                const ok = await promptInstall();
                if (!ok) setShowInstallModal(true);
              } else {
                setShowInstallModal(true);
              }
            }}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {canInstall ? 'Install App' : 'Offline Guide'}
          </button>
        )}
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Daily Streak</span>
            <Flame className="h-4 w-4 text-amber-500 fill-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {displayStreak} <span className="text-sm font-semibold text-slate-400">din</span>
          </div>
          <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            {displayStreak > 0 ? 'Zabardast rawani!' : 'Aaj 1 lesson karen'}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Words Learned</span>
            <Layers className="h-4 w-4 text-sky-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {learnedCount}
            <span className="text-sm font-semibold text-slate-400">/{VOCAB_WORDS.length}</span>
          </div>
          <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            High-frequency bank
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('vocab', { status: 'due', mode: 'flashcard' })}
          className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700 p-4 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>SRS Due Review</span>
            <RotateCcw className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {dueWordIds.length} <span className="text-sm font-semibold text-slate-400">words</span>
          </div>
          <div className="mt-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            {dueWordIds.length > 0 ? 'Tap to review now →' : 'Sab up-to-date hai!'}
          </div>
        </button>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Quiz Accuracy</span>
            <Target className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {quizStats.totalAnswered > 0 ? `${quizAccuracy}%` : '—'}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            {completedLessons.length} lessons completed
          </div>
        </div>
      </section>

      {/* All 9 Modules Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Learning Modules (All 9)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Jis skill ki practice karni ho, usay tap karen.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group text-left flex items-start gap-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-700 hover:shadow-sm p-4 transition-all cursor-pointer active:scale-[0.99]"
              >
                <div className={`h-11 w-11 shrink-0 rounded-xl flex items-center justify-center ${mod.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                      {mod.title}
                    </h3>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-teal-500 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                    {mod.urdu}
                  </p>
                  <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {mod.stat}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 14-Day Zero-to-Fluent Roadmap */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Start Here: 14-Day Beginner Roadmap
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Zero overwhelm — roz sirf ek chhota target mukammal karen.
            </p>
          </div>
          <div className="text-xs font-bold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full self-start sm:self-auto">
            {totalRoadmapDone} / {ROADMAP_DAYS.length} Days Done
          </div>
        </div>

        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 transition-all duration-500"
            style={{ width: `${Math.round((totalRoadmapDone / ROADMAP_DAYS.length) * 100)}%` }}
          />
        </div>

        <div className="space-y-2">
          {visibleDays.map((item) => {
            const done = completedLessons.includes(item.lessonKey);
            return (
              <button
                key={item.day}
                type="button"
                onClick={() => onNavigate(item.targetModule, { itemId: item.targetItemId })}
                className={`w-full text-left flex items-center gap-3.5 p-3 rounded-2xl border transition-all cursor-pointer ${
                  done
                    ? 'bg-emerald-50/60 border-emerald-200/80 dark:bg-emerald-950/20 dark:border-emerald-900/60'
                    : 'bg-slate-50/70 border-slate-200/60 hover:border-teal-300 dark:bg-slate-800/40 dark:border-slate-800 dark:hover:border-teal-700'
                }`}
              >
                <div
                  className={`h-9 w-9 shrink-0 rounded-xl flex items-center justify-center font-extrabold text-xs ${
                    done
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {done ? <CheckCircle2 className="h-5 w-5" /> : `D${item.day}`}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900 dark:text-white truncate">
                      Day {item.day}: {item.title}
                    </span>
                    <span className="hidden sm:inline px-1.5 py-0.5 rounded text-[10px] font-bold bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300">
                      {item.cefr}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {item.urduDesc}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowAllDays((v) => !v)}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          {showAllDays ? (
            <>
              Kam dikhayen <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              Baqi {ROADMAP_DAYS.length - 5} din dekhein <ChevronDown className="h-4 w-4" />
            </>
          )}
        </button>
      </section>

      <OfflineInstallModal
        open={showInstallModal}
        onClose={() => setShowInstallModal(false)}
        canInstall={canInstall}
        onInstall={promptInstall}
        isIOS={isIOS}
        offlineReady={offlineReady}
      />
    </div>
  );
}
