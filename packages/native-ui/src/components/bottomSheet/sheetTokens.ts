import { createContext, useContext } from 'react';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import type { BottomSheetTokens } from '../../tokens/components';

export const SheetTokensContext = createContext<BottomSheetTokens | null>(null);

export function useSheetTokens(): BottomSheetTokens {
  const theme = useTheme();

  return useContext(SheetTokensContext) ?? theme.components.bottomSheet;
}

export interface SheetDurations {
  enterMs: number;
  exitMs: number;
}

export function resolveSheetDurations(theme: Theme): SheetDurations {
  const tokens = theme.components.bottomSheet;

  if (theme.reduceAnimations) {
    return { enterMs: 0, exitMs: 0 };
  }

  return { enterMs: tokens.enterDurationMs, exitMs: tokens.exitDurationMs };
}
