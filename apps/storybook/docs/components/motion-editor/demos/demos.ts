import type { ComponentType } from 'react';
import type { MotionKind } from '@polprog/native-ui';
import { GrowDemo } from './GrowDemo';
import { PopDemo } from './PopDemo';
import { SlideDemo } from './SlideDemo';
import { SurfaceDemo } from './SurfaceDemo';
import { TouchDemo } from './TouchDemo';
import type { DemoProps } from './types';

interface Demo {
  Component: ComponentType<DemoProps>;
  /** False for what covers the page and waits for its own button. */
  isPlayable: boolean;
}

export const DEMOS: Record<MotionKind, Demo> = {
  touch: { Component: TouchDemo, isPlayable: true },
  slide: { Component: SlideDemo, isPlayable: true },
  surface: { Component: SurfaceDemo, isPlayable: false },
  pop: { Component: PopDemo, isPlayable: true },
  grow: { Component: GrowDemo, isPlayable: true },
};
