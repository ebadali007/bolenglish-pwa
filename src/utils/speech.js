let cachedVoices = [];
let activeUtteranceId = 0;

function loadVoices() {
  if (!isTTSSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices && voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
  }
}

export function isTTSSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

function pickEnglishVoice() {
  const voices = loadVoices();
  if (!voices.length) return null;

  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;

  const offlinePreferred = [
    (v) => v.localService && v.lang === 'en-US',
    (v) => v.localService && v.lang === 'en-GB',
    (v) => v.localService && v.lang.toLowerCase().startsWith('en'),
  ];

  const onlinePreferred = [
    (v) => v.name.toLowerCase().includes('google us english'),
    (v) => v.name.toLowerCase().includes('samantha') || v.name.toLowerCase().includes('aria'),
    (v) => v.lang === 'en-US' && v.localService,
    (v) => v.lang === 'en-US',
    (v) => v.lang === 'en-GB',
    (v) => v.lang.toLowerCase().startsWith('en'),
  ];

  const preferred = isOffline ? [...offlinePreferred, ...onlinePreferred] : onlinePreferred;

  for (const matcher of preferred) {
    const found = voices.find(matcher);
    if (found) return found;
  }
  return null;
}

export function stopSpeaking() {
  activeUtteranceId += 1;
  if (isTTSSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore cancellation edge cases
    }
  }
}

export function speak(text, { rate = 0.9, pitch = 1, lang = 'en-US', onStart, onEnd, onError } = {}) {
  if (!isTTSSupported()) {
    onError?.('Aap ke browser mein audio (TTS) support nahi hai.');
    return false;
  }
  if (!text || !text.trim()) return false;

  stopSpeaking();
  const currentId = activeUtteranceId;

  const utterance = new window.SpeechSynthesisUtterance(text.trim());
  utterance.rate = rate;
  utterance.pitch = pitch;
  utterance.lang = lang;

  const voice = pickEnglishVoice();
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang || lang;
  }

  utterance.onstart = () => {
    if (currentId === activeUtteranceId) onStart?.();
  };
  utterance.onend = () => {
    if (currentId === activeUtteranceId) onEnd?.();
  };
  utterance.onerror = (err) => {
    if (currentId === activeUtteranceId) {
      if (err?.error !== 'canceled' && err?.error !== 'interrupted') {
        onError?.('Audio play karne mein masla hua. Dobara koshish karen.');
      }
      onEnd?.();
    }
  };

  try {
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onError?.('Audio play nahi ho saka.');
    onEnd?.();
    return false;
  }
}

export function isSpeechRecognitionSupported() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function startRecognition({ lang = 'en-US', onInterim, onResult, onError, onEnd } = {}) {
  if (!isSpeechRecognitionSupported()) {
    onError?.('Aap ke browser mein mic speech recognition support nahi hai. Chrome ya Edge use karen.');
    return { stop: () => {} };
  }

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new Recognition();
  recognition.lang = lang;
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;

  let finished = false;

  recognition.onresult = (event) => {
    let finalTranscript = '';
    let interimTranscript = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const piece = event.results[i][0]?.transcript || '';
      if (event.results[i].isFinal) {
        finalTranscript += piece;
      } else {
        interimTranscript += piece;
      }
    }
    if (interimTranscript) {
      onInterim?.(interimTranscript.trim());
    }
    if (finalTranscript) {
      finished = true;
      onResult?.(finalTranscript.trim());
    }
  };

  recognition.onerror = (event) => {
    const code = event?.error;
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      onError?.('Mic ki permission band hai. Browser settings mein microphone allow karen.');
    } else if (code === 'no-speech') {
      onError?.('Koi awaaz sunai nahi di. Mic ke qareeb thora saaf aur tez bolein.');
    } else if (code === 'network') {
      onError?.('Internet connection check karen — speech recognition ko network chahiye hota hai.');
    } else if (code === 'audio-capture') {
      onError?.('Microphone detect nahi hua. Check karen ke mic connected hai.');
    } else if (code !== 'aborted') {
      onError?.('Sunne mein masla hua. Dobara try karen.');
    }
  };

  recognition.onend = () => {
    onEnd?.(finished);
  };

  try {
    recognition.start();
  } catch {
    onError?.('Mic start nahi ho saka. Ek second baad dobara try karen.');
    onEnd?.(false);
  }

  return {
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // ignore if already stopped
      }
    },
  };
}

function normalizeText(str = '') {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i += 1) dp[i][0] = i;
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;
  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function evaluatePronunciation(expected, spoken) {
  const expNorm = normalizeText(expected);
  const spkNorm = normalizeText(spoken);

  if (!spkNorm) {
    return {
      score: 0,
      grade: 'retry',
      feedbackUr: 'Awaaz saaf record nahi hui. Slow audio sun kar dobara try karen.',
    };
  }

  if (expNorm === spkNorm) {
    return {
      score: 100,
      grade: 'excellent',
      feedbackUr: 'Shabash! Bilkul sahi pronunciation hai — native speaker jaisa lag raha hai!',
    };
  }

  const maxLen = Math.max(expNorm.length, spkNorm.length);
  const dist = levenshtein(expNorm, spkNorm);
  const charScore = Math.max(0, Math.round((1 - dist / maxLen) * 100));

  const expWords = expNorm.split(' ').filter(Boolean);
  const spkWords = spkNorm.split(' ').filter(Boolean);
  const matched = expWords.filter((w) => spkWords.includes(w)).length;
  const wordScore = expWords.length > 0 ? Math.round((matched / expWords.length) * 100) : 0;

  const score = Math.round(charScore * 0.55 + wordScore * 0.45);

  if (score >= 85) {
    return {
      score,
      grade: 'great',
      feedbackUr: 'Bohat khoob! Aap ne taqreeban bilkul sahi bola. Bas ek aur dafa stress par dhyan dein.',
    };
  }
  if (score >= 60) {
    return {
      score,
      grade: 'good',
      feedbackUr: 'Achhi koshish! Qareeb hain — Slow Playback sun kar syllable break ke saath repeat karen.',
    };
  }
  return {
    score,
    grade: 'retry',
    feedbackUr: 'Koi baat nahi, seekhte waqt aisa hota hai. Pehle slow audio sunein, phir aahista se repeat karen.',
  };
}
