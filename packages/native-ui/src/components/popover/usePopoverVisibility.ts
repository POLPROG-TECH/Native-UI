import { useCallback, useState } from 'react';
import { useAdjustOnChange } from '../../hooks/useAdjustOnChange';
import type { PopoverVisibilityProps } from './types';

export function usePopoverVisibility({ visible, onVisibleChange }: PopoverVisibilityProps) {
  const [ownVisible, setOwnVisible] = useState(false);
  const change = useCallback(
    (nextVisible: boolean) => {
      setOwnVisible(nextVisible);
      onVisibleChange?.(nextVisible);
    },
    [onVisibleChange],
  );
  const open = useCallback(() => change(true), [change]);
  const close = useCallback(() => change(false), [change]);

  return { isOpen: visible ?? ownVisible, open, close };
}

/** A list may have a menu in each row. A dialog that was never opened should cost nothing. */
export function useHasOpened(isOpen: boolean): boolean {
  const [hasOpened, setHasOpened] = useState(isOpen);

  useAdjustOnChange(isOpen, () => setHasOpened(true));

  return hasOpened;
}
