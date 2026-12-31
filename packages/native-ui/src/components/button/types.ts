import type { HapticsInterface } from '../../utils/haptics';

/** Visual style of a Button; `danger` is for actions that remove something. */
export const BUTTON_VARIANT = {
  primary: 'primary',
  secondary: 'secondary',
  outline: 'outline',
  ghost: 'ghost',
  danger: 'danger',
} as const;

export type ButtonVariant = (typeof BUTTON_VARIANT)[keyof typeof BUTTON_VARIANT];

export const BUTTON_SIZE = { sm: 'sm', md: 'md', lg: 'lg' } as const;

export type ButtonSize = (typeof BUTTON_SIZE)[keyof typeof BUTTON_SIZE];

/** Haptic played on press, or `false` for none. */
export type ButtonHaptic = keyof HapticsInterface | false;
