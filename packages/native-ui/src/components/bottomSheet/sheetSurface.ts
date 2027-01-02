import { createContext, useContext } from 'react';
import type { ViewStyle } from 'react-native';
import type { AnimatedStyle, SharedValue } from 'react-native-reanimated';
import type { DragPlan } from '../../gestures/types';
import { dragSurfaceStyle } from '../../utils/dragSurface';
import type { SheetMessage } from './sheetMessages';

export interface SheetResize {
  /** Accessible name of the handle. */
  label: string;
  /** Goes to the next snap point. */
  onPress: () => void;
}

export interface SheetSnapSurface {
  /** Keeps the footer at the bottom of the screen while the sheet is not fully open. */
  footerStyle: AnimatedStyle<ViewStyle>;
  /** Points of the sheet below the screen at the current snap point. */
  hiddenHeight: number;
  /** `undefined` for a sheet with nowhere else to go. */
  resize: SheetResize | undefined;
}

export interface SheetSurface {
  /** Disabled for a sheet that cannot be dragged. Without a plan its content would mount again. */
  plan: DragPlan<SheetMessage>;
  /** 1 while a finger holds the sheet. */
  grip: SharedValue<number>;
  /** A worklet: whether the sheet is as far up as it goes. */
  isAtTop: () => boolean;
  backgroundColor: string;
  /** `undefined` for a sheet that is as high as its content. */
  snap: SheetSnapSurface | undefined;
}

export const SheetSurfaceContext = createContext<SheetSurface | null>(null);

interface SheetDragArea {
  plan: SheetSurface['plan'] | undefined;
  dragStyle: ViewStyle | undefined;
}

/** For the parts of a sheet by which a finger can move it. */
export function useSheetDragArea(): SheetDragArea {
  const plan = useContext(SheetSurfaceContext)?.plan;

  return { plan, dragStyle: plan?.isEnabled ? dragSurfaceStyle() : undefined };
}

export function useSheetSnapSurface(): SheetSnapSurface | undefined {
  return useContext(SheetSurfaceContext)?.snap;
}

export function useSheetColor(): string | undefined {
  return useContext(SheetSurfaceContext)?.backgroundColor;
}
