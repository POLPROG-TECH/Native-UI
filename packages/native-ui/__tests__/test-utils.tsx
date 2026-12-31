import React from 'react';
import { useAnimatedStyle } from 'react-native-reanimated';
import {
  act,
  fireEvent,
  render,
  renderHook,
  type RenderOptions,
  type RenderResult,
} from '@testing-library/react';
import { SystemIcon, type SystemIconProps } from '../src/primitives/SystemIcon';
import { NativeUIProvider, useTheme } from '../src/theme';
import type { NativeUIConfig, Theme } from '../src/theme/types';
import type { TypographyStyle } from '../src/tokens/typography';

const DEFAULT_TEST_CONFIG: NativeUIConfig = { colorMode: 'light' };

export interface RenderWithThemeOptions extends RenderOptions {
  config?: NativeUIConfig;
}

export function renderWithTheme(
  ui: React.ReactElement,
  { config = DEFAULT_TEST_CONFIG, ...options }: RenderWithThemeOptions = {},
): RenderResult {
  return render(<NativeUIProvider config={config}>{ui}</NativeUIProvider>, options);
}

export function captureTheme(config: NativeUIConfig = DEFAULT_TEST_CONFIG): Theme {
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <NativeUIProvider config={config}>{children}</NativeUIProvider>
  );

  return renderHook(() => useTheme(), { wrapper }).result.current;
}

export function glyphMarkup(props: SystemIconProps): string {
  const { container, unmount } = renderWithTheme(<SystemIcon {...props} />);
  const markup = container.innerHTML;
  unmount();

  return markup;
}

export function clickTwice(target: HTMLElement, pauseMs: number): void {
  fireEvent.click(target);
  act(() => {
    jest.advanceTimersByTime(pauseMs);
  });
  fireEvent.click(target);
}

export function animatedStyleMock(): jest.Mock<object, [() => object]> {
  const candidate: unknown = useAnimatedStyle;

  if (!jest.isMockFunction(candidate)) {
    throw new Error('react-native-reanimated is expected to be mocked');
  }

  return candidate;
}

/**
 * The mock returns an empty style until this makes it evaluate the updater.
 * Restore the default in `afterEach`.
 */
export function evaluateAnimatedStyles(): void {
  animatedStyleMock().mockImplementation((updater) => updater());
}

export function css(style: Record<string, string>): Record<string, string> {
  return style;
}

/** jest-dom drops a length without a unit, and the assertion would then pass for every value. */
export function px(points: number): string {
  return `${points}px`;
}

/**
 * Without the font family: jsdom drops names with an underscore, so comparing
 * it would pass for every family.
 */
export function typeface(token: TypographyStyle): Record<string, string> {
  return css({
    fontSize: px(token.fontSize),
    fontWeight: token.fontWeight,
    lineHeight: String(token.lineHeight),
  });
}

export const TRANSPARENT = 'rgba(0, 0, 0, 0)';

export { createHapticsMock } from './shared/haptics';
export { defined } from './shared/defined';
export * from '@testing-library/react';
