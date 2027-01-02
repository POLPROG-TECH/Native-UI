import type { BrandContrast, BrandLabel, MotionPreset } from '@polprog/native-ui';
import { useLocalized, type DocsLanguage } from '../../../shared/docsGlobals';
import type { Scheme } from '../../../shared/scheme';
import type { SampleBrand } from './editorConfig';
import type { ContrastPairName } from './results/contrastPairs';

export interface EditorCopy {
  settingsLabel: string;
  colorTitle: string;
  pickerLabel: string;
  hexLabel: string;
  hexHint: string;
  hexError: string;
  samplesLabel: string;
  samples: Record<SampleBrand, string>;
  tint: string;
  tintHint: string;
  corners: string;
  cornersHint: string;
  contrast: string;
  contrasts: Record<BrandContrast, string>;
  label: string;
  labels: Record<BrandLabel, string>;
  motion: string;
  motions: Record<MotionPreset, string>;
  reset: string;
  modes: Record<Scheme, string>;
  previewLabel: (mode: string) => string;
  exact: string;
  adjusted: Record<Scheme, (used: string) => string>;
  adjustedBoth: (light: string, dark: string) => string;
  adjustedAlike: (used: string) => string;
  codeTitle: string;
  contrastTitle: string;
  contrastLead: string;
  pair: string;
  least: string;
  passes: string;
  fails: string;
  pairs: Record<ContrastPairName, string>;
}

const ENGLISH: EditorCopy = {
  settingsLabel: 'Theme settings',
  colorTitle: 'Brand color',
  pickerLabel: 'Pick a color',
  hexLabel: 'Hex value',
  hexHint: '3 or 6 digits, like #7C3AED',
  hexError: 'Not a hex color. The last valid one stays.',
  samplesLabel: 'Sample brands',
  samples: {
    violet: 'Violet',
    blue: 'Blue',
    teal: 'Teal',
    green: 'Green',
    yellow: 'Yellow',
    orange: 'Orange',
    red: 'Red',
    pink: 'Pastel pink',
    brown: 'Brown',
    ink: 'Ink',
  },
  tint: 'Tint of the grays',
  tintHint: 'How much of the brand surfaces and quiet text take',
  corners: 'Corner radius',
  cornersHint: 'Compared with the Lumen theme',
  contrast: 'Text contrast',
  contrasts: { normal: 'AA, 4.5:1', high: 'AAA, 7:1' },
  label: 'Text on the brand color',
  labels: { auto: 'Automatic', white: 'White' },
  motion: 'Motion',
  motions: { calm: 'Calm', balanced: 'Balanced', lively: 'Lively' },
  reset: 'Reset',
  modes: { light: 'Light', dark: 'Dark' },
  previewLabel: (mode) => `Preview: ${mode}`,
  exact: 'Your exact color fills the buttons in both modes.',
  adjusted: {
    light: (used) =>
      `Light mode fills the buttons with ${used}, so that they stand out from the page and their text is readable. Dark mode uses your exact color.`,
    dark: (used) =>
      `Dark mode fills the buttons with ${used}, so that they stand out from the page and their text is readable. Light mode uses your exact color.`,
  },
  adjustedAlike: (used) =>
    `Both modes fill the buttons with ${used}, so that they stand out from the page and their text is readable.`,
  adjustedBoth: (light, dark) =>
    `Light mode fills the buttons with ${light} and dark mode with ${dark}, so that they stand out from the page and their text is readable.`,
  codeTitle: 'Your theme',
  contrastTitle: 'Measured contrast',
  contrastLead:
    'The ratios come from the colors on screen now. Text needs the minimum chosen above, and parts of controls need 3:1.',
  pair: 'Pair',
  least: 'Minimum',
  passes: 'passes',
  fails: 'fails',
  pairs: {
    body: 'Text on the page',
    secondary: 'Quiet text on a card',
    link: 'Link on a card',
    primaryButton: 'Primary button',
    secondaryButton: 'Secondary button',
    dangerButton: 'Delete button',
    errorText: 'Error text on a card',
    toastAction: 'Action in a toast',
    control: 'Switch and progress on a card',
    fieldBorder: 'Border of a field',
  },
};

const POLISH: EditorCopy = {
  settingsLabel: 'Ustawienia motywu',
  colorTitle: 'Kolor marki',
  pickerLabel: 'Wybierz kolor',
  hexLabel: 'Wartość hex',
  hexHint: '3 albo 6 cyfr, np. #7C3AED',
  hexError: 'To nie jest kolor hex. Działa poprzedni.',
  samplesLabel: 'Przykładowe marki',
  samples: {
    violet: 'Fiolet',
    blue: 'Niebieski',
    teal: 'Morski',
    green: 'Zielony',
    yellow: 'Żółty',
    orange: 'Pomarańczowy',
    red: 'Czerwony',
    pink: 'Pastelowy róż',
    brown: 'Brązowy',
    ink: 'Atrament',
  },
  tint: 'Zabarwienie szarości',
  tintHint: 'Ile z marki biorą powierzchnie i spokojny tekst',
  corners: 'Zaokrąglenie rogów',
  cornersHint: 'W porównaniu z motywem Lumen',
  contrast: 'Kontrast tekstu',
  contrasts: { normal: 'AA, 4.5:1', high: 'AAA, 7:1' },
  label: 'Tekst na kolorze marki',
  labels: { auto: 'Automatyczny', white: 'Biały' },
  motion: 'Ruch',
  motions: { calm: 'Spokojny', balanced: 'Wyważony', lively: 'Żywy' },
  reset: 'Przywróć',
  modes: { light: 'Jasny', dark: 'Ciemny' },
  previewLabel: (mode) => `Podgląd: ${mode}`,
  exact: 'Przyciski w obu trybach mają dokładnie Twój kolor.',
  adjusted: {
    light: (used) =>
      `W trybie jasnym przyciski mają kolor ${used}, dzięki czemu odcinają się od tła, a ich tekst jest czytelny. Tryb ciemny używa dokładnie Twojego koloru.`,
    dark: (used) =>
      `W trybie ciemnym przyciski mają kolor ${used}, dzięki czemu odcinają się od tła, a ich tekst jest czytelny. Tryb jasny używa dokładnie Twojego koloru.`,
  },
  adjustedAlike: (used) =>
    `Przyciski w obu trybach mają kolor ${used}, dzięki czemu odcinają się od tła, a ich tekst jest czytelny.`,
  adjustedBoth: (light, dark) =>
    `Przyciski mają kolor ${light} w trybie jasnym i ${dark} w ciemnym, dzięki czemu odcinają się od tła, a ich tekst jest czytelny.`,
  codeTitle: 'Twój motyw',
  contrastTitle: 'Zmierzony kontrast',
  contrastLead:
    'Wartości pochodzą z kolorów, które są teraz na ekranie. Tekst musi mieć próg wybrany wyżej, a części kontrolek 3:1.',
  pair: 'Para',
  least: 'Próg',
  passes: 'spełnia',
  fails: 'nie spełnia',
  pairs: {
    body: 'Tekst na stronie',
    secondary: 'Spokojny tekst na karcie',
    link: 'Link na karcie',
    primaryButton: 'Przycisk główny',
    secondaryButton: 'Przycisk drugorzędny',
    dangerButton: 'Przycisk usuwania',
    errorText: 'Tekst błędu na karcie',
    toastAction: 'Akcja w toaście',
    control: 'Przełącznik i postęp na karcie',
    fieldBorder: 'Obramowanie pola',
  },
};

export const EDITOR_COPY: Record<DocsLanguage, EditorCopy> = { en: ENGLISH, pl: POLISH };

export function useEditorCopy(): EditorCopy {
  return useLocalized(EDITOR_COPY);
}
