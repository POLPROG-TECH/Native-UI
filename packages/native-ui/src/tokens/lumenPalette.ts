import { defaultColorPalette } from './palettes/aurora';
import {
  LUMEN_PRESET,
  type ColorPalette,
  type LumenPreset,
  type ThemePresetConfig,
} from './palettes/types';

/*
 * Every color was picked in OKLCH, where the same lightness looks equally light in
 * every hue. The grays share one cool hue, so surfaces and lines belong together.
 */
const LIGHT = {
  background: '#F7F8FB',
  surfaceSecondary: '#EFF1F5',
  tier: '#E3E6EC',
  border: '#DCE0E7',
  borderLight: '#EAECF1',
} as const;

const DARK = {
  background: '#0A0D12',
  surface: '#12161C',
  surfaceSecondary: '#1C2028',
  elevated: '#20252D',
  border: '#2D333C',
  borderLight: '#20252C',
} as const;

interface AccentRamp {
  accent: string;
  /** Tint behind text in the accent color. */
  accentLight: string;
  accentDark: string;
}

function lumenPreset(
  id: LumenPreset,
  ramps: { light: AccentRamp; dark: AccentRamp },
): ThemePresetConfig {
  return {
    id,
    accent: ramps.light.accent,
    dark: {
      bg: DARK.background,
      secondary: DARK.surface,
      tertiary: DARK.surfaceSecondary,
      elevated: DARK.elevated,
      ...ramps.dark,
    },
    light: {
      bg: LIGHT.background,
      secondary: LIGHT.surfaceSecondary,
      tertiary: LIGHT.tier,
      ...ramps.light,
    },
  };
}

export const LUMEN_PRESETS: ReadonlyArray<ThemePresetConfig> = [
  lumenPreset(LUMEN_PRESET.cobalt, {
    light: { accent: '#325DE7', accentLight: '#E5EDFE', accentDark: '#1F41C2' },
    dark: { accent: '#6E97FF', accentLight: '#1E2D52', accentDark: '#99B7FF' },
  }),
  lumenPreset(LUMEN_PRESET.jade, {
    light: { accent: '#04755D', accentLight: '#E1F1EB', accentDark: '#005845' },
    dark: { accent: '#47DAB4', accentLight: '#01382C', accentDark: '#97F0D4' },
  }),
  lumenPreset(LUMEN_PRESET.ember, {
    light: { accent: '#CE3D02', accentLight: '#FFE7E0', accentDark: '#A42E00' },
    dark: { accent: '#FE825E', accentLight: '#4C2014', accentDark: '#FFB29B' },
  }),
  lumenPreset(LUMEN_PRESET.orchid, {
    light: { accent: '#AC34A6', accentLight: '#FAE6F7', accentDark: '#8C1787' },
    dark: { accent: '#E490DD', accentLight: '#41223E', accentDark: '#F5B8EE' },
  }),
  lumenPreset(LUMEN_PRESET.graphite, {
    light: { accent: '#212731', accentLight: '#EBEDEF', accentDark: '#0C121B' },
    dark: { accent: '#E8EBF1', accentLight: '#2E2F31', accentDark: '#FFFFFF' },
  }),
];

export const lumenColorPalette: ColorPalette = {
  ...defaultColorPalette,
  id: 'lumen',
  presets: LUMEN_PRESETS,
  defaultPreset: LUMEN_PRESET.cobalt,
  fontColors: {
    ...defaultColorPalette.fontColors,
    default: {
      dark: { textPrimary: '#F4F6F8', textSecondary: '#ADB3BE', textTertiary: '#808692' },
      light: { textPrimary: '#121721', textSecondary: '#515866', textTertiary: '#79818E' },
    },
  },
  semantic: {
    dark: {
      success: '#4BDC9B',
      successLight: '#0B3A27',
      warning: '#F8BC49',
      warningLight: '#4C320A',
      error: '#FA686A',
      errorLight: '#561D20',
    },
    light: {
      success: '#04804F',
      successLight: '#DEF8E7',
      warning: '#F2A119',
      warningLight: '#FFF0D3',
      error: '#CE2036',
      errorLight: '#FEE8E8',
    },
  },
  neutrals: {
    dark: {
      border: DARK.border,
      borderLight: DARK.borderLight,
      divider: DARK.borderLight,
      shadow: 'rgba(0, 0, 0, 0.5)',
      overlay: 'rgba(3, 5, 9, 0.72)',
      info: '#68B5F5',
    },
    light: {
      border: LIGHT.border,
      borderLight: LIGHT.borderLight,
      divider: LIGHT.borderLight,
      shadow: 'rgba(18, 23, 33, 0.08)',
      overlay: 'rgba(18, 23, 33, 0.42)',
      info: '#037AC0',
    },
  },
  chart: {
    dark: [
      '#7AA1FE',
      '#47DAB4',
      '#FBA952',
      '#E68CDE',
      '#55CAF4',
      '#F96F70',
      '#A1D862',
      '#AC8FF8',
      '#F0CE65',
      '#A1ABBE',
    ],
    light: [
      '#325DE7',
      '#029678',
      '#EC7C0E',
      '#B139AB',
      '#0994BA',
      '#CC2538',
      '#6EA518',
      '#6F41C1',
      '#CD9C1F',
      '#465671',
    ],
  },
};
