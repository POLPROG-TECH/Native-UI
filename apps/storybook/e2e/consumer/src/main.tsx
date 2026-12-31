import { createElement, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NativeUIProvider, systemFontFamilies } from '@polprog/native-ui';

type CopiedModule = Record<string, ComponentType>;

const copiedFiles = import.meta.glob<CopiedModule>('./copied/*.tsx', { eager: true });

const copied = copiedFiles[`./copied/${window.location.hash.slice(1)}.tsx`] ?? {};
const Example = copied.default ?? Object.values(copied)[0];
const root = document.getElementById('root');

if (Example && root) {
  createRoot(root).render(
    <SafeAreaProvider>
      <NativeUIProvider config={{ fontFamilies: systemFontFamilies }}>
        {createElement(Example)}
      </NativeUIProvider>
    </SafeAreaProvider>,
  );
}
