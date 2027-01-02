import { contrastRatio, type ColorScheme } from '@polprog/native-ui';
import { LEAST_CONTROL_CONTRAST } from '../editorConfig';

type ColorName = Exclude<keyof ColorScheme, 'chart'>;

interface ContrastPair {
  front: ColorName;
  back: ColorName;
  /** Parts of controls have a fixed minimum; text follows the setting of the theme. */
  isControl?: boolean;
}

export const CONTRAST_PAIRS = {
  body: { front: 'textPrimary', back: 'background' },
  secondary: { front: 'textSecondary', back: 'surface' },
  link: { front: 'primaryText', back: 'surface' },
  primaryButton: { front: 'onPrimary', back: 'primary' },
  secondaryButton: { front: 'primaryText', back: 'primaryLight' },
  dangerButton: { front: 'onError', back: 'error' },
  errorText: { front: 'errorText', back: 'surface' },
  toastAction: { front: 'inversePrimaryText', back: 'inverseSurface' },
  control: { front: 'primaryControl', back: 'surface', isControl: true },
  fieldBorder: { front: 'controlBorder', back: 'surface', isControl: true },
} as const satisfies Record<string, ContrastPair>;

export type ContrastPairName = keyof typeof CONTRAST_PAIRS;

export interface MeasuredPair {
  front: string;
  back: string;
  ratio: number;
  isControl: boolean;
}

export function leastRatioOf(name: ContrastPairName, leastTextContrast: number): number {
  const pair: ContrastPair = CONTRAST_PAIRS[name];

  return pair.isControl ? LEAST_CONTROL_CONTRAST : leastTextContrast;
}

export function measurePair(name: ContrastPairName, colors: ColorScheme): MeasuredPair {
  const { front, back, isControl = false }: ContrastPair = CONTRAST_PAIRS[name];

  return {
    front: colors[front],
    back: colors[back],
    ratio: contrastRatio(colors[front], colors[back]),
    isControl,
  };
}
