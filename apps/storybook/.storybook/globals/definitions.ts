import type {
  BloomPreset,
  FontSize,
  LumenPreset,
  MotionPreset,
  ThemePreset,
  ThemeVariantName,
} from '@polprog/native-ui';
import { DEVICE_PROFILE_ID } from '../../shared/device/profileId.ts';
import { LOCALE_LABELS, STORY_LOCALE, type StoryLocale } from '../../shared/languages.ts';
import { SCHEME } from '../../shared/scheme.ts';

/** Pure data: the manager bundle cannot load react-native, and the Vitest config runs in Node. */

/** Also the keys in the URL. */
export const GLOBAL_KEY = {
  theme: 'theme',
  variant: 'variant',
  preset: 'preset',
  motion: 'motion',
  device: 'device',
  fontSize: 'fontSize',
  highContrast: 'highContrast',
  reduceMotion: 'reduceMotion',
  locale: 'locale',
} as const;

export type GlobalKey = (typeof GLOBAL_KEY)[keyof typeof GLOBAL_KEY];

const GLOBAL_GROUP = {
  theme: 'Theme',
  device: 'Device',
  accessibility: 'Accessibility',
  language: 'Language',
} as const;

export type GlobalGroup = (typeof GLOBAL_GROUP)[keyof typeof GLOBAL_GROUP];

export const GLOBAL_GROUPS: ReadonlyArray<GlobalGroup> = Object.values(GLOBAL_GROUP);

export interface GlobalOption<Value extends string> {
  value: Value;
  title: string;
}

export interface GlobalDefinition<Value extends string> {
  title: string;
  description: string;
  group: GlobalGroup;
  defaultValue: Value;
  options: ReadonlyArray<GlobalOption<Value>>;
}

export const THEME_MODE = { ...SCHEME, system: 'system', sideBySide: 'side-by-side' } as const;

export type ThemeMode = (typeof THEME_MODE)[keyof typeof THEME_MODE];

export const TOGGLE = { off: 'off', on: 'on' } as const;

export type Toggle = (typeof TOGGLE)[keyof typeof TOGGLE];

export const DEVICE_CHOICE = { none: 'none', ...DEVICE_PROFILE_ID } as const;

export type DeviceChoice = (typeof DEVICE_CHOICE)[keyof typeof DEVICE_CHOICE];

type PresetName = ThemePreset | BloomPreset | LumenPreset;

/* Only types may come from the library here, because its code loads react-native. */
export const VARIANT = {
  default: 'default',
  bloom: 'bloom',
  lumen: 'lumen',
} as const satisfies { [Name in ThemeVariantName]: Name };

export const VARIANT_NAME: Record<ThemeVariantName, string> = {
  default: 'Aurora',
  bloom: 'Bloom',
  lumen: 'Lumen',
};

const PRESET = {
  default: 'default',
  midnight: 'midnight',
  forest: 'forest',
  sunset: 'sunset',
  rose: 'rose',
  amoled: 'amoled',
  violet: 'violet',
  grape: 'grape',
  coral: 'coral',
  ocean: 'ocean',
  cobalt: 'cobalt',
  jade: 'jade',
  ember: 'ember',
  orchid: 'orchid',
  graphite: 'graphite',
} as const satisfies { [Name in PresetName]: Name };

export const MOTION_CHOICE = {
  variant: 'variant',
  calm: 'calm',
  balanced: 'balanced',
  lively: 'lively',
} as const satisfies { variant: 'variant' } & { [Name in MotionPreset]: Name };

export type MotionChoice = (typeof MOTION_CHOICE)[keyof typeof MOTION_CHOICE];

export const FONT_SIZE = {
  default: 'default',
  medium: 'medium',
  large: 'large',
} as const satisfies { [Size in FontSize]: Size };

interface GlobalValues {
  theme: ThemeMode;
  variant: ThemeVariantName;
  preset: PresetName;
  motion: MotionChoice;
  device: DeviceChoice;
  fontSize: FontSize;
  highContrast: Toggle;
  reduceMotion: Toggle;
  locale: StoryLocale;
}

export const GLOBALS = {
  theme: {
    title: 'Mode',
    description: 'Light, dark, the OS setting, or both side by side',
    group: GLOBAL_GROUP.theme,
    defaultValue: THEME_MODE.system,
    options: [
      { value: THEME_MODE.light, title: 'Light' },
      { value: THEME_MODE.dark, title: 'Dark' },
      { value: THEME_MODE.system, title: 'System' },
      { value: THEME_MODE.sideBySide, title: 'Side by side' },
    ],
  },
  variant: {
    title: 'Variant',
    description: 'Complete visual variant (Aurora / Bloom / Lumen)',
    group: GLOBAL_GROUP.theme,
    defaultValue: VARIANT.default,
    options: [
      { value: VARIANT.default, title: VARIANT_NAME.default },
      { value: VARIANT.bloom, title: VARIANT_NAME.bloom },
      { value: VARIANT.lumen, title: VARIANT_NAME.lumen },
    ],
  },
  preset: {
    title: 'Accent preset',
    description: 'A preset from another variant falls back to that variant default',
    group: GLOBAL_GROUP.theme,
    defaultValue: PRESET.default,
    options: [
      { value: PRESET.default, title: 'Aurora · Default' },
      { value: PRESET.midnight, title: 'Aurora · Midnight' },
      { value: PRESET.forest, title: 'Aurora · Forest' },
      { value: PRESET.sunset, title: 'Aurora · Sunset' },
      { value: PRESET.rose, title: 'Aurora · Rose' },
      { value: PRESET.amoled, title: 'Aurora · AMOLED' },
      { value: PRESET.violet, title: 'Bloom · Violet' },
      { value: PRESET.grape, title: 'Bloom · Grape' },
      { value: PRESET.coral, title: 'Bloom · Coral' },
      { value: PRESET.ocean, title: 'Aurora, Bloom · Ocean' },
      { value: PRESET.cobalt, title: 'Lumen · Cobalt' },
      { value: PRESET.jade, title: 'Lumen · Jade' },
      { value: PRESET.ember, title: 'Lumen · Ember' },
      { value: PRESET.orchid, title: 'Lumen · Orchid' },
      { value: PRESET.graphite, title: 'Lumen · Graphite' },
    ],
  },
  motion: {
    title: 'Character of motion',
    description: 'How much everything bounces; the variant has a character of its own',
    group: GLOBAL_GROUP.theme,
    defaultValue: MOTION_CHOICE.variant,
    options: [
      { value: MOTION_CHOICE.variant, title: 'As the variant' },
      { value: MOTION_CHOICE.calm, title: 'Calm' },
      { value: MOTION_CHOICE.balanced, title: 'Balanced' },
      { value: MOTION_CHOICE.lively, title: 'Lively' },
    ],
  },
  device: {
    title: 'Device frame',
    description: 'Render the story inside a phone or tablet at real proportions',
    group: GLOBAL_GROUP.device,
    defaultValue: DEVICE_CHOICE.none,
    options: [
      { value: DEVICE_CHOICE.none, title: 'No frame' },
      { value: DEVICE_CHOICE.iphone, title: 'iPhone' },
      { value: DEVICE_CHOICE.pixel, title: 'Pixel' },
      { value: DEVICE_CHOICE.ipad, title: 'iPad' },
    ],
  },
  fontSize: {
    title: 'Font size',
    description: 'Typography tier',
    group: GLOBAL_GROUP.accessibility,
    defaultValue: FONT_SIZE.default,
    options: [
      { value: FONT_SIZE.default, title: 'Default (100%)' },
      { value: FONT_SIZE.medium, title: 'Medium (~115%)' },
      { value: FONT_SIZE.large, title: 'Large (~130%)' },
    ],
  },
  highContrast: {
    title: 'Contrast',
    description: 'High-contrast accessibility mode',
    group: GLOBAL_GROUP.accessibility,
    defaultValue: TOGGLE.off,
    options: [
      { value: TOGGLE.off, title: 'Normal' },
      { value: TOGGLE.on, title: 'High contrast' },
    ],
  },
  reduceMotion: {
    title: 'Motion',
    description: 'Disable animations (iOS / Android accessibility setting)',
    group: GLOBAL_GROUP.accessibility,
    defaultValue: TOGGLE.off,
    options: [
      { value: TOGGLE.off, title: 'Motion on' },
      { value: TOGGLE.on, title: 'Reduce motion' },
    ],
  },
  locale: {
    title: 'Locale',
    description: 'UI language; also sets lang and dir on the canvas',
    group: GLOBAL_GROUP.language,
    defaultValue: STORY_LOCALE.en,
    options: Object.values(STORY_LOCALE).map((code) => ({
      value: code,
      title: `${code.toUpperCase()} · ${LOCALE_LABELS[code]}`,
    })),
  },
} as const satisfies { [Key in GlobalKey]: GlobalDefinition<GlobalValues[Key]> };
