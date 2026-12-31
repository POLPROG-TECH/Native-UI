import type { ReactNode } from 'react';
import { NativeUIProvider, useTheme, type Theme } from '@polprog/native-ui';
import { THEME_CONFIG } from './searchConfig';

export interface ThemePair {
  light: Theme;
  dark: Theme;
}

function ThemeReader({ children }: { children: (theme: Theme) => ReactNode }) {
  return children(useTheme());
}

/**
 * Renders the providers instead of calling the resolvers, so the values are the
 * ones that components receive.
 */
export function ResolvedThemes({ children }: { children: (themes: ThemePair) => ReactNode }) {
  return (
    <NativeUIProvider config={THEME_CONFIG.light}>
      <ThemeReader>
        {(light) => (
          <NativeUIProvider config={THEME_CONFIG.dark}>
            <ThemeReader>{(dark) => children({ light, dark })}</ThemeReader>
          </NativeUIProvider>
        )}
      </ThemeReader>
    </NativeUIProvider>
  );
}
