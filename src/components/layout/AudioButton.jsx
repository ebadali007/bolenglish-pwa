import React, { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { isTTSSupported, speak, stopSpeaking } from '../../utils/speech.js';

export function AudioButton({
  text,
  rate = 0.9,
  label = 'Listen',
  playingLabel = 'Stop',
  size = 'sm',
  variant = 'primary',
  className = '',
  iconOnly = false,
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      if (isPlaying) stopSpeaking();
    };
  }, [isPlaying]);

  const handleClick = (e) => {
    e.stopPropagation();
    if (!text) return;
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
      return;
    }
    if (!isTTSSupported()) return;
    speak(text, {
      rate,
      onStart: () => setIsPlaying(true),
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    });
  };

  const sizeClasses =
    size === 'xs'
      ? iconOnly
        ? 'h-8 w-8 rounded-lg'
        : 'px-2.5 py-1.5 text-xs rounded-lg gap-1'
      : size === 'md'
        ? iconOnly
          ? 'h-11 w-11 rounded-xl'
          : 'px-4 py-2.5 text-sm rounded-xl gap-2 min-h-11'
        : iconOnly
          ? 'h-9 w-9 rounded-xl'
          : 'px-3 py-2 text-xs sm:text-sm rounded-xl gap-1.5 min-h-9';

  const variantClasses = isPlaying
    ? 'bg-teal-600 text-white shadow-sm animate-audio-pulse'
    : variant === 'primary'
      ? 'bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200/80 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/80 dark:hover:bg-teal-900/60'
      : variant === 'solid'
        ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm'
        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!isTTSSupported()}
      title={isTTSSupported() ? (isPlaying ? 'Stop audio' : `Listen: ${text}`) : 'Audio TTS not supported in this browser'}
      aria-label={isPlaying ? 'Stop audio' : label}
      className={`inline-flex shrink-0 items-center justify-center font-semibold transition-all active:scale-95 disabled:opacity-50 cursor-pointer ${sizeClasses} ${variantClasses} ${className}`}
    >
      {isPlaying ? (
        <Square className={size === 'xs' ? 'h-3 w-3 fill-current' : 'h-3.5 w-3.5 fill-current'} />
      ) : (
        <Volume2 className={size === 'xs' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      )}
      {!iconOnly && <span>{isPlaying ? playingLabel : label}</span>}
    </button>
  );
}
