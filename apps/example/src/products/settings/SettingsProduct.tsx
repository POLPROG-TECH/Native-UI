import { NativeUIProvider, plLabels, type NativeUIConfig } from '@polprog/native-ui';
import { useMemo, useState } from 'react';
import { ProductFrame } from '../shared/ProductFrame';
import type { ProductProps } from '../shared/productProps';
import { ThemedStatusBar } from '../shared/ThemedStatusBar';
import { AppearanceSettings } from './AppearanceSettings';
import { NotificationSettings } from './NotificationSettings';
import { FIRST_SETTINGS, LANGUAGE, type Language, type Settings } from './settings';
import { StorageSettings } from './StorageSettings';
import { TEXTS } from './texts';

const LANGUAGE_CONFIG: Record<Language, Pick<NativeUIConfig, 'locale' | 'labels'>> = {
  [LANGUAGE.english]: { locale: 'en-US' },
  [LANGUAGE.polish]: { locale: 'pl-PL', labels: plLabels },
};

export function SettingsProduct({ onBack }: ProductProps) {
  const [settings, setSettings] = useState(FIRST_SETTINGS);
  const { theme, colorMode, language } = settings;
  const texts = TEXTS[language];
  const config = useMemo<NativeUIConfig>(
    () => ({ theme, colorMode, ...LANGUAGE_CONFIG[language] }),
    [theme, colorMode, language],
  );

  const change = (changes: Partial<Settings>) =>
    setSettings((current) => ({ ...current, ...changes }));

  const part = { settings, texts, onChange: change };

  return (
    <NativeUIProvider config={config}>
      <ThemedStatusBar />
      <ProductFrame
        title={texts.title}
        note={texts.note}
        resetLabel={texts.reset}
        onBack={onBack}
        onReset={() => setSettings(FIRST_SETTINGS)}
      >
        <NotificationSettings {...part} />
        <AppearanceSettings {...part} />
        <StorageSettings {...part} />
      </ProductFrame>
    </NativeUIProvider>
  );
}
