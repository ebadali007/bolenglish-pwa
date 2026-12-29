import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  Flame,
  Gamepad2,
  Library,
  Play,
  Repeat,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  WifiOff,
  XCircle,
} from 'lucide-react';
import { DAILY_MISSIONS } from '../data/tasksData.js';
import { useProgress } from '../context/ProgressContext.jsx';
import { useOfflinePwa } from '../hooks/useOfflinePwa.js';
import { speak, stopSpeaking } from '../utils/speech.js';
import { AudioButton } from './layout/AudioButton.jsx';
import { OfflineInstallModal } from './layout/OfflineInstallModal.jsx';

function shuffleStable(items, seedText = '') {
  const arr = items.map((word, idx) => ({ word, id: `${idx}-${word}` }));
  let seed = 17;
  for (let i = 0; i < seedText.length; i += 1) {
    seed = (seed * 31 + seedText.charCodeAt(i)) % 997;
  }
  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (seed * 17 + 13) % 997;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function MissionPlayer({ mission, onBack, onCompleteMission, onNavigate, isDone }) {
  const { recordQuizAnswer } = useProgress();
  // Steps: 0=Phrases, 1=Scene, 2=Practice, 3=Speak, 4=Celebration
  const [step, setStep] = useState(0);
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [pickedTiles, setPickedTiles] = useState([]);
  const [pickedChoice, setPickedChoice] = useState(null);
  const [drillChecked, setDrillChecked] = useState(null); // { ok, text }
  const [shadowPhase, setShadowPhase] = useState('idle');
  const timerRef = useRef(null);

  const currentDrill = mission.practice[practiceIdx];
  const tilePool = useMemo(() => {
    if (!currentDrill || currentDrill.type !== 'build') return [];
    const combined = [...currentDrill.correctWords, ...(currentDrill.extraWords || [])];
    return shuffleStable(combined, `${mission.id}-${practiceIdx}`);
  }, [currentDrill, mission.id, practiceIdx]);

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    setPickedTiles([]);
    setPickedChoice(null);
    setDrillChecked(null);
  }, [practiceIdx, step]);

  const checkBuildDrill = () => {
    const built = pickedTiles.map((t) => t.word).join(' ');
    const expected = currentDrill.correctWords.join(' ');
    const ok = built.toLowerCase() === expected.toLowerCase();
    setDrillChecked({ ok, expected });
    recordQuizAnswer(ok);
  };

  const handleChoiceDrill = (optIdx) => {
    if (drillChecked !== null) return;
    setPickedChoice(optIdx);
    const ok = optIdx === currentDrill.answerIndex;
    setDrillChecked({ ok });
    recordQuizAnswer(ok);
  };

  const handleNextDrill = () => {
    if (practiceIdx + 1 >= mission.practice.length) {
      setStep(3);
    } else {
      setPracticeIdx((i) => i + 1);
    }
  };

  const runShadowing = () => {
    if (shadowPhase !== 'idle') {
      clearTimeout(timerRef.current);
      stopSpeaking();
      setShadowPhase('idle');
      return;
    }
    setShadowPhase('listening');
    speak(mission.speakChallenge.sentence, {
      rate: 0.8,
      onEnd: () => {
        setShadowPhase('pause');
        timerRef.current = setTimeout(() => {
          setShadowPhase('repeat');
          timerRef.current = setTimeout(() => setShadowPhase('idle'), 3500);
        }, 1500);
      },
      onError: () => setShadowPhase('idle'),
    });
  };

  const finishMission = () => {
    onCompleteMission(mission);
    setStep(4);
  };

  const stepLabels = ['Seekho', 'Scene', 'Practice', 'Bolo'];

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          All Tasks
        </button>
        <div className="text-xs font-extrabold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-full">
          Mission {mission.number} • +{mission.xpReward} XP
        </div>
      </div>

      {/* Step Progress */}
      {step < 4 && (
        <div className="space-y-2">
          <div className="grid grid-cols-4 gap-1.5">
            {stepLabels.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                onClick={() => idx <= step && setStep(idx)}
                className={`text-center py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                  idx === step
                    ? 'bg-teal-600 text-white shadow-xs'
                    : idx < step
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 cursor-pointer'
                      : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
                }`}
              >
                {idx + 1}. {lbl}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 0: LEARN 4 PHRASES */}
      {step === 0 && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {mission.title}
            </h1>
            <p className="text-sm text-teal-700 dark:text-teal-400 font-semibold">
              {mission.urduTitle}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
              🎯 <strong>Aaj ka goal:</strong> {mission.goalUr}
            </p>
          </div>

          <div className="space-y-3">
            {mission.phrases.map((p, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                      {p.en}
                    </div>
                    <div className="text-sm font-semibold text-teal-700 dark:text-teal-400">
                      {p.ur}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">
                      /{p.pron}/
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-1.5 shrink-0">
                    <AudioButton text={p.en} rate={0.75} size="xs" label="Slow" variant="secondary" />
                    <AudioButton text={p.en} rate={0.95} size="xs" iconOnly />
                  </div>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 rounded-lg px-2.5 py-1.5">
                  💡 {p.whenUr}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setStep(1)}
            className="w-full min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            Agla Qadam: Chhota Scene Dekhein
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* STEP 1: MINI SCENE */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-1">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Ab yeh phrases asli baat cheet mein dekhein!
            </h2>
            <p className="text-xs text-slate-500">
              Har bubble ke speaker button par tap karke suniye — phir khud repeat karen.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
            {mission.scene.map((line, i) => {
              const isYou = line.speaker === 'you';
              return (
                <div key={i} className={`flex ${isYou ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[88%] rounded-2xl p-3.5 shadow-xs space-y-1 ${
                      isYou
                        ? 'bg-teal-600 text-white rounded-br-sm'
                        : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-bl-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-[10px] font-bold uppercase ${
                          isYou ? 'text-teal-100' : 'text-teal-600 dark:text-teal-400'
                        }`}
                      >
                        {line.name}
                      </span>
                      <AudioButton
                        text={line.en}
                        size="xs"
                        iconOnly
                        variant={isYou ? 'secondary' : 'primary'}
                      />
                    </div>
                    <p className="text-sm font-bold leading-snug">{line.en}</p>
                    <p className={`text-xs ${isYou ? 'text-teal-50/90' : 'text-slate-500 dark:text-slate-300'}`}>
                      {line.ur}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            Ab Apni Baari: Quick Practice ({mission.practice.length} Tasks)
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* STEP 2: INTERACTIVE PRACTICE */}
      {step === 2 && currentDrill && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-teal-700 dark:text-teal-400">
              Practice {practiceIdx + 1} / {mission.practice.length}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              {currentDrill.type === 'build' ? 'Jumla Banayen' : 'Sahi Jawab Chunein'}
            </span>
          </div>

          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
            {currentDrill.promptUr}
          </h2>

          {currentDrill.type === 'build' ? (
            <div className="space-y-4">
              <div className="min-h-16 p-3 rounded-2xl border-2 border-dashed border-teal-300 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20 flex flex-wrap gap-2 items-center">
                {pickedTiles.length === 0 ? (
                  <span className="text-xs text-slate-400">Neeche se words ko sahi order mein tap karen...</span>
                ) : (
                  pickedTiles.map((tile) => (
                    <button
                      key={tile.id}
                      type="button"
                      disabled={Boolean(drillChecked)}
                      onClick={() => setPickedTiles((prev) => prev.filter((t) => t.id !== tile.id))}
                      className="px-3.5 py-2 rounded-xl bg-teal-600 text-white font-bold text-sm cursor-pointer active:scale-95"
                    >
                      {tile.word}
                    </button>
                  ))
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {tilePool.map((tile) => {
                  const used = pickedTiles.some((t) => t.id === tile.id);
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      disabled={used || Boolean(drillChecked)}
                      onClick={() => setPickedTiles((prev) => [...prev, tile])}
                      className={`px-3.5 py-2.5 min-h-11 rounded-xl font-bold text-sm border-2 transition-all cursor-pointer ${
                        used
                          ? 'opacity-25 bg-slate-100 border-slate-200 dark:bg-slate-800 dark:border-slate-700'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-500 active:scale-95'
                      }`}
                    >
                      {tile.word}
                    </button>
                  );
                })}
              </div>

              {!drillChecked ? (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPickedTiles([])}
                    className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Clear
                  </button>
                  <button
                    type="button"
                    disabled={pickedTiles.length === 0}
                    onClick={checkBuildDrill}
                    className="flex-1 min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold text-sm cursor-pointer"
                  >
                    Check Answer
                  </button>
                </div>
              ) : (
                <div className="space-y-3 animate-fade-in">
                  <div
                    className={`p-3.5 rounded-2xl flex items-start justify-between gap-2 text-xs sm:text-sm ${
                      drillChecked.ok
                        ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {drillChecked.ok ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="font-extrabold">
                          {drillChecked.ok
                            ? 'Shabash! Bilkul sahi jumla!'
                            : `Sahi jumla: "${currentDrill.fullEn}"`}
                        </div>
                        <div className="text-xs opacity-90 mt-0.5">{currentDrill.hintUr}</div>
                      </div>
                    </div>
                    <AudioButton text={currentDrill.fullEn} size="xs" iconOnly />
                  </div>
                  <button
                    type="button"
                    onClick={handleNextDrill}
                    className="w-full min-h-12 rounded-2xl bg-teal-600 text-white font-bold text-sm cursor-pointer"
                  >
                    {practiceIdx + 1 >= mission.practice.length ? 'Aakhri Step: Zor se Bolo →' : 'Next Practice →'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {currentDrill.speakerEn && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    “{currentDrill.speakerEn}”
                  </span>
                  <AudioButton text={currentDrill.speakerEn} size="xs" iconOnly />
                </div>
              )}
              <div className="space-y-2">
                {currentDrill.options.map((opt, idx) => {
                  const answered = drillChecked !== null;
                  let cls =
                    'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-teal-400';
                  if (answered) {
                    if (idx === currentDrill.answerIndex) {
                      cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200';
                    } else if (idx === pickedChoice) {
                      cls = 'bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200';
                    } else {
                      cls = 'opacity-50 border-slate-200 dark:border-slate-800';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChoiceDrill(idx)}
                      className={`w-full text-left px-4 py-3 min-h-11 rounded-xl border-2 text-sm font-bold cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {drillChecked && (
                <div className="space-y-3 animate-fade-in">
                  <div
                    className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
                      drillChecked.ok
                        ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                    }`}
                  >
                    {drillChecked.ok ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <span>{currentDrill.explanationUr}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextDrill}
                    className="w-full min-h-12 rounded-2xl bg-teal-600 text-white font-bold text-sm cursor-pointer"
                  >
                    {practiceIdx + 1 >= mission.practice.length ? 'Aakhri Step: Zor se Bolo →' : 'Next Practice →'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* STEP 3: SPEAK ALOUD CHALLENGE */}
      {step === 3 && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-5 text-center">
          <div className="h-14 w-14 mx-auto rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Volume2 className="h-7 w-7" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Aakhri Task • 2 Dafa Zor se Bolein!
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
              “{mission.speakChallenge.sentence}”
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {mission.speakChallenge.ur}
            </p>
            <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 rounded-xl px-3 py-2 inline-block mt-2">
              💡 {mission.speakChallenge.tipUr}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <AudioButton
              text={mission.speakChallenge.sentence}
              rate={0.75}
              size="md"
              variant="secondary"
              label="Slow Suno"
            />
            <AudioButton
              text={mission.speakChallenge.sentence}
              rate={0.95}
              size="md"
              variant="solid"
              label="Normal Suno"
            />
          </div>

          <button
            type="button"
            onClick={runShadowing}
            className={`w-full min-h-12 rounded-2xl font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer border-2 transition-all ${
              shadowPhase === 'repeat'
                ? 'bg-amber-500 border-amber-500 text-white animate-pulse'
                : shadowPhase === 'idle'
                  ? 'border-teal-300 dark:border-teal-700 text-teal-700 dark:text-teal-300 bg-teal-50/50 dark:bg-teal-950/30'
                  : 'bg-slate-800 border-slate-800 text-white'
            }`}
          >
            <Repeat className="h-4 w-4" />
            {shadowPhase === 'idle' && 'Shadowing Start (Suno → Pause → Repeat)'}
            {shadowPhase === 'listening' && '🎧 Ghaur se sunein...'}
            {shadowPhase === 'pause' && '⏸️ Taiyar ho jayen...'}
            {shadowPhase === 'repeat' && '🗣️ AB ZOR SE REPEAT KAREN!'}
          </button>

          <button
            type="button"
            onClick={finishMission}
            className="w-full min-h-13 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold text-sm shadow-md cursor-pointer"
          >
            {isDone ? 'Mission Dobara Complete ✓' : `Maine Bol Liya! Complete & +${mission.xpReward} XP 🎉`}
          </button>
        </div>
      )}

      {/* STEP 4: CELEBRATION */}
      {step === 4 && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 p-6 sm:p-8 text-center space-y-5 animate-fade-in">
          <div className="text-5xl">🎉</div>
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Shabash! Mission {mission.number} Complete!
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Aap ne aaj <strong>{mission.phrases.length} real-life sentences</strong> seekhe, practice ki, aur bol kar dekha!
            </p>
            <div className="inline-flex items-center gap-1.5 mt-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 text-sm font-extrabold">
              <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
              +{mission.xpReward} XP Earned
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-2.5 text-left">
            {mission.relatedSituationId && (
              <button
                type="button"
                onClick={() => onNavigate('situations', { itemId: mission.relatedSituationId })}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-400 cursor-pointer"
              >
                <div className="text-[11px] font-bold text-teal-600 dark:text-teal-400">More Lines</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Is Situation ka Poora Pack →
                </div>
              </button>
            )}
            {mission.relatedStoryId && (
              <button
                type="button"
                onClick={() => onNavigate('stories', { itemId: mission.relatedStoryId })}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-400 cursor-pointer"
              >
                <div className="text-[11px] font-bold text-rose-600 dark:text-rose-400">Read Story</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Is se Juri Kahani Parhein →
                </div>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onBack}
            className="w-full min-h-12 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
          >
            Agle Mission par Jayen →
          </button>
        </div>
      )}
    </div>
  );
}

export function TasksView({ initialItemId, onNavigate }) {
  const { displayStreak, xp, completedLessons, markLessonComplete, addXp, setLastVisited } = useProgress();
  const { isOnline, offlineReady, canInstall, promptInstall, isStandalone, isIOS } = useOfflinePwa();
  const [activeMissionId, setActiveMissionId] = useState(
    initialItemId && DAILY_MISSIONS.some((m) => m.id === initialItemId) ? initialItemId : null
  );
  const [showInstallModal, setShowInstallModal] = useState(false);

  const completedMissions = DAILY_MISSIONS.filter((m) =>
    completedLessons.includes(`tasks:${m.id}`)
  );
  const nextMission =
    DAILY_MISSIONS.find((m) => !completedLessons.includes(`tasks:${m.id}`)) || DAILY_MISSIONS[0];

  const activeMission = DAILY_MISSIONS.find((m) => m.id === activeMissionId) || null;

  useEffect(() => {
    if (activeMission) {
      setLastVisited({
        module: 'tasks',
        itemId: activeMission.id,
        title: `Mission ${activeMission.number}: ${activeMission.title}`,
        subtitle: `Daily Task • ${activeMission.durationMin} min`,
      });
    }
  }, [activeMission, setLastVisited]);

  const handleCompleteMission = (mission) => {
    const key = `tasks:${mission.id}`;
    if (!completedLessons.includes(key)) {
      markLessonComplete(key);
      addXp(mission.xpReward);
    } else {
      addXp(10);
    }
  };

  if (activeMission) {
    return (
      <MissionPlayer
        mission={activeMission}
        isDone={completedLessons.includes(`tasks:${activeMission.id}`)}
        onBack={() => setActiveMissionId(null)}
        onCompleteMission={handleCompleteMission}
        onNavigate={onNavigate}
      />
    );
  }

  return (
    <div className="space-y-5">
      {/* Friendly Hero: Today's Next Mission */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-600 text-white p-5 sm:p-6 shadow-lg shadow-teal-900/15">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-bold">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Aaj ka Task • Sirf {nextMission.durationMin} Minute
            </span>
            <div className="flex items-center gap-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1 bg-black/20 px-2.5 py-1 rounded-full">
                <Flame className="h-3.5 w-3.5 text-amber-300 fill-amber-300" /> {displayStreak} din
              </span>
              <span className="inline-flex items-center gap-1 bg-black/20 px-2.5 py-1 rounded-full">
                <Star className="h-3.5 w-3.5 text-amber-300 fill-amber-300" /> {xp} XP
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Mission {nextMission.number}: {nextMission.title}
            </h1>
            <p className="text-sm text-teal-50/95">{nextMission.goalUr}</p>
          </div>

          <button
            type="button"
            onClick={() => setActiveMissionId(nextMission.id)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-12 rounded-2xl bg-white text-teal-800 hover:bg-teal-50 font-extrabold text-sm shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <Play className="h-4 w-4 fill-teal-700" />
            Abhi Shuru Karen (+{nextMission.xpReward} XP)
          </button>
        </div>
      </section>

      {/* 4 Clear Ways to Learn */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { id: 'practice', title: 'Practice', sub: 'Games & Drills', icon: Gamepad2, tone: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' },
          { id: 'stories', title: 'Stories', sub: '8 Short Tales', icon: BookOpen, tone: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' },
          { id: 'situations', title: 'Situations', sub: 'Abhi Kya Bolun?', icon: Compass, tone: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300' },
          { id: 'library', title: 'Library', sub: 'Grammar & Tools', icon: Library, tone: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-teal-300 p-3.5 flex flex-col gap-2 cursor-pointer transition-all active:scale-95"
            >
              <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${item.tone}`}>
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div>
                <div className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                  {item.title}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.sub}</div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Compact Offline Banner */}
      {!isStandalone && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-teal-200/70 dark:border-teal-900/60 px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <WifiOff className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
              {offlineReady ? (
                <span>
                  <strong className="text-emerald-700 dark:text-emerald-400">Offline Ready ✓</strong> — Bina internet ke chalne ke liye Install karen.
                </span>
              ) : (
                <span>Phone par offline chalane ke liye Home Screen par save karen.</span>
              )}
            </p>
          </div>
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
            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-teal-600 text-white text-[11px] font-bold cursor-pointer"
          >
            <Download className="h-3 w-3" />
            Install
          </button>
        </section>
      )}

      {/* Sequential 10 Daily Missions */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Step-by-Step Missions ({completedMissions.length}/{DAILY_MISSIONS.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ek mission = 4 lines + 1 mini scene + practice + bolna. Koi confusion nahi!
            </p>
          </div>
        </div>

        <div className="h-2 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 transition-all duration-500"
            style={{ width: `${Math.round((completedMissions.length / DAILY_MISSIONS.length) * 100)}%` }}
          />
        </div>

        <div className="space-y-2.5">
          {DAILY_MISSIONS.map((m) => {
            const done = completedLessons.includes(`tasks:${m.id}`);
            const isNext = nextMission.id === m.id && !done;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveMissionId(m.id)}
                className={`w-full text-left flex items-center gap-3.5 p-4 rounded-2xl border-2 transition-all cursor-pointer active:scale-[0.99] ${
                  done
                    ? 'bg-emerald-50/50 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900/60'
                    : isNext
                      ? 'bg-white dark:bg-slate-900 border-teal-500 shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-teal-300'
                }`}
              >
                <div
                  className={`h-11 w-11 shrink-0 rounded-2xl flex items-center justify-center font-extrabold text-sm ${
                    done
                      ? 'bg-emerald-600 text-white'
                      : isNext
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {done ? <CheckCircle2 className="h-5 w-5" /> : m.number}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {m.title}
                    </span>
                    {isNext && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300">
                        START HERE
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {m.urduTitle}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-[11px] font-semibold text-slate-400">
                    <span>{m.durationMin} min</span>
                    <span>•</span>
                    <span>{m.cefr}</span>
                    <span>•</span>
                    <span className="text-amber-600 dark:text-amber-400">+{m.xpReward} XP</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
              </button>
            );
          })}
        </div>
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
