import { useEffect, useState, type RefObject } from 'react';
import { Keyboard } from 'react-native';
import { measureOnScreen, type MeasurableView } from '../utils/measureView';

function measureBottomEdge(ref: RefObject<MeasurableView | null>, onMeasured: (y: number) => void) {
  requestAnimationFrame(() => {
    if (ref.current) {
      measureOnScreen(ref.current, ({ y, height }) => onMeasured(y + height));
    }
  });
}

interface KeyboardSession {
  visible: boolean;
  baseBottom: number | null;
}

function withBaseBottom(
  ref: RefObject<MeasurableView | null>,
  session: KeyboardSession,
  onReady: (baseBottom: number) => void,
): void {
  if (session.baseBottom !== null) {
    onReady(session.baseBottom);

    return;
  }

  measureBottomEdge(ref, (baseBottom) => {
    /* The measurement arrives later; by then the keyboard may be gone. */
    if (!session.visible) {
      return;
    }

    session.baseBottom = baseBottom;
    onReady(baseBottom);
  });
}

function subscribeToKeyboardLift(
  ref: RefObject<MeasurableView | null>,
  onLift: (lift: number) => void,
): () => void {
  const session: KeyboardSession = { visible: false, baseBottom: null };

  const reset = () => {
    session.visible = false;
    session.baseBottom = null;
    onLift(0);
  };

  const show = Keyboard.addListener('keyboardDidShow', (event) => {
    session.visible = true;
    withBaseBottom(ref, session, (baseBottom) => {
      onLift(Math.max(0, baseBottom - event.endCoordinates.screenY));
    });
  });
  const hide = Keyboard.addListener('keyboardDidHide', reset);

  return () => {
    show.remove();
    hide.remove();
    reset();
  };
}

/**
 * Returns how far (points) a bottom-anchored view must move up so the
 * software keyboard does not cover it, or `0` while the keyboard is hidden.
 *
 * Needed on Android with edge-to-edge (targetSdk 35+): the window no longer
 * resizes for the keyboard, so a footer in normal flow ends up underneath it.
 * The view's bottom edge is measured once per keyboard session (in screen
 * coordinates, the space of `endCoordinates.screenY`) and cached while the
 * keyboard switches layouts; re-measuring with the lift applied would report
 * the shifted position. The cache resets on hide because layout may change
 * meanwhile (rotation, font scale).
 */
export function useKeyboardLift(ref: RefObject<MeasurableView | null>, enabled: boolean): number {
  const [lift, setLift] = useState(0);

  useEffect(() => {
    return enabled ? subscribeToKeyboardLift(ref, setLift) : undefined;
  }, [enabled, ref]);

  return enabled ? lift : 0;
}
