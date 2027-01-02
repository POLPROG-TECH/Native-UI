import { useState } from 'react';
import { useReducedMotion } from '../heroShowcase/useReducedMotion';
import { PLAYBACK_RATE, type PlaybackRate } from './playbackRate';
import type { Playback } from './useClipPlayback';

export interface PlaybackControls {
  playback: Playback;
  togglePlaying: () => void;
  setRate: (rate: PlaybackRate) => void;
}

/** Plays by itself, except for people who asked their system for less motion. */
export function usePlaybackControls(): PlaybackControls {
  const reducesMotion = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [rate, setRate] = useState<PlaybackRate>(PLAYBACK_RATE.full);
  const isPlaying = choice ?? !reducesMotion;

  return {
    playback: { isPlaying, rate },
    togglePlaying: () => setChoice(!isPlaying),
    setRate,
  };
}
