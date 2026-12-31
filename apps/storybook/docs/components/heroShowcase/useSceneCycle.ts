import { useCallback, useEffect, useState, type RefObject } from 'react';
import { sameScene, type ShowcaseScene } from './showcaseConfig';

export interface SceneCycleOptions {
  scenes: readonly [ShowcaseScene, ...ShowcaseScene[]];
  durationMs: number;
  autoplay: boolean;
  holdRef: RefObject<HTMLElement | null>;
}

export interface SceneCycle {
  scene: ShowcaseScene;
  previous: ShowcaseScene | null;
  revision: number;
  /** Playlist position, or -1 once the visitor customised the theme in-app. */
  index: number;
  playing: boolean;
  select: (index: number) => void;
  customize: (patch: Partial<ShowcaseScene>) => void;
  togglePlaying: () => void;
  settle: () => void;
}

interface CycleState {
  scene: ShowcaseScene;
  previous: ShowcaseScene | null;
  revision: number;
  index: number;
}

function useHeld(ref: RefObject<HTMLElement | null>): boolean {
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return undefined;
    }

    const hold = () => setHeld(true);
    const release = () => setHeld(false);
    const releaseFocus = (event: FocusEvent) => {
      if (!element.contains(event.relatedTarget instanceof Node ? event.relatedTarget : null)) {
        release();
      }
    };

    element.addEventListener('pointerenter', hold);
    element.addEventListener('pointerleave', release);
    element.addEventListener('focusin', hold);
    element.addEventListener('focusout', releaseFocus);

    return () => {
      element.removeEventListener('pointerenter', hold);
      element.removeEventListener('pointerleave', release);
      element.removeEventListener('focusin', hold);
      element.removeEventListener('focusout', releaseFocus);
    };
  }, [ref]);

  return held;
}

function useOnScreen(ref: RefObject<HTMLElement | null>): boolean {
  const [intersecting, setIntersecting] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry) {
        setIntersecting(entry.isIntersecting);
      }
    });
    const onVisibility = () => setPageVisible(!document.hidden);

    observer.observe(element);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [ref]);

  return intersecting && pageVisible;
}

function advance(state: CycleState, scene: ShowcaseScene, index: number): CycleState {
  if (sameScene(state.scene, scene)) {
    return { ...state, index };
  }

  return { scene, previous: state.scene, revision: state.revision + 1, index };
}

export function useSceneCycle({
  scenes,
  durationMs,
  autoplay,
  holdRef,
}: SceneCycleOptions): SceneCycle {
  const [state, setState] = useState<CycleState>(() => ({
    scene: scenes[0],
    previous: null,
    revision: 0,
    index: 0,
  }));
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const held = useHeld(holdRef);
  const onScreen = useOnScreen(holdRef);
  const playing = userPlaying ?? autoplay;

  const select = useCallback(
    (index: number) =>
      setState((current) => {
        const scene = scenes[index];

        return scene ? advance(current, scene, index) : current;
      }),
    [scenes],
  );

  const customize = useCallback((patch: Partial<ShowcaseScene>) => {
    setUserPlaying(false);
    setState((current) => advance(current, { ...current.scene, ...patch }, -1));
  }, []);

  useEffect(() => {
    if (!playing || held || !onScreen) {
      return undefined;
    }

    const next = (state.index + 1) % scenes.length;
    const timer = window.setTimeout(() => select(next), durationMs);

    return () => window.clearTimeout(timer);
  }, [playing, held, onScreen, state.index, scenes.length, durationMs, select]);

  const togglePlaying = useCallback(() => setUserPlaying(!playing), [playing]);
  const settle = useCallback(() => setState((current) => ({ ...current, previous: null })), []);

  return { ...state, playing, select, customize, togglePlaying, settle };
}
