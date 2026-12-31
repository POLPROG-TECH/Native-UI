import { useEffect, useRef, useState } from 'react';
import { useAdjustOnChange } from '../../hooks/useAdjustOnChange';
import { useIsHydrated } from '../../hooks/useIsHydrated';
import { useLatestRef } from '../../hooks/useLatestRef';
import { useTheme } from '../../theme';

interface ConfettiBurstOptions {
  visible: boolean;
  forceAnimation: boolean;
  duration: number;
  onComplete?: () => void;
}

const BURST_PHASE = { idle: 'idle', playing: 'playing', skipped: 'skipped' } as const;

type BurstPhase = (typeof BURST_PHASE)[keyof typeof BURST_PHASE];

interface Burst {
  key: number;
  phase: BurstPhase;
}

function useBurst({ visible, forceAnimation, duration }: ConfettiBurstOptions) {
  const isMotionReduced = useTheme().reduceAnimations && !forceAnimation;
  const phaseAtStart =
    isMotionReduced || duration === 0 ? BURST_PHASE.skipped : BURST_PHASE.playing;
  const [burst, setBurst] = useState<Burst>({
    key: 0,
    phase: visible ? phaseAtStart : BURST_PHASE.idle,
  });

  const start = () => {
    if (visible) {
      setBurst(({ key }) => ({ key: key + 1, phase: phaseAtStart }));
    }
  };

  useAdjustOnChange(visible, start);
  useAdjustOnChange(isMotionReduced, start);

  return [burst, setBurst] as const;
}

export function useConfettiBurst(options: ConfettiBurstOptions) {
  const [burst, setBurst] = useBurst(options);
  const isHydrated = useIsHydrated();
  const latest = useLatestRef(options);
  const reportedSkip = useRef<Burst>(null);

  useEffect(() => {
    /* React runs an effect again when a hidden `<Activity>` returns; the skip was already reported. */
    if (burst.phase === BURST_PHASE.skipped && reportedSkip.current !== burst) {
      reportedSkip.current = burst;
      latest.current.onComplete?.();
    }

    if (burst.phase !== BURST_PHASE.playing) {
      return;
    }

    const timer = setTimeout(() => {
      setBurst({ ...burst, phase: BURST_PHASE.idle });
      latest.current.onComplete?.();
    }, latest.current.duration);

    return () => clearTimeout(timer);
  }, [burst, setBurst, latest]);

  return { show: isHydrated && burst.phase === BURST_PHASE.playing, burstKey: burst.key };
}
