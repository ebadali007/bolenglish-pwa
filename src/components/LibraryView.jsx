import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Headphones,
  Layers,
  MessageCircle,
  MessagesSquare,
  Mic,
  RotateCcw,
  Search,
  SpellCheck2,
  Zap,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { GRAMMAR_LESSONS } from '../data/grammarData.js';
import { VOCAB_WORDS } from '../data/vocabData.js';
import { CONVERSATIONS } from '../data/conversationsData.js';
import { READING_PASSAGES } from '../data/readingData.js';
import { LISTENING_CLIPS } from '../data/listeningData.js';

export function LibraryView({ onNavigate }) {
  const { completedLessons, learnedCount, dueWordIds } = useProgress();

  const grammarDone = completedLessons.filter((id) => id.startsWith('grammar:')).length;
  const convDone = completedLessons.filter((id) => id.startsWith('conv:')).length;
  const readDone = completedLessons.filter((id) => id.startsWith('reading:')).length;
  const listenDone = completedLessons.filter((id) => id.startsWith('listening:')).length;

  const tools = [
    { id: 'grammar', title: 'Grammar Reference', urdu: 'Basics + All 12 Tenses', stat: `${grammarDone}/${GRAMMAR_LESSONS.length} done`, icon: BookOpen, tone: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300' },
    { id: 'helping-verbs', title: 'Helping Verbs Guide', urdu: 'is/am/are, do/does & Modals', stat: '20 verbs + drill', icon: Zap, tone: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' },
    { id: 'vocab', title: 'Vocabulary Bank & SRS', urdu: 'Words + 3D Flashcards', stat: `${learnedCount}/${VOCAB_WORDS.length} learned`, icon: Layers, tone: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300' },
    { id: 'communication', title: 'Communication Cheat Sheets', urdu: 'Polite tone & contractions', stat: '6 guides', icon: MessageCircle, tone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' },
    { id: 'conversations', title: 'Role-Play Chats', urdu: '7 interactive dialogues', stat: `${convDone}/${CONVERSATIONS.length} chats`, icon: MessagesSquare, tone: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300' },
    { id: 'spelling', title: 'Spelling Lab', urdu: 'Dictation, blanks & scramble', stat: '4 rules + 24 words', icon: SpellCheck2, tone: 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300' },
    { id: 'stories', title: 'All Everyday Stories', urdu: 'Tap-to-translate readers', stat: `${readDone}/${READING_PASSAGES.length} stories`, icon: BookMarked, tone: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' },
    { id: 'listening', title: 'Listening Trainer', urdu: 'Slow / Clear / Normal audio', stat: `${listenDone}/${LISTENING_CLIPS.length} clips`, icon: Headphones, tone: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300' },
    { id: 'pronunciation', title: 'Pronunciation Coach', urdu: 'Syllables, Shadowing & Mic', stat: '20 tricky words', icon: Mic, tone: 'bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300' },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Reference Library & Extra Tools
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Jab kisi rule, word, spelling ya grammar detail ko gehrai se dekhna ho to yahan se kholein.
        </p>
      </div>

      {/* Quick Search / SRS Shortcut */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onNavigate('revise', { tab: 'search' })}
          className="text-left rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-4 flex items-center justify-between gap-3 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/15 flex items-center justify-center">
              <Search className="h-5 w-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm">Global Search & Bookmarks</div>
              <div className="text-xs text-slate-300">Koi bhi rule ya lafz dhoondein</div>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('revise', { tab: 'srs' })}
          className="text-left rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 p-4 flex items-center justify-between gap-3 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm text-amber-950 dark:text-amber-100">
                SRS Review ({dueWordIds.length} Due)
              </div>
              <div className="text-xs text-amber-800/80 dark:text-amber-300">
                Purane alfaaz pakke karen
              </div>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-amber-600" />
        </button>
      </div>

      {/* All 9 Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => onNavigate(tool.id)}
              className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-teal-300 p-4 flex items-start gap-3 cursor-pointer transition-all"
            >
              <div className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center ${tool.tone}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                    {tool.title}
                  </h2>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-teal-500" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {tool.urdu}
                </p>
                <span className="mt-2 inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {tool.stat}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
