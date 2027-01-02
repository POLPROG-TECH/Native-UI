import type { ReactNode } from 'react';
import { View } from 'react-native';
import type { Decorator } from '@storybook/react';
import type { Globals } from 'storybook/internal/types';
import { NativeUIProvider, useTheme, type NativeUIConfig } from '@polprog/native-ui';
import { RTL_LOCALES, type StoryLocale } from '../../shared/languages';
import { SCHEME } from '../../shared/scheme';
import { VIEW_MODE } from '../../shared/viewMode';
import { DEVICE_CHOICE, GLOBAL_KEY, THEME_MODE } from '../globals/definitions';
import { providerConfigOf } from '../globals/providerConfig';
import { readGlobal } from '../globals/read';
import { DeviceStage } from './device/DeviceStage';
import { SCHEME_ATTRIBUTE, schemeForMode } from '../schemeSync';

const DEFAULT_CANVAS_PADDING = 20;

const DIRECTION = { ltr: 'ltr', rtl: 'rtl' } as const;

type Direction = (typeof DIRECTION)[keyof typeof DIRECTION];

function directionOf(locale: StoryLocale): Direction {
  return RTL_LOCALES.has(locale) ? DIRECTION.rtl : DIRECTION.ltr;
}

type CanvasMode = NonNullable<NativeUIConfig['colorMode']>;

function ThemeCanvas({
  children,
  label,
  padding = DEFAULT_CANVAS_PADDING,
  dir,
}: {
  children: ReactNode;
  dir: Direction;
  label?: string;
  padding?: number;
}) {
  const { colors } = useTheme();

  return (
    <div
      className="nui-theme-canvas"
      style={{ backgroundColor: colors.background, color: colors.textPrimary }}
    >
      {label ? (
        <div className="nui-theme-canvas-label" style={{ color: colors.textSecondary }}>
          {label}
        </div>
      ) : null}
      <div style={{ padding }}>
        {/* React Native Web takes the side of `start` and `end` from a view and not from the page. */}
        <View style={{ display: 'contents' }} {...{ dir }}>
          {children}
        </View>
      </div>
    </div>
  );
}

function canvasModes(globals: Globals): ReadonlyArray<CanvasMode> {
  const mode = readGlobal(globals, GLOBAL_KEY.theme);

  if (mode === THEME_MODE.sideBySide) {
    return [SCHEME.light, SCHEME.dark];
  }

  return [mode];
}

/*
 * Modal, BottomSheet and Toast render outside the story root, so <html> has to
 * carry the locale and the scheme as well. Docs pages own <html> themselves.
 */
function applyStoryDocument(globals: Globals, viewMode: string): void {
  if (typeof document === 'undefined' || viewMode !== VIEW_MODE.story) {
    return;
  }

  const locale = readGlobal(globals, GLOBAL_KEY.locale);
  const mode = readGlobal(globals, GLOBAL_KEY.theme);

  document.documentElement.lang = locale;
  document.documentElement.dir = directionOf(locale);

  if (mode !== THEME_MODE.sideBySide) {
    document.documentElement.setAttribute(SCHEME_ATTRIBUTE, schemeForMode(mode));
  }
}

export const withNativeUI: Decorator = (Story, context) => {
  const { globals, parameters, viewMode } = context;
  const locale = readGlobal(globals, GLOBAL_KEY.locale);
  const dir = directionOf(locale);
  const modes = canvasModes(globals);
  const padding =
    typeof parameters.canvasPadding === 'number' ? parameters.canvasPadding : undefined;
  const label = (mode: CanvasMode) => (modes.length > 1 ? mode : undefined);
  const device =
    viewMode === VIEW_MODE.story ? readGlobal(globals, GLOBAL_KEY.device) : DEVICE_CHOICE.none;

  applyStoryDocument(globals, viewMode);

  return (
    <div className="nui-theme-panes" lang={locale} dir={dir}>
      {modes.map((mode) => (
        <NativeUIProvider key={mode} config={{ ...providerConfigOf(globals), colorMode: mode }}>
          <DeviceStage device={device}>
            <ThemeCanvas label={label(mode)} padding={padding} dir={dir}>
              <Story />
            </ThemeCanvas>
          </DeviceStage>
        </NativeUIProvider>
      ))}
    </div>
  );
};
