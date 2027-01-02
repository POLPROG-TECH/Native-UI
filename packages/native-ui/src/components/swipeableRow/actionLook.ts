import type { Theme } from '../../theme/types';
import { SWIPE_ACTION_TONE, type SwipeActionTone } from './types';

interface ActionLook {
  fill: string;
  ink: string;
}

export function actionLook({ colors }: Theme, tone: SwipeActionTone): ActionLook {
  switch (tone) {
    case SWIPE_ACTION_TONE.primary:
      return { fill: colors.primary, ink: colors.onPrimary };
    case SWIPE_ACTION_TONE.success:
      return { fill: colors.success, ink: colors.onSuccess };
    case SWIPE_ACTION_TONE.warning:
      return { fill: colors.warning, ink: colors.onWarning };
    case SWIPE_ACTION_TONE.danger:
      return { fill: colors.error, ink: colors.onError };
    case SWIPE_ACTION_TONE.neutral:
      return { fill: colors.inverseSurface, ink: colors.onInverseSurface };
  }
}
