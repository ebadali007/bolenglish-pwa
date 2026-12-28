import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mic,
  MicOff,
  Repeat,
  Square,
  WifiOff,
} from 'lucide-react';
import { PRONUNCIATION_WORDS } from '../../data/pronunciationData.js';
import { useProgress } from '../../context/ProgressContext.jsx';
import { useOfflinePwa } from '../../hooks/useOfflinePwa.js';
import {
  evaluatePronunciation,
  isSpeechRecognitionSupported,
  speak,
  startRecognition,
  stopSpeaking,
} from '../../utils/speech.js';
import { AudioButton } from '../layout/AudioButton.jsx';

export function PronunciationModule({ initialItemId }) {
  const { markLessonComplete, setLastVisited } = useProgress();
  const [selectedId, setSelectedId] = useState(
    initialItemId && PRONUNCIATION_WORDS.some((w) => w.id === initialItemId)
      ? initialItemId
      : PRONUNCIATION_WORDS[0].id
  );

  // Shadowing state
  const [shadowPhase, setShadowPhase] = useState('idle'); // idle | listening | pause | repeat
  const shadowTimerRef = useRef(null);

  // Recording / SpeechRecognition state
  const { isOnline } = useOfflinePwa();
  const micSupported = isSpeechRecognitionSupported();
  const [isRecording, setIsRecording] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [spokenText, setSpokenText] = useState('');
  const [micError, setMicError] = useState('');
  const [evalResult, setEvalResult] = useState(null);
  const [practiceTarget, setPracticeTarget] = useState('word'); // word | sentence
  const recognitionRef = useRef(null);

  const item = PRONUNCIATION_WORDS.find((w) => w.id === selectedId) || PRONUNCIATION_WORDS[0];
  const targetText = practiceTarget === 'word' ? item.word : item.practiceSentence;

  useEffect(() => {
    setShadowPhase('idle');
    setInterimText('');
    setSpokenText('');
    setMicError('');
    setEvalResult(null);
    clearTimeout(shadowTimerRef.current);
    recognitionRef.current?.stop?.();
    setIsRecording(false);
    setLastVisited({
      module: 'pronunciation',
      itemId: item.id,
      title: `Pronunciation: ${item.word}`,
      subtitle: item.syllableGuide,
    });
    return () => {
      clearTimeout(shadowTimerRef.current);
      recognitionRef.current?.stop?.();
      stopSpeaking();
    };
  }, [item.id, item.word, item.syllableGuide, practiceTarget, setLastVisited]);

  const startShadowing = () => {
    if (shadowPhase !== 'idle') {
      clearTimeout(shadowTimerRef.current);
      stopSpeaking();
      setShadowPhase('idle');
      return;
    }
    setShadowPhase('listening');
    speak(targetText, {
      rate: 0.8,
      onEnd: () => {
        setShadowPhase('pause');
        shadowTimerRef.current = setTimeout(() => {
          setShadowPhase('repeat');
          shadowTimerRef.current = setTimeout(() => {
            setShadowPhase('idle');
          }, 4000);
        }, 1800);
      },
      onError: () => setShadowPhase('idle'),
    });
  };

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop?.();
      setIsRecording(false);
      return;
    }
    setMicError('');
    setInterimText('');
    setSpokenText('');
    setEvalResult(null);
    setIsRecording(true);

    recognitionRef.current = startRecognition({
      lang: 'en-US',
      onInterim: (txt) => setInterimText(txt),
      onResult: (finalTxt) => {
        setSpokenText(finalTxt);
        setInterimText('');
        const result = evaluatePronunciation(targetText, finalTxt);
        setEvalResult(result);
        markLessonComplete('pron:practice-done');
      },
      onError: (msg) => setMicError(msg),
      onEnd: () => setIsRecording(false),
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Pronunciation & Shadowing Coach
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          20 sabse mushkil English alfaaz ko Roman Urdu syllables, Shadowing aur Mic Check ke saath sahi bolein!
        </p>
      </div>

      {/* Word Selector Strip */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {PRONUNCIATION_WORDS.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setSelectedId(w.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer transition-all ${
              w.id === item.id
                ? 'bg-teal-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {w.word}
          </button>
        ))}
      </div>

      {/* Main Coaching Card */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {item.urduMeaning}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {item.word}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AudioButton text={item.word} rate={0.65} size="sm" variant="secondary" label="Slow" />
            <AudioButton text={item.word} rate={0.95} size="sm" variant="solid" label="Listen" />
          </div>
        </div>

        {/* Syllable Breakdown */}
        <div className="rounded-2xl bg-teal-50 dark:bg-teal-950/45 border border-teal-200/80 dark:border-teal-800/70 p-4 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
            Roman Urdu Syllable & Stress Guide
          </div>
          <div className="text-2xl sm:text-3xl font-mono font-extrabold text-teal-900 dark:text-teal-100">
            {item.syllableGuide}
          </div>
          <div className="text-xs text-teal-800 dark:text-teal-300">
            Zor (stress) is hissay par dein: <strong>{item.stressedPart}</strong>
          </div>
        </div>

        {/* Common Mistake & Tip */}
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-2xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/60 p-3.5 text-xs space-y-1">
            <div className="font-extrabold uppercase text-rose-700 dark:text-rose-300">
              Common Mistake ✗
            </div>
            <p className="text-rose-900 dark:text-rose-200 leading-relaxed">{item.commonMistakeUr}</p>
          </div>
          <div className="rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 p-3.5 text-xs space-y-1">
            <div className="font-extrabold uppercase text-amber-700 dark:text-amber-300">
              Quick Tip
            </div>
            <p className="text-amber-900 dark:text-amber-200 leading-relaxed">{item.tipUr}</p>
          </div>
        </div>

        {/* Practice Target Switch */}
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
              Practice Target Chunein:
            </div>
            <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setPracticeTarget('word')}
                className={`px-3 py-1 rounded-lg cursor-pointer ${
                  practiceTarget === 'word' ? 'bg-teal-600 text-white' : 'text-slate-500'
                }`}
              >
                Sirf Word
              </button>
              <button
                type="button"
                onClick={() => setPracticeTarget('sentence')}
                className={`px-3 py-1 rounded-lg cursor-pointer ${
                  practiceTarget === 'sentence' ? 'bg-teal-600 text-white' : 'text-slate-500'
                }`}
              >
                Poora Sentence
              </button>
            </div>
          </div>

          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {item.practiceSentence}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {item.practiceSentenceUr}
              </div>
            </div>
            <AudioButton text={item.practiceSentence} size="xs" iconOnly />
          </div>
        </div>

        {/* Shadowing Mode */}
        <div className="rounded-2xl border-2 border-dashed border-teal-300 dark:border-teal-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 font-extrabold text-sm text-teal-800 dark:text-teal-300">
              <Repeat className="h-4 w-4" />
              Shadowing Mode (Listen → Pause → Repeat)
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {shadowPhase === 'idle' && 'Start dabayen — audio bajne ke 2 second baad zor se repeat karen!'}
              {shadowPhase === 'listening' && '🎧 Ghaur se sunein...'}
              {shadowPhase === 'pause' && '⏸️ Taiyar ho jayen...'}
              {shadowPhase === 'repeat' && '🗣️ AB ZOR SE REPEAT KAREN: "' + targetText + '"'}
            </p>
          </div>
          <button
            type="button"
            onClick={startShadowing}
            className={`shrink-0 px-4 py-2.5 min-h-11 rounded-xl font-bold text-xs cursor-pointer transition-all ${
              shadowPhase === 'idle'
                ? 'bg-teal-600 text-white hover:bg-teal-700'
                : shadowPhase === 'repeat'
                  ? 'bg-amber-500 text-white animate-pulse'
                  : 'bg-slate-800 text-white'
            }`}
          >
            {shadowPhase === 'idle' ? 'Start Shadowing' : 'Stop'}
          </button>
        </div>

        {/* Record & Speak Practice (SpeechRecognition) */}
        <div className="rounded-2xl bg-slate-900 text-white p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-extrabold text-base">Record & Speak Check (Live Mic)</h3>
              <p className="text-xs text-slate-300">
                Mic button dabayen aur bolein: <strong className="text-teal-300">“{targetText}”</strong>
              </p>
            </div>
            {micSupported && (
              <button
                type="button"
                onClick={toggleRecording}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 min-h-12 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
                  isRecording
                    ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse'
                    : 'bg-teal-500 hover:bg-teal-400 text-slate-950'
                }`}
              >
                {isRecording ? (
                  <>
                    <Square className="h-4 w-4 fill-current" /> Stop Mic
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" /> Bol kar Check Karen
                  </>
                )}
              </button>
            )}
          </div>

          {!isOnline && (
            <div className="rounded-xl bg-amber-500/15 border border-amber-400/40 p-3.5 flex items-start gap-2.5 text-xs text-amber-100">
              <WifiOff className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
              <span>
                Aap abhi <strong>Offline</strong> hain: Chrome ka live mic speech check internet maangta hai. Tab tak upar <strong>Slow / Normal Audio</strong> aur <strong>Shadowing Mode</strong> 100% offline chal rahe hain!
              </span>
            </div>
          )}

          {!micSupported && (
            <div className="rounded-xl bg-amber-500/15 border border-amber-400/40 p-3.5 flex items-start gap-2.5 text-xs text-amber-100">
              <MicOff className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
              <span>
                Aap ke browser mein live mic speech recognition support nahi hai (Android Chrome ya Desktop Chrome/Edge par best chalta hai). Tab tak upar <strong>Shadowing Mode</strong> aur <strong>Slow Audio</strong> se zor se bol kar practice karen!
              </span>
            </div>
          )}

          {isRecording && (
            <div className="text-xs text-teal-300 font-semibold">
              🎙️ Sun rahe hain... {interimText ? `"${interimText}"` : 'abhi bolein!'}
            </div>
          )}

          {micError && (
            <div className="rounded-xl bg-rose-500/20 border border-rose-400/40 p-3 flex items-start gap-2 text-xs text-rose-100">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-300" />
              <span>{micError}</span>
            </div>
          )}

          {evalResult && (
            <div className="rounded-2xl bg-slate-800 p-4 space-y-2.5 animate-fade-in">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs text-slate-300">
                  Aap ne bola: <strong className="text-white">“{spokenText}”</strong>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                    evalResult.score >= 85
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : evalResult.score >= 60
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {evalResult.score}% Match
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    evalResult.score >= 85
                      ? 'bg-emerald-400'
                      : evalResult.score >= 60
                        ? 'bg-amber-400'
                        : 'bg-rose-400'
                  }`}
                  style={{ width: `${evalResult.score}%` }}
                />
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-100">
                <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{evalResult.feedbackUr}</span>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
