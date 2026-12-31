import { createContext, useContext, useRef, type ReactNode, type RefObject } from 'react';
import { SHOWCASE_MOTION, SHOWCASE_SCENES } from './showcaseConfig';
import { useComponentInspector, type ComponentInspector } from './useComponentInspector';
import { useReducedMotion } from './useReducedMotion';
import { useSceneCycle, type SceneCycle } from './useSceneCycle';
import { useShowcaseApp, type ShowcaseApp } from './useShowcaseApp';

export interface ShowcaseContextValue {
  app: ShowcaseApp;
  cycle: SceneCycle;
  inspector: ComponentInspector;
  reducedMotion: boolean;
  stageRef: RefObject<HTMLDivElement | null>;
  deviceRef: RefObject<HTMLDivElement | null>;
  liveLayerRef: RefObject<HTMLDivElement | null>;
}

const ShowcaseContext = createContext<ShowcaseContextValue | null>(null);

export function ShowcaseProvider({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const deviceRef = useRef<HTMLDivElement>(null);
  const liveLayerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const app = useShowcaseApp();
  const inspector = useComponentInspector(deviceRef);
  const cycle = useSceneCycle({
    scenes: SHOWCASE_SCENES,
    durationMs: SHOWCASE_MOTION.sceneDurationMs,
    autoplay: !reducedMotion,
    holdRef: stageRef,
  });

  /* app, cycle and inspector are fresh objects each render, so memoising the value buys nothing. */
  const value: ShowcaseContextValue = {
    app,
    cycle,
    inspector,
    reducedMotion,
    stageRef,
    deviceRef,
    liveLayerRef,
  };

  return <ShowcaseContext.Provider value={value}>{children}</ShowcaseContext.Provider>;
}

export function useShowcase(): ShowcaseContextValue {
  const value = useContext(ShowcaseContext);

  if (!value) {
    throw new Error('HeroShowcase and ScreenAnatomy must be rendered inside <ShowcaseProvider>.');
  }

  return value;
}
