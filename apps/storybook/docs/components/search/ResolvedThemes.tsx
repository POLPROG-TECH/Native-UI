import type { ReactNode } from 'react';
import { NativeUIProvider, useTheme, type NativeUIConfig, type Theme } from '@polprog/native-ui';
import { THEME_CONFIG } from './searchConfig';

export interface ThemePair {
  light: Theme;
  dark: Theme;
}

interface ResolvedThemesProps {
  /** Settings of both modes. The defaults of the library when left out. */
  config?: NativeUIConfig;
  children: (themes: ThemePair) => ReactNode;
}

function ThemeReader({ children }: { children: (theme: Theme) => ReactNode }) {
  return children(useTheme());
}

/**
 * Renders the providers instead of calling the resolvers, so the values are the
 * ones that components receive.
 */
export function ResolvedThemes({ config, children }: ResolvedThemesProps) {
  return (
    <NativeUIProvider config={{ ...config, ...THEME_CONFIG.light }}>
      <ThemeReader>
        {(light) => (
          <NativeUIProvider config={{ ...config, ...THEME_CONFIG.dark }}>
            <ThemeReader>{(dark) => children({ light, dark })}</ThemeReader>
          </NativeUIProvider>
        )}
      </ThemeReader>
    </NativeUIProvider>
  );
}
