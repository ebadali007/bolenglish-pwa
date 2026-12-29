import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { calculateNextReview, isDueForReview } from '../utils/srs.js';

const STORAGE_KEY = 'bolenglish_progress_v1';

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d);
}

const DEFAULT_STATE = {
  streak: { count: 0, lastActiveDate: null },
  xp: 0,
  completedLessons: [],
  vocab: {},
  quizStats: { totalAnswered: 0, totalCorrect: 0 },
  lastVisited: {
    module: 'tasks',
    itemId: 'mission-1',
    title: 'Mission 1: Salam Dua & Taaruf',
    subtitle: 'Daily Task • 5 min',
  },
  theme: 'light',
};

function loadInitialState() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      xp: Number(parsed.xp) || 0,
      streak: { ...DEFAULT_STATE.streak, ...(parsed.streak || {}) },
      quizStats: { ...DEFAULT_STATE.quizStats, ...(parsed.quizStats || {}) },
      lastVisited: { ...DEFAULT_STATE.lastVisited, ...(parsed.lastVisited || {}) },
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      vocab: parsed.vocab && typeof parsed.vocab === 'object' ? parsed.vocab : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function bumpStreak(streak) {
  const today = getLocalDateKey();
  if (streak.lastActiveDate === today) {
    return streak;
  }
  const yesterday = getYesterdayKey();
  const nextCount = streak.lastActiveDate === yesterday ? streak.count + 1 : 1;
  return { count: nextCount, lastActiveDate: today };
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota exceeded or blocked
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.theme === 'dark' ? '#0B1120' : '#0f766e');
    }
  }, [state.theme]);

  const markLessonComplete = useCallback((id) => {
    setState((prev) => {
      const already = prev.completedLessons.includes(id);
      return {
        ...prev,
        streak: bumpStreak(prev.streak),
        completedLessons: already ? prev.completedLessons : [...prev.completedLessons, id],
      };
    });
  }, []);

  const toggleVocabBookmark = useCallback((wordId) => {
    setState((prev) => {
      const current = prev.vocab[wordId] || {
        learned: false,
        bookmarked: false,
        srsLevel: 0,
        nextReviewAt: null,
        correctCount: 0,
      };
      return {
        ...prev,
        vocab: {
          ...prev.vocab,
          [wordId]: { ...current, bookmarked: !current.bookmarked },
        },
      };
    });
  }, []);

  const toggleVocabLearned = useCallback((wordId) => {
    setState((prev) => {
      const current = prev.vocab[wordId] || {
        learned: false,
        bookmarked: false,
        srsLevel: 0,
        nextReviewAt: null,
        correctCount: 0,
      };
      const willLearn = !current.learned;
      const srsUpdate = willLearn
        ? calculateNextReview(current.srsLevel, true)
        : { srsLevel: 0, nextReviewAt: Date.now() };
      return {
        ...prev,
        streak: bumpStreak(prev.streak),
        vocab: {
          ...prev.vocab,
          [wordId]: {
            ...current,
            learned: willLearn,
            ...srsUpdate,
          },
        },
      };
    });
  }, []);

  const recordSrsResult = useCallback((wordId, remembered) => {
    setState((prev) => {
      const current = prev.vocab[wordId] || {
        learned: false,
        bookmarked: false,
        srsLevel: 0,
        nextReviewAt: null,
        correctCount: 0,
      };
      const { srsLevel, nextReviewAt } = calculateNextReview(current.srsLevel, remembered);
      return {
        ...prev,
        streak: bumpStreak(prev.streak),
        vocab: {
          ...prev.vocab,
          [wordId]: {
            ...current,
            learned: remembered ? true : current.learned,
            srsLevel,
            nextReviewAt,
            correctCount: remembered ? (current.correctCount || 0) + 1 : current.correctCount || 0,
          },
        },
      };
    });
  }, []);

  const recordQuizAnswer = useCallback((isCorrect) => {
    setState((prev) => ({
      ...prev,
      streak: bumpStreak(prev.streak),
      xp: prev.xp + (isCorrect ? 10 : 2),
      quizStats: {
        totalAnswered: prev.quizStats.totalAnswered + 1,
        totalCorrect: prev.quizStats.totalCorrect + (isCorrect ? 1 : 0),
      },
    }));
  }, []);

  const addXp = useCallback((amount) => {
    const safe = Number(amount) || 0;
    if (safe <= 0) return;
    setState((prev) => ({
      ...prev,
      streak: bumpStreak(prev.streak),
      xp: prev.xp + safe,
    }));
  }, []);

  const setLastVisited = useCallback((payload) => {
    setState((prev) => {
      if (
        prev.lastVisited.module === payload.module &&
        prev.lastVisited.itemId === payload.itemId
      ) {
        return prev;
      }
      return {
        ...prev,
        lastVisited: payload,
      };
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
    }));
  }, []);

  const computed = useMemo(() => {
    const now = Date.now();
    const vocabEntries = Object.entries(state.vocab);
    const dueWordIds = vocabEntries
      .filter(([, entry]) => isDueForReview(entry, now))
      .map(([id]) => id);
    const bookmarkedWordIds = vocabEntries
      .filter(([, entry]) => entry.bookmarked)
      .map(([id]) => id);
    const learnedCount = vocabEntries.filter(([, entry]) => entry.learned).length;
    const quizAccuracy =
      state.quizStats.totalAnswered > 0
        ? Math.round((state.quizStats.totalCorrect / state.quizStats.totalAnswered) * 100)
        : 0;

    return {
      dueWordIds,
      bookmarkedWordIds,
      learnedCount,
      quizAccuracy,
    };
  }, [state.vocab, state.quizStats]);

  // Display streak as 0 if user missed more than 1 day
  const displayStreak = useMemo(() => {
    const today = getLocalDateKey();
    const yesterday = getYesterdayKey();
    if (
      state.streak.lastActiveDate === today ||
      state.streak.lastActiveDate === yesterday
    ) {
      return state.streak.count;
    }
    return 0;
  }, [state.streak]);

  const value = useMemo(
    () => ({
      ...state,
      displayStreak,
      ...computed,
      markLessonComplete,
      toggleVocabBookmark,
      toggleVocabLearned,
      recordSrsResult,
      recordQuizAnswer,
      addXp,
      setLastVisited,
      toggleTheme,
      resetProgress,
    }),
    [
      state,
      displayStreak,
      computed,
      markLessonComplete,
      toggleVocabBookmark,
      toggleVocabLearned,
      recordSrsResult,
      recordQuizAnswer,
      addXp,
      setLastVisited,
      toggleTheme,
      resetProgress,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}
