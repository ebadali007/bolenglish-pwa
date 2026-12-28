import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  X,
  XCircle,
} from 'lucide-react';
import { READING_PASSAGES } from '../../data/readingData.js';
import { useProgress } from '../../context/ProgressContext.jsx';
import { AudioButton } from '../layout/AudioButton.jsx';

function cleanToken(token) {
  return token.toLowerCase().replace(/[^a-z']/g, '');
}

export function ReadingModule({ initialItemId }) {
  const { completedLessons, markLessonComplete, recordQuizAnswer, setLastVisited } = useProgress();
  const [selectedId, setSelectedId] = useState(
    initialItemId && READING_PASSAGES.some((p) => p.id === initialItemId)
      ? initialItemId
      : READING_PASSAGES[0].id
  );
  const [showFullUrdu, setShowFullUrdu] = useState(false);
  const [readSpeed, setReadSpeed] = useState(0.95);
  const [activeWord, setActiveWord] = useState(null);
  const [answers, setAnswers] = useState({});

  const passage = READING_PASSAGES.find((p) => p.id === selectedId) || READING_PASSAGES[0];
  const fullEnglishText = passage.paragraphs.join(' ');

  useEffect(() => {
    setActiveWord(null);
    setAnswers({});
    setShowFullUrdu(false);
    setLastVisited({
      module: 'reading',
      itemId: passage.id,
      title: passage.title,
      subtitle: 'Guided Reading',
    });
  }, [passage.id, passage.title, setLastVisited]);

  const handleWordTap = (rawToken) => {
    const cleaned = cleanToken(rawToken);
    if (!cleaned) return;
    const entry = passage.glossary[cleaned] || passage.glossary[cleaned.replace(/s$/, '')];
    setActiveWord({
      word: rawToken.replace(/[^a-zA-Z'’-]/g, ''),
      info: entry || null,
    });
  };

  const handleAnswer = (qIdx, optIdx, correctIdx) => {
    if (answers[qIdx] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    recordQuizAnswer(optIdx === correctIdx);
  };

  const isDone = completedLessons.includes(`reading:${passage.id}`);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Guided Reading Practice
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Kisi bhi lafz par tap karen aur foran Roman Urdu matlab + audio sunein!
        </p>
      </div>

      {/* Passage Selector */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {READING_PASSAGES.map((p) => {
          const done = completedLessons.includes(`reading:${p.id}`);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                p.id === passage.id
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {done && <CheckCircle2 className="h-3.5 w-3.5" />}
              <span>L{p.level}: {p.title}</span>
            </button>
          );
        })}
      </div>

      {/* Controls Bar */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300">
            {passage.levelLabel} • {passage.cefr}
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
            {passage.title}
          </h2>
          <p className="text-xs text-slate-500">{passage.urduTitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setReadSpeed(0.75)}
              className={`px-2.5 py-1.5 rounded-lg cursor-pointer ${
                readSpeed === 0.75 ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs' : 'text-slate-500'
              }`}
            >
              Slow
            </button>
            <button
              type="button"
              onClick={() => setReadSpeed(0.95)}
              className={`px-2.5 py-1.5 rounded-lg cursor-pointer ${
                readSpeed === 0.95 ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs' : 'text-slate-500'
              }`}
            >
              Normal
            </button>
          </div>
          <AudioButton
            text={fullEnglishText}
            rate={readSpeed}
            label="Read Aloud"
            variant="solid"
            size="sm"
          />
          <button
            type="button"
            onClick={() => setShowFullUrdu((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {showFullUrdu ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showFullUrdu ? 'Hide Urdu' : 'Full Urdu'}
          </button>
        </div>
      </div>

      {/* Tap-to-Translate Popup Banner */}
      {activeWord && (
        <div className="rounded-2xl bg-teal-50 dark:bg-teal-950/60 border-2 border-teal-300 dark:border-teal-700 p-4 flex items-center justify-between gap-3 animate-fade-in">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold text-teal-900 dark:text-teal-100">
                {activeWord.word}
              </span>
              {activeWord.info?.pos && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/80 dark:bg-slate-900 text-teal-700 dark:text-teal-300">
                  {activeWord.info.pos}
                </span>
              )}
            </div>
            {activeWord.info ? (
              <div className="text-sm text-teal-800 dark:text-teal-200">
                <strong>Matlab:</strong> {activeWord.info.ur}{' '}
                <span className="text-xs font-mono opacity-80">({activeWord.info.pron})</span>
              </div>
            ) : (
              <div className="text-xs text-teal-700 dark:text-teal-300">
                Basic grammar/connecting word — Audio sun kar pronunciation practice karen!
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <AudioButton text={activeWord.word} rate={0.8} size="xs" label="Listen" />
            <button
              type="button"
              onClick={() => setActiveWord(null)}
              className="h-8 w-8 rounded-lg flex items-center justify-center bg-white/80 dark:bg-slate-900 text-slate-500 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Interactive Story Text */}
      <article className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 space-y-5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-600 dark:text-teal-400">
          <HelpCircle className="h-4 w-4" />
          <span>Tip: Underline wale ya kisi bhi lafz par tap karke Roman Urdu matlab dekhein.</span>
        </div>

        {passage.paragraphs.map((para, pIdx) => (
          <div key={pIdx} className="space-y-2">
            <p className="text-base sm:text-lg leading-[2] text-slate-800 dark:text-slate-100 font-medium">
              {para.split(' ').map((token, tIdx) => {
                const cleaned = cleanToken(token);
                const hasEntry = Boolean(
                  passage.glossary[cleaned] || passage.glossary[cleaned.replace(/s$/, '')]
                );
                const isSelected = activeWord?.word === token.replace(/[^a-zA-Z'’-]/g, '');
                return (
                  <button
                    key={tIdx}
                    type="button"
                    onClick={() => handleWordTap(token)}
                    className={`inline mr-1.5 px-0.5 rounded-md transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-teal-600 text-white'
                        : hasEntry
                          ? 'hover:bg-teal-100 dark:hover:bg-teal-900/50 underline decoration-dotted decoration-teal-400/80 underline-offset-4'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {token}
                  </button>
                );
              })}
            </p>
            {showFullUrdu && (
              <p className="text-sm text-teal-800 dark:text-teal-200 bg-teal-50/70 dark:bg-teal-950/35 rounded-xl p-3 border border-teal-100 dark:border-teal-900/50 leading-relaxed">
                {passage.fullUrduTranslation[pIdx]}
              </p>
            )}
          </div>
        ))}
      </article>

      {/* Comprehension Questions */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
          Comprehension Check (Samajh ka Test)
        </h3>
        {passage.questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          const answered = picked !== undefined;
          return (
            <div key={qIdx} className="space-y-2.5">
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                {qIdx + 1}. {q.question}
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {q.options.map((opt, oIdx) => {
                  let cls =
                    'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-400';
                  if (answered) {
                    if (oIdx === q.answerIndex) {
                      cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
                    } else if (oIdx === picked) {
                      cls = 'bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
                    } else {
                      cls = 'opacity-50 border-slate-200 dark:border-slate-800';
                    }
                  }
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleAnswer(qIdx, oIdx, q.answerIndex)}
                      className={`text-left px-3.5 py-2.5 min-h-11 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div className="flex items-start gap-2 text-xs p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                  {picked === q.answerIndex ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>{q.explanationUr}</span>
                </div>
              )}
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => markLessonComplete(`reading:${passage.id}`)}
          className={`w-full min-h-12 rounded-2xl font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer ${
            isDone ? 'bg-emerald-600 text-white' : 'bg-teal-600 hover:bg-teal-700 text-white'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isDone ? 'Story Completed ✓' : 'Mark Story as Completed'}
        </button>
      </div>
    </div>
  );
}
