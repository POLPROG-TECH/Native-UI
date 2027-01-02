/** Names of the built-in variants, the values of `NativeUIConfig.theme`. */
export const THEME_VARIANT = { default: 'default', bloom: 'bloom', lumen: 'lumen' } as const;

export type ThemeVariantName = (typeof THEME_VARIANT)[keyof typeof THEME_VARIANT];
