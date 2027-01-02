import { useEffect, useRef, type RefObject } from 'react';
import type { PlaybackRate } from './playbackRate';

/** A clip starts when at least this much of it can be seen. */
const SEEN_SHARE = 0.35;

export interface Playback {
  isPlaying: boolean;
  rate: PlaybackRate;
}

/** The browser may refuse to play, for example in a battery saving mode. The first frame stays then. */
function play(video: HTMLVideoElement): void {
  video.play().catch(() => undefined);
}

/** Only clips on the screen play, so a long page costs no more than a short one. */
export function useClipPlayback({ isPlaying, rate }: Playback): RefObject<HTMLVideoElement | null> {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.playbackRate = rate;
    }
  }, [rate]);

  useEffect(() => {
    const video = ref.current;

    if (!video || !isPlaying) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => (entries[entries.length - 1]?.isIntersecting ? play(video) : video.pause()),
      { threshold: SEEN_SHARE },
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [isPlaying]);

  return ref;
}
