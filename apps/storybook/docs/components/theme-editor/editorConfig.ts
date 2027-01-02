import {
  BRAND_CONTRAST,
  BRAND_LABEL,
  MOTION_PRESET,
  type BrandContrast,
  type BrandLabel,
  type MotionPreset,
} from '@polprog/native-ui';

export interface EditorSettings {
  /** Always a valid `#RRGGBB`. */
  color: string;
  /** Percent of the strongest tint. */
  tint: number;
  /** Percent of the corners of the base theme. */
  corners: number;
  contrast: BrandContrast;
  label: BrandLabel;
  motion: MotionPreset;
}

/** Every color stands for another kind of brand: bright, deep, pale, almost black. */
export const SAMPLE_BRANDS = {
  violet: '#7C3AED',
  blue: '#2563EB',
  teal: '#0D9488',
  green: '#16A34A',
  yellow: '#FACC15',
  orange: '#F97316',
  red: '#E11D48',
  pink: '#F9A8D4',
  brown: '#7C4A2D',
  ink: '#111827',
} as const;

export type SampleBrand = keyof typeof SAMPLE_BRANDS;

export const FULL_PERCENT = 100;

export const TINT_RANGE = { min: 0, max: FULL_PERCENT, step: 10 };

export const CORNER_RANGE = { min: 0, max: 150, step: 10 };

export const DEFAULT_SETTINGS: EditorSettings = {
  color: SAMPLE_BRANDS.violet,
  tint: 50,
  corners: FULL_PERCENT,
  contrast: BRAND_CONTRAST.normal,
  label: BRAND_LABEL.auto,
  motion: MOTION_PRESET.balanced,
};

/** WCAG 1.4.11, for the parts of controls. The minimum of text comes from the theme. */
export const LEAST_CONTROL_CONTRAST = 3;
