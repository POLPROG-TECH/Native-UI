import { Field, SegmentedControl, Select, VStack } from '@polprog/native-ui';
import { LANGUAGE, type ColorMode, type Language, type ThemeName } from './settings';
import type { SettingsPartProps } from './settingsPartProps';
import type { SettingsTexts } from './texts';

const THEMES: { value: ThemeName; label: string }[] = [
  { value: 'default', label: 'Aurora' },
  { value: 'bloom', label: 'Bloom' },
  { value: 'lumen', label: 'Lumen' },
];

const LANGUAGES: { value: Language; label: string }[] = [
  { value: LANGUAGE.english, label: 'English' },
  { value: LANGUAGE.polish, label: 'Polski' },
];

function colorModes(texts: SettingsTexts): { value: ColorMode; label: string }[] {
  return [
    { value: 'light', label: texts.light },
    { value: 'dark', label: texts.dark },
    { value: 'system', label: texts.system },
  ];
}

export function AppearanceSettings({ settings, texts, onChange }: SettingsPartProps) {
  return (
    <VStack gap="xs">
      <Field label={texts.colorMode}>
        {(controlProps) => (
          <SegmentedControl
            {...controlProps}
            options={colorModes(texts)}
            value={settings.colorMode}
            onChange={(colorMode) => onChange({ colorMode })}
            testID="color-mode"
          />
        )}
      </Field>
      <Field label={texts.theme}>
        {(controlProps) => (
          <SegmentedControl
            {...controlProps}
            options={THEMES}
            value={settings.theme}
            onChange={(theme) => onChange({ theme })}
            testID="theme"
          />
        )}
      </Field>
      <Select
        label={texts.language}
        options={LANGUAGES}
        value={settings.language}
        onChange={(language) => onChange({ language })}
        testID="language"
      />
    </VStack>
  );
}
