import React from 'react';
import {
  render,
  renderHook,
  type RenderOptions,
  type RenderResult,
} from '@testing-library/react-native';
import { NativeUIProvider, useTheme } from '../../src/theme';
import type { NativeUIConfig, Theme } from '../../src/theme/types';

const DEFAULT_TEST_CONFIG: NativeUIConfig = { colorMode: 'light' };

export interface RenderWithThemeOptions extends RenderOptions {
  config?: NativeUIConfig;
}

export function renderWithTheme(
  ui: React.ReactElement,
  { config = DEFAULT_TEST_CONFIG, ...options }: RenderWithThemeOptions = {},
): Promise<RenderResult> {
  return render(<NativeUIProvider config={config}>{ui}</NativeUIProvider>, options);
}

/** Call it before `renderWithTheme`: it renders a hook, which rebinds `screen`. */
export async function captureTheme(config: NativeUIConfig = DEFAULT_TEST_CONFIG): Promise<Theme> {
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <NativeUIProvider config={config}>{children}</NativeUIProvider>
  );
  const { result } = await renderHook(() => useTheme(), { wrapper });

  return result.current;
}

export { createHapticsMock } from '../shared/haptics';
export * from '@testing-library/react-native';
