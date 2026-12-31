export const ICON_BUTTON_VARIANT = {
  default: 'default',
  primary: 'primary',
  ghost: 'ghost',
  danger: 'danger',
} as const;

export type IconButtonVariant = (typeof ICON_BUTTON_VARIANT)[keyof typeof ICON_BUTTON_VARIANT];

export const ICON_BUTTON_SIZE = { sm: 'sm', md: 'md', lg: 'lg' } as const;

export type IconButtonSize = (typeof ICON_BUTTON_SIZE)[keyof typeof ICON_BUTTON_SIZE];
