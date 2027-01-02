import {
  brandTheme,
  lumenThemeVariant,
  type BorderRadiusScale,
  type BrandThemeOptions,
  type NativeUIConfig,
} from '@polprog/native-ui';
import { appThemeCode, entryCode } from '../editors/configCode';
import { DEFAULT_SETTINGS, FULL_PERCENT, type EditorSettings } from './editorConfig';

/** Only what differs from the defaults, so the code to copy stays short. */
export function brandOptionsOf(settings: EditorSettings): BrandThemeOptions {
  const { color, tint, contrast, label } = settings;

  return {
    color,
    ...(tint === DEFAULT_SETTINGS.tint ? {} : { tint: tint / FULL_PERCENT }),
    ...(contrast === DEFAULT_SETTINGS.contrast ? {} : { contrast }),
    ...(label === DEFAULT_SETTINGS.label ? {} : { label }),
  };
}

function cornersOf({ corners }: EditorSettings): Partial<BorderRadiusScale> | undefined {
  if (corners === DEFAULT_SETTINGS.corners) {
    return undefined;
  }

  const { full: _round, ...scale } = lumenThemeVariant.borderRadius;

  return Object.fromEntries(
    Object.entries(scale).map(([step, radius]) => [
      step,
      Math.round((radius * corners) / FULL_PERCENT),
    ]),
  );
}

function ownConfigOf(settings: EditorSettings): NativeUIConfig {
  const borderRadius = cornersOf(settings);

  return {
    ...(settings.motion === DEFAULT_SETTINGS.motion ? {} : { motion: settings.motion }),
    ...(borderRadius ? { borderRadius } : {}),
  };
}

export function configOf(settings: EditorSettings): NativeUIConfig {
  return { ...brandTheme(brandOptionsOf(settings)), ...ownConfigOf(settings) };
}

function brandCode(settings: EditorSettings): string {
  const options = brandOptionsOf(settings);
  const isColorAlone = Object.keys(options).length === 1;

  return entryCode({
    opening: '...brandTheme(',
    value: isColorAlone ? options.color : options,
    closing: '),',
  });
}

function ownConfigCode(settings: EditorSettings): string[] {
  return Object.entries(ownConfigOf(settings)).map(([key, value]) =>
    entryCode({ opening: `${key}: `, value, closing: ',' }),
  );
}

/** The whole file of an app that uses the theme on screen. */
export function codeOf(settings: EditorSettings): string {
  return appThemeCode(
    ['brandTheme', 'NativeUIProvider', 'type NativeUIConfig'],
    [
      brandCode(settings),
      entryCode({ opening: 'colorMode: ', value: 'system', closing: ',' }),
      ...ownConfigCode(settings),
    ],
  );
}
