import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  BookMarked,
  Compass,
  Download,
  Flame,
  Gamepad2,
  Headphones,
  Layers,
  Library,
  MessageCircle,
  MessagesSquare,
  Mic,
  Moon,
  RotateCcw,
  Search,
  Sparkles,
  SpellCheck2,
  Star,
  Sun,
  Target,
  WifiOff,
  Zap,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext.jsx';
import { useOfflinePwa } from '../../hooks/useOfflinePwa.js';
import { OfflineInstallModal } from './OfflineInstallModal.jsx';

export const NAV_MODULES = [
  { id: 'tasks', label: 'Daily Tasks', urdu: 'Step-by-step Missions', icon: Target, group: 'main' },
  { id: 'practice', label: 'Practice Arena', urdu: 'Games & Drills', icon: Gamepad2, group: 'main' },
  { id: 'stories', label: 'Stories', urdu: '8 Everyday Tales', icon: BookMarked, group: 'main' },
  { id: 'situations', label: 'Situations', urdu: 'Abhi Kya Bolun?', icon: Compass, group: 'main' },
  { id: 'library', label: 'All Library Tools', urdu: 'Reference & Revision', icon: Library, group: 'ref' },
  { id: 'revise', label: 'Search & SRS', urdu: 'Saved & Due Words', icon: RotateCcw, group: 'ref' },
  { id: 'grammar', label: 'Grammar', urdu: 'Rules & 12 Tenses', icon: BookOpen, group: 'ref' },
  { id: 'helping-verbs', label: 'Helping Verbs', urdu: 'is/am/are & Modals', icon: Zap, group: 'ref' },
  { id: 'vocab', label: 'Vocabulary', urdu: '80 Words & Flashcards', icon: Layers, group: 'ref' },
  { id: 'communication', label: 'Communication', urdu: 'Templates & Tone', icon: MessageCircle, group: 'ref' },
  { id: 'conversations', label: 'Role-Play Chats', urdu: '7 Real Dialogues', icon: MessagesSquare, group: 'ref' },
  { id: 'spelling', label: 'Spelling Lab', urdu: 'Dictation & Puzzles', icon: SpellCheck2, group: 'ref' },
  { id: 'listening', label: 'Listening', urdu: 'Audio & Replies', icon: Headphones, group: 'ref' },
  { id: 'pronunciation', label: 'Pronunciation', urdu: 'Syllables & Mic', icon: Mic, group: 'ref' },
];

const MOBILE_GROUPS = [
  { id: 'tasks', label: 'Tasks', icon: Target, modules: ['tasks', 'home'] },
  { id: 'practice', label: 'Practice', icon: Gamepad2, modules: ['practice'] },
  { id: 'stories', label: 'Stories', icon: BookMarked, modules: ['stories', 'reading'] },
  { id: 'situations', label: 'Situations', icon: Compass, modules: ['situations'] },
  {
    id: 'library',
    label: 'Library',
    icon: Library,
    modules: [
      'library',
      'revise',
      'grammar',
      'helping-verbs',
      'vocab',
      'communication',
      'conversations',
      'spelling',
      'listening',
      'pronunciation',
    ],
  },
];

export function AppShell({ activeModule, onNavigate, children }) {
  const { displayStreak, xp, theme, toggleTheme, dueWordIds } = useProgress();
  const { isOnline, offlineReady, canInstall, promptInstall, isStandalone, isIOS } = useOfflinePwa();
  const [installModalOpen, setInstallModalOpen] = useState(false);

  const currentGroup = MOBILE_GROUPS.find((g) => g.modules.includes(activeModule)) || MOBILE_GROUPS[0];
  const insideDeepLibraryTool =
    currentGroup.id === 'library' && activeModule !== 'library';

  const handleInstallClick = async () => {
    if (canInstall) {
      const accepted = await promptInstall();
      if (!accepted) setInstallModalOpen(true);
    } else {
      setInstallModalOpen(true);
    }
  };

  const activeNavMeta =
    NAV_MODULES.find((m) => m.id === activeModule) ||
    (activeModule === 'reading' ? NAV_MODULES.find((m) => m.id === 'stories') : null) ||
    NAV_MODULES[0];

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/95 z-30">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onNavigate('tasks')}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-teal-700 to-teal-500 flex items-center justify-center text-white font-extrabold text-sm shadow-sm group-hover:scale-105 transition-transform">
              BE
            </div>
            <div>
              <div className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white leading-tight">
                BolEnglish
              </div>
              <div className="text-[11px] font-medium text-teal-600 dark:text-teal-400">
                Tasks • Practice • Stories
              </div>
            </div>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            Start Here
          </div>
          {NAV_MODULES.filter((m) => m.group === 'main').map((item) => {
            const Icon = item.icon;
            const active =
              activeModule === item.id ||
              (item.id === 'tasks' && activeModule === 'home') ||
              (item.id === 'stories' && activeModule === 'reading');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate flex-1 text-left">{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4">
            <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Reference Library
            </div>
            {NAV_MODULES.filter((m) => m.group === 'ref').map((item) => {
              const Icon = item.icon;
              const active = activeModule === item.id;
              const badgeCount = item.id === 'revise' && dueWordIds.length > 0 ? dueWordIds.length : 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-teal-600 dark:text-teal-400' : ''}`} />
                  <span className="truncate flex-1 text-left">{item.label}</span>
                  {badgeCount > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
                      {badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <div className="rounded-xl bg-teal-50/80 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/60 p-3 flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <p className="text-[11px] leading-snug text-teal-800 dark:text-teal-200 font-medium">
              Roz sirf 1 Mission + 1 chhoti Story — English khud aani shuru ho jayegi!
            </p>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-20 pt-safe bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onNavigate('tasks')}
              className="flex items-center gap-2 lg:hidden cursor-pointer"
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-teal-700 to-teal-500 flex items-center justify-center text-white font-extrabold text-xs">
                BE
              </div>
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                BolEnglish
              </span>
            </button>

            <div className="hidden lg:flex items-center gap-2 text-sm">
              <span className="font-bold text-slate-800 dark:text-slate-100">
                {activeNavMeta.label}
              </span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="text-slate-500 dark:text-slate-400 text-xs font-medium">
                {activeNavMeta.urdu}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {!isStandalone && (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Install Offline</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('revise', { tab: 'search' })}
                aria-label="Search words and lessons"
                className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4" />
              </button>

              <div
                title="Total XP"
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200/80 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800/70 text-xs font-bold"
              >
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                <span>{xp}</span>
              </div>

              <div
                title="Daily Learning Streak"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 text-amber-700 border border-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/70 text-xs font-bold"
              >
                <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                <span>{displayStreak}</span>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-amber-300 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Offline Mode Strip */}
          {!isOnline && (
            <div className="bg-amber-50 dark:bg-amber-950/60 border-t border-amber-200/80 dark:border-amber-800/70 px-4 py-1.5 text-center text-[11px] font-bold text-amber-900 dark:text-amber-200 flex items-center justify-center gap-1.5">
              <WifiOff className="h-3.5 w-3.5 shrink-0" />
              <span>Offline Mode — Bina internet ke saare tasks, stories aur progress chal rahe hain!</span>
            </div>
          )}

          {/* Compact Back-to-Library pill on mobile when inside deep tool */}
          {insideDeepLibraryTool && (
            <div className="lg:hidden border-t border-slate-100 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 px-4 py-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onNavigate('library')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Library
              </button>
              <span className="text-xs font-bold text-teal-600 dark:text-teal-400 truncate">
                {activeNavMeta.label}
              </span>
            </div>
          )}
        </header>

        {/* Page Content */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-5 pb-24 lg:pb-10">
          <div className="animate-fade-in">{children}</div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
          {MOBILE_GROUPS.map((group) => {
            const Icon = group.icon;
            const active = currentGroup.id === group.id;
            const showDot = group.id === 'library' && dueWordIds.length > 0;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => onNavigate(group.modules[0])}
                className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors cursor-pointer ${
                  active
                    ? 'text-teal-600 dark:text-teal-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <div
                  className={`flex items-center justify-center h-7 w-12 rounded-full transition-colors ${
                    active ? 'bg-teal-50 dark:bg-teal-950/70' : ''
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <span className="leading-none">{group.label}</span>
                {showDot && (
                  <span className="absolute top-2 right-5 h-2 w-2 rounded-full bg-amber-500 ring-2 ring-white dark:ring-slate-900" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      <OfflineInstallModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        canInstall={canInstall}
        onInstall={promptInstall}
        isIOS={isIOS}
        offlineReady={offlineReady}
      />
    </div>
  );
}
