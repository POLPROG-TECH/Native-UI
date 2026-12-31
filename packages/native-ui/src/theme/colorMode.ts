import type { ColorSchemeName } from 'react-native';

/** Values of `NativeUIConfig.colorMode`. */
export const COLOR_MODE = { light: 'light', dark: 'dark', system: 'system' } as const;

export type ColorMode = (typeof COLOR_MODE)[keyof typeof COLOR_MODE];

export type ResolvedColorMode = Exclude<ColorMode, typeof COLOR_MODE.system>;

export function isDarkMode(
  mode: ColorMode,
  systemScheme: ColorSchemeName | null | undefined,
): boolean {
  if (mode === COLOR_MODE.system) {
    return systemScheme === COLOR_MODE.dark;
  }

  return mode === COLOR_MODE.dark;
}
