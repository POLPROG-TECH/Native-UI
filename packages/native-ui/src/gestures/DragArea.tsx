import type { ReactNode } from 'react';
import { getGestureEngine } from './engine';
import type { DragAreaProps, DragScrollAreaProps } from './types';

export function DragArea<Message>(props: DragAreaProps<Message>) {
  const { DragArea: Area } = getGestureEngine();

  return <Area {...props} />;
}

export function DragScrollArea<Message>(props: DragScrollAreaProps<Message>) {
  const { DragScrollArea: Area } = getGestureEngine();

  return <Area {...props} />;
}

export function GestureRoot({ children }: { children: ReactNode }) {
  const { Root } = getGestureEngine();

  return <Root>{children}</Root>;
}
