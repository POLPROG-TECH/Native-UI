<p align="center">
  <img alt="native-ui" src="https://raw.githubusercontent.com/polprog-tech/native-ui/main/docs/assets/logo-full.svg" width="520">
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@polprog/native-ui"><img src="https://img.shields.io/npm/v/@polprog/native-ui.svg?style=flat-square&color=0A84FF" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/@polprog/native-ui"><img src="https://img.shields.io/npm/dm/@polprog/native-ui.svg?style=flat-square&color=6366f1" alt="npm downloads"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-6366f1?style=flat-square" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/TypeScript-strict-0A84FF?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript strict">
  <a href="https://polprog-tech.github.io/Native-UI/stats.json"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fpolprog-tech.github.io%2FNative-UI%2Fstats.json&query=%24.tests.passed&label=tests&suffix=%20passed&color=22c55e&style=flat-square&logo=jest&logoColor=white" alt="Passing tests, read from the published stats.json"></a>
  <a href="https://github.com/polprog-tech/native-ui/actions"><img src="https://img.shields.io/github/actions/workflow/status/polprog-tech/native-ui/ci.yml?branch=main&style=flat-square" alt="CI"></a>
  <a href="https://polprog-tech.github.io/Native-UI"><img src="https://img.shields.io/badge/Storybook-ff4785?style=flat-square&logo=storybook&logoColor=white" alt="Storybook"></a>
  <img src="https://img.shields.io/badge/React%20Native-0.84%2B-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React Native 0.84+">
</p>

<p align="center">
  <b>Production-grade React Native design system with native-feeling components on iOS and Android.</b><br>
  <sub>Design tokens · Primitives · 50+ components · Dark mode · A11y-first · Zero-config theming</sub>
</p>

<p align="center">
  <a href="#highlights">Highlights</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#theme-configuration">Theming</a> ·
  <a href="#component-reference">Components</a> ·
  <a href="#design-tokens">Tokens</a> ·
  <a href="#migration-from-legacy-ui">Migration</a>
</p>

---

## Highlights

- 📐 **Two type densities** - `compact` (15 pt body, the default of all themes)
  and `regular`, which follows the iOS text styles (17/22 body), each with
  matching letter-spacing and line heights.
- 🧩 **50+ production components** built on a small primitive layer
  (`Box`, `VStack`, `HStack`, `Text`, `PressableScale`, …).
- 🎨 **Theme engine** - three visual variants (Aurora, Bloom, Lumen), colour presets, dark/light/system mode, high contrast
  and font-scale tiers - all driven by tokens.
- 🧪 **Tested** - unit tests (GIVEN/WHEN/THEN) on a jsdom mock and on the real
  React Native renderer, plus every Storybook story as a browser test with axe.
  Current numbers are published in
  [stats.json](https://polprog-tech.github.io/Native-UI/stats.json).
- 📦 **Tree-shakeable** ESM + CJS build with full `.d.ts` (via `tsup`).
- ♿ **Accessible by default** - screen-reader labels, roles, reduced motion
  and keyboard support out of the box.
- 🎬 **Motion that follows the finger** - one spring behind every component,
  tuned in one place (`motion: 'calm' | 'balanced' | 'lively'`), interruptible,
  and off with a single switch.
- 🤖 **One API on iOS and Android** - differences between the platforms are
  handled inside the components.
- 🌐 **Web preview** through `react-native-web`: Storybook renders every
  component in a browser. iOS and Android are the supported targets.

---

## Installation

The library has no native code of its own, but Reanimated, Worklets and Safe
Area Context do. Install them in the app itself, because autolinking only sees
packages listed in the `package.json` of the app.

### React Native CLI

```bash
npm install @polprog/native-ui react-native-reanimated react-native-worklets react-native-safe-area-context
```

These are the newest versions, for React Native 0.87 and later. For 0.84 to
0.86 take the pair from [Compatibility](#compatibility).

Add the Worklets plugin to `babel.config.js`. It has to stay last in the list:

```js
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: ['react-native-worklets/plugin'],
};
```

Install the pods, then rebuild with a clean Metro cache:

```bash
cd ios && pod install && cd ..
npm start -- --reset-cache
npm run ios        # in a second terminal, or: npm run android
```

### Expo

Expo SDK 56 or newer (the first SDK with React Native 0.84 or later):

```bash
npx expo install @polprog/native-ui react-native-reanimated react-native-worklets react-native-safe-area-context
npx expo start --clear
```

`expo install` picks the versions that match the SDK, and `babel-preset-expo`
adds the Worklets plugin on its own, so there is no Babel step. Expo Go already
contains these native modules; rebuild a development build after installing.

New Expo projects are locked to the light mode. For `colorMode: 'system'`, set
`"userInterfaceStyle": "automatic"` in `app.json` and rebuild.

### Optional: date picker

`DatePickerInput` and `DateRangePickerInput` open the system pickers of
`@react-native-community/datetimepicker`. Without that package the app still
bundles, and the two fields show their value read-only.

```bash
npm install @react-native-community/datetimepicker
```

### Optional: haptic feedback

Haptics are pluggable - no native dependency is required by default.
To enable, install and configure:

```bash
npm install react-native-haptic-feedback
```

```ts
import { configureHaptics } from '@polprog/native-ui';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

configureHaptics({
  light: () => ReactNativeHapticFeedback.trigger('impactLight'),
  medium: () => ReactNativeHapticFeedback.trigger('impactMedium'),
  selection: () => ReactNativeHapticFeedback.trigger('selection'),
  success: () => ReactNativeHapticFeedback.trigger('notificationSuccess'),
  warning: () => ReactNativeHapticFeedback.trigger('notificationWarning'),
  error: () => ReactNativeHapticFeedback.trigger('notificationError'),
});
```

### Optional: gestures on the UI thread

Sheets, toasts, `Slider`, `SegmentedControl`, `SwipeableRow` and `ReorderableList`
follow the finger without any extra package. The built-in gestures run in
JavaScript, so they wait while the app is busy. With `react-native-gesture-handler`
the same components follow the finger on the UI thread, and a list in a
`BottomSheet` with snap points passes one drag on from the sheet to its scrolling:

```bash
npm install react-native-gesture-handler
```

```tsx
import { configureGestures, NativeUIProvider } from '@polprog/native-ui';
import { gestureHandler } from '@polprog/native-ui/gesture-handler';
import type { ReactNode } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

configureGestures(gestureHandler);

export function Root({ children }: { children: ReactNode }) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NativeUIProvider>{children}</NativeUIProvider>
    </GestureHandlerRootView>
  );
}
```

Call `configureGestures` once, before the first render. It needs Gesture Handler 3.
**Guides / Motion** in Storybook shows what was measured with and without it.

---

## Compatibility

Reanimated decides which React Native versions it supports, and each of its
releases needs one line of Worklets. These are the newest pairs that npm
accepts. Reanimated 4 works only with the New Architecture.

| React Native | `react-native-reanimated` | `react-native-worklets` |
| ------------ | ------------------------- | ----------------------- |
| 0.87 to 0.89 | 4.9.x                     | 0.15.x                  |
| 0.86         | 4.7.x                     | 0.13.x                  |
| 0.84, 0.85   | 4.6.x                     | 0.12.x                  |

Source: the
[compatibility table of Reanimated](https://docs.swmansion.com/react-native-reanimated/docs/guides/compatibility/).

The peer ranges start at the lowest versions POLPROG type-checks every release
against. The full test suite runs on the versions in the last column.

| Peer                                                | Minimum | Tests run on            |
| --------------------------------------------------- | ------- | ----------------------- |
| `react`                                             | 19.2.3  | 19.3                    |
| `react-native`                                      | 0.84.0  | 0.88                    |
| `react-native-reanimated`                           | 4.2.3   | 4.8                     |
| `react-native-safe-area-context`                    | 5.0.0   | 5.11                    |
| `@react-native-community/datetimepicker` (optional) | 9.0.0   | replaced by a test mock |
| `react-native-gesture-handler` (optional)           | 3.0.0   | 3.5                     |

Reanimated added support for React Native 0.84 in 4.2.2. The minimum here is
4.2.3, the first release that also names 0.84 in its own peer range.

Web is a preview and is tested in Chromium only. There the animations run without
the Babel plugin of Worklets. In a browser without scroll
anchoring, a long `Select` with labels of several lines opens near the chosen
option, not exactly at it.

## Quick Start

Replace `App.tsx` with this file. The button changes the number on the screen,
so you can see at once that state, theme and press handling work.

```tsx
import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  Heading,
  NativeUIProvider,
  ScreenContainer,
  systemFontFamilies,
  Text,
  VStack,
} from '@polprog/native-ui';

export default function App() {
  const [taps, setTaps] = useState(0);

  return (
    <SafeAreaProvider>
      <NativeUIProvider config={{ fontFamilies: systemFontFamilies }}>
        <ScreenContainer edges={['top', 'bottom']}>
          <Card>
            <VStack gap="lg">
              <Heading level={1}>Welcome</Heading>
              <Text>Taps: {taps}</Text>
              <Button title="Tap me" onPress={() => setTaps(taps + 1)} />
            </VStack>
          </Card>
        </ScreenContainer>
      </NativeUIProvider>
    </SafeAreaProvider>
  );
}
```

It uses `systemFontFamilies`, which needs no files. Without that option each
theme expects its own fonts, see [Fonts](#fonts).

`SafeAreaProvider` goes outside `NativeUIProvider`: `ScreenContainer`,
`BottomTabBar` and `Toast` read the insets.

---

## Theme Configuration

The `NativeUIProvider` accepts a `config` prop:

| Property           | Type                                              | Default     | Description                                                            |
| ------------------ | ------------------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| `theme`            | `'default' \| 'bloom' \| 'lumen' \| ThemeVariant` | `'default'` | Complete visual variant (Aurora / Bloom / Lumen)                       |
| `colorMode`        | `'light' \| 'dark' \| 'system'`                   | `'system'`  | Color mode                                                             |
| `preset`           | `ThemePreset \| BloomPreset \| LumenPreset`       | per variant | Accent preset; each variant ships its own (Aurora 7, Bloom 4, Lumen 5) |
| `fontColor`        | `'default' \| 'warm' \| 'cool'`                   | `'default'` | Font color variant                                                     |
| `fontSize`         | `'default' \| 'medium' \| 'large'`                | `'default'` | Font size tier                                                         |
| `highContrast`     | `boolean`                                         | `false`     | High contrast mode                                                     |
| `motion`           | `MotionPreset \| MotionConfig`                    | per variant | Speed and bounce of every move, see [Motion](#motion)                  |
| `reduceAnimations` | `boolean`                                         | `false`     | Turns off every animation, see [Motion](#motion)                       |
| `customAccent`     | `string \| null`                                  | `null`      | Custom accent color (hex)                                              |
| `minTextContrast`  | `number`                                          | `4.5`       | Minimum contrast of text on solid fills (`colors.on*`); 7 = AAA        |
| `labels`           | `Partial<NativeUILabels>`                         | English     | Strings the library renders itself (a11y labels, captions)             |
| `locale`           | `string`                                          | `'en-US'`   | BCP 47 locale for date formatting                                      |
| `typography`       | `'regular' \| 'compact' \| Typography`            | `'compact'` | Type density, a full scale, or `(families) => Typography`              |
| `fontFamilies`     | `Partial<FontFamilies>`                           | per variant | Font names per weight, see [Fonts](#fonts)                             |
| `semanticTokens`   | partial `SemanticTokens`                          | -           | Aliases such as `surfaceCard`, pointing at tokens                      |
| `spacing`          | `Partial<SpacingScale>`                           | -           | Overrides for single spacing steps                                     |
| `borderRadius`     | `Partial<BorderRadiusScale>`                      | per variant | Overrides for single corner radii                                      |
| `components`       | `ComponentTokenOverrides`                         | -           | Per-component tokens (paddings, sizes, durations, colors)              |

### Theme variants: Aurora, Bloom & Lumen

A **theme variant** bundles a complete visual identity - colour palette, corner
radii, elevation, type density, default fonts and motion - behind one name. Pass
`theme` to switch the whole look; everything else (`colorMode`, `preset`,
`customAccent`, ...) keeps working on top of it.

| Variant    | `id`        | Personality                                                                 |
| ---------- | ----------- | --------------------------------------------------------------------------- |
| **Aurora** | `'default'` | The original look - green accent, near-black surfaces, Space Grotesk.       |
| **Bloom**  | `'bloom'`   | Violet/pink accents, rounded corners, purple-tinted, soft, lively.          |
| **Lumen**  | `'lumen'`   | Cobalt accent, cool neutrals, layered shadows, light on edges, system font. |

```tsx
import { NativeUIProvider, Text } from '@polprog/native-ui';

export function BloomApp() {
  return (
    <NativeUIProvider config={{ theme: 'bloom', colorMode: 'system' }}>
      <Text>Violet, rounded and soft</Text>
    </NativeUIProvider>
  );
}
```

Each variant ships its own accent presets, selectable via `preset`:

- **Aurora**: `default` · `midnight` · `ocean` · `forest` · `sunset` · `rose` · `amoled`
- **Bloom**: `violet` · `grape` · `coral` · `ocean`
- **Lumen**: `cobalt` · `jade` · `ember` · `orchid` · `graphite`

#### Fonts

The library refers to fonts by name and does not ship font files.

| Setup                                | What to do                                                                  |
| ------------------------------------ | --------------------------------------------------------------------------- |
| System font                          | `fontFamilies: systemFontFamilies`, nothing to load                         |
| Lumen                                | Uses the system font, nothing to load                                       |
| Aurora with Space Grotesk            | Load the four weights below; the names match the defaults                   |
| Bloom with Outfit, Plus Jakarta Sans | Load four weights of each; Bloom sets headings and numbers in Outfit        |
| Own fonts                            | Load them and map `regular`, `medium`, `semiBold`, `bold` in `fontFamilies` |

With Expo, load the files before the first render
(`npx expo install @expo-google-fonts/space-grotesk expo-font`):

```tsx
import type { ReactNode } from 'react';
import {
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_600SemiBold,
  SpaceGrotesk_700Bold,
  useFonts,
} from '@expo-google-fonts/space-grotesk';
import { NativeUIProvider } from '@polprog/native-ui';

export function AppTheme({ children }: { children: ReactNode }) {
  const [areFontsLoaded] = useFonts({
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
  });

  if (!areFontsLoaded) {
    return null;
  }

  return <NativeUIProvider>{children}</NativeUIProvider>;
}
```

Without Expo, link the `.ttf` files (the iOS target and
`android/app/src/main/assets/fonts`) and map the names. Name each file after its
PostScript name, so one map works on both platforms. Add `_bold` to the name of
the weight 700 file (`SpaceGrotesk-Bold_bold.ttf`): Android looks for bold text
in a file with that suffix and otherwise draws it in the system font:

```tsx
import type { ReactNode } from 'react';
import { NativeUIProvider, type FontFamilies } from '@polprog/native-ui';

const linkedFonts: FontFamilies = {
  regular: 'SpaceGrotesk-Regular',
  medium: 'SpaceGrotesk-Medium',
  semiBold: 'SpaceGrotesk-SemiBold',
  bold: 'SpaceGrotesk-Bold',
};

export function AppTheme({ children }: { children: ReactNode }) {
  return <NativeUIProvider config={{ fontFamilies: linkedFonts }}>{children}</NativeUIProvider>;
}
```

A family that is not loaded falls back to the system font. A missing single
weight falls back on its own, so load all four or the weights will mix fonts.

> **Note:** Bloom renders its primary action as a solid violet fill. A
> violet-to-pink gradient button is an app-level flourish, not a library
> primitive, so it is intentionally not baked into the theme.

### A theme from your brand color

`brandTheme` makes a whole light and dark theme from one color: accents, surfaces
and text with a hint of the brand, and feedback colors that never look like it.

```tsx
import type { ReactNode } from 'react';
import { brandTheme, NativeUIProvider } from '@polprog/native-ui';

export function AppTheme({ children }: { children: ReactNode }) {
  return <NativeUIProvider config={{ ...brandTheme('#7C3AED') }}>{children}</NativeUIProvider>;
}
```

Buttons are filled with exactly your color. It moves only when no text is readable
on it, or when it would vanish on the page. Text reaches 4.5:1 for any color. Pass
options to change the rest:

```tsx
import { brandTheme, type NativeUIConfig } from '@polprog/native-ui';

export const config: NativeUIConfig = {
  ...brandTheme({
    color: '#FACC15',
    tint: 0.2, // brand hue in the grays, from 0 to 1 (default: 0.5)
    contrast: 'high', // text at 7:1 (default: 'normal', 4.5:1)
    label: 'white', // white text on the brand (default: 'auto')
    base: 'bloom', // corners, shadows, fonts and motion (default: 'lumen')
  }),
};
```

`inspectBrand` takes the same input and tells whether the color was moved. The code
is left out of apps that do not import it. Storybook has a **Theme editor** page
with a live preview.

### Accessing the theme

```tsx
import { View } from 'react-native';
import { Text, useColors, useTheme } from '@polprog/native-ui';

export function Panel() {
  const theme = useTheme(); // the whole theme
  const colors = useColors(); // only the colors

  return (
    <View style={{ backgroundColor: colors.surface, padding: theme.spacing.lg }}>
      <Text variant="h2">Hello</Text>
    </View>
  );
}
```

### Switching the color mode

The provider follows its `config`, so keep the mode in React state:

```tsx
import { useState } from 'react';
import { NativeUIProvider, SettingsSwitchRow } from '@polprog/native-ui';

export function ThemedApp() {
  const [isDark, setIsDark] = useState(false);

  return (
    <NativeUIProvider config={{ colorMode: isDark ? 'dark' : 'light', preset: 'ocean' }}>
      <SettingsSwitchRow label="Dark mode" value={isDark} onValueChange={setIsDark} />
    </NativeUIProvider>
  );
}
```

### Overriding semantic tokens

A semantic token names an intent and points at a color, a spacing step or a
text style. Repoint one to change it everywhere it is used:

```tsx
import type { NativeUIConfig } from '@polprog/native-ui';

export const config: NativeUIConfig = {
  semanticTokens: {
    colors: { surfaceCard: 'surfaceSecondary' },
    spacing: { cardPadding: 'xl' },
  },
};
```

Read them with `useSemantic()`. To change a color itself, use `customAccent`,
`brandTheme` or your own `ThemeVariant`.

### Text on colored fills

Every solid fill has a matching text token: `onPrimary`, `onSuccess`,
`onWarning`, `onError`, `onInfo`. The resolver keeps the palette's designed ink
when it reaches `minTextContrast` (WCAG AA 4.5:1 by default) and otherwise
switches to the near-black or near-white ink that does. `textInverse` stays as
an alias of `onPrimary`.

Colors used as text on surfaces have readable variants too: `primaryText`,
`successText`, `warningText`, `errorText` and `infoText`, and the text ramp
(`textPrimary`, `textSecondary`, `textTertiary`) itself is held to
`minTextContrast` on every surface. Palette values that already pass are kept
as designed; failing ones are shaded just enough to pass. `<Text>` and
`<Heading>` map `color="primary"` (and the feedback keys) to these variants
automatically. For a mark without text, like a filled track, use `primaryControl`:
the accent, or with `brandTheme` a shade of it that reaches 3:1 on every surface. Helpers: `contrastRatio`, `getContrastText`, `resolveOnColor`,
`ensureReadable`, `textColorOf`, `withAlpha`.

### Icons

Every component that shows an icon accepts an `IconSlot`: a render function
`({ color, size }) => <Icon ... />` (preferred, follows theme and state), a
React node, or a string such as an emoji (kept for compatibility). Use
`renderIconSlot(slot, { color, size })` in your own components.

### Keyboard focus

Pressable controls draw a themed focus ring (`components.focusRing`) when
focused from a keyboard, D-pad or Tab key on web. Use `useFocusRing()` for your
own pressables.

### Localising the library

Accessibility labels, default captions and placeholders rendered by the
library come from `config.labels`; unset keys fall back to English. Individual
props (e.g. `Select.placeholder`, `Modal.closeAccessibilityLabel`) still win
per instance.

```tsx
import type { NativeUIConfig } from '@polprog/native-ui';

export const config: NativeUIConfig = {
  locale: 'pl-PL',
  labels: {
    close: 'Zamknij',
    cancel: 'Anuluj',
    clear: 'Wyczyść',
    selectPlaceholder: 'Wybierz...',
    stepOf: (current, total) => `Krok ${current} z ${total}`,
    countdownUnits: { hours: ' godz.', minutes: ' min', seconds: ' s' },
  },
};
```

Complete translations ship with the library for Polish, Spanish, German and
Arabic. Each pack covers every key, so nothing falls back to English:

```tsx
import { plLabels, type NativeUIConfig } from '@polprog/native-ui';

export const config: NativeUIConfig = { locale: 'pl-PL', labels: plLabels };
```

| Export     | Language | Suggested `locale` |
| ---------- | -------- | ------------------ |
| `plLabels` | Polish   | `pl-PL`            |
| `esLabels` | Spanish  | `es-ES`            |
| `deLabels` | German   | `de-DE`            |
| `arLabels` | Arabic   | `ar`               |

Set `locale` for Arabic, Persian and Urdu even without dates: it removes the
letter spacing of the type scale, which pulls joined letters apart and on Android
cuts the end off short labels.

Spread a pack to change single strings: `labels: { ...plLabels, confirm: 'Gotowe' }`.
Read them in your own components with `useLabels()`.

### Component tokens

Every dimension, duration and threshold a component uses lives in
`theme.components.<component>` instead of the component source. Override any of
them per component; unspecified tokens keep their defaults, and defaults derived
from the global scales follow `config.spacing` / `config.borderRadius`.

```tsx
import type { NativeUIConfig } from '@polprog/native-ui';

export const config: NativeUIConfig = {
  borderRadius: { xl: 28 },
  components: {
    bottomSheet: { backgroundColor: '#0F172A', footerLayout: 'fill' },
    toast: { offset: 96, durationMs: 4000 },
    headerBar: { titleAlign: 'left' },
    emptyState: { defaultSize: 'sm' },
  },
};
```

### Motion

One spring moves every component, and `motion` tunes it for the whole app:

```tsx
import type { NativeUIConfig } from '@polprog/native-ui';

export const calmConfig: NativeUIConfig = { motion: 'calm' };

export const tunedConfig: NativeUIConfig = {
  motion: { preset: 'balanced', speed: 1.2, bounce: { pop: 0.5 } },
  components: { segmentedControl: { slideStretch: 0 } },
};
```

Single times and distances are tokens of their component. `reduceAnimations: true`
turns all of it off. The library does not read the system setting by itself, so pass
it in. **Guides / Motion editor** in Storybook plays these settings on live components and
writes the config. **Guides / Motion** lists what moves and shows how to use the
same spring in your own components.

### Toasts

Render `<Toast />` once near the root. Then show messages from any place, also
outside React:

```tsx
import { toast } from '@polprog/native-ui';

export async function saveReport(upload: () => Promise<{ name: string }>) {
  await toast.promise(upload(), {
    loading: 'Uploading the report',
    success: ({ name }) => `${name} is ready`,
    error: 'The upload failed. Try again.',
  });
}

export function confirmDelete(restore: () => void) {
  toast.show({ message: 'Report deleted', actionLabel: 'Undo', onAction: restore });
}
```

New toasts stack in front of older ones. A swipe towards the edge dismisses one,
and the time stands still while the user reads. `<Toast maxVisible={1} />` shows
only the newest message.

### Forms

`useForm` holds the values, errors and submit state of a form. It has its own
entry point, `@polprog/native-ui/forms`, and works with every control of the
library:

```tsx
import { Button, Input, INVALID_NUMBER, NumberInput, VStack } from '@polprog/native-ui';
import type { NumberInputValue } from '@polprog/native-ui';
import { numberInputProps, textInputProps, useForm } from '@polprog/native-ui/forms';

interface Expense {
  title: string;
  amount: NumberInputValue;
}

export function ExpenseForm({ save }: { save: (expense: Expense) => Promise<void> }) {
  const form = useForm<Expense>({
    initialValues: { title: '', amount: null },
    validate: ({ title, amount }) => ({
      fieldErrors: {
        title: title ? undefined : 'Enter a title',
        amount: amount === null || amount === INVALID_NUMBER ? 'Enter an amount' : undefined,
      },
    }),
    onSubmit: save,
    onSubmitError: () => ({ formError: 'Saving failed. Try again.' }),
  });

  return (
    <VStack gap="md">
      <Input label="Title" required {...textInputProps(form.field('title'))} />
      <NumberInput
        label="Amount"
        required
        min="0"
        minFractionDigits={2}
        maxFractionDigits={2}
        {...numberInputProps(form.field('amount'))}
      />
      <Button title="Save" loading={form.isSubmitting} onPress={form.submit} />
    </VStack>
  );
}
```

- After a submit with errors, the first invalid field takes the focus. A second
  press while submitting is ignored, and a failed submit keeps every value.
- `asyncValidators` check a field on a server after a pause in typing. A late
  answer to an older value is dropped.
- `createFormContext` shares a form with fields in other components.
- `schemaValidator` accepts a Zod schema (or any Standard Schema), and
  `fromController` connects React Hook Form. The package depends on neither.

See **Modules / Forms** in Storybook for complete examples.

#### Forms inside a ScrollView

Two React Native defaults make a form harder to use:

```tsx
import { KeyboardAvoidingView, Platform, ScrollView, type ScrollViewProps } from 'react-native';

export function FormScrollView(props: ScrollViewProps) {
  return (
    <KeyboardAvoidingView
      behavior="padding"
      enabled={Platform.select({ android: true, default: false })}
      style={{ flex: 1 }}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        {...props}
      />
    </KeyboardAvoidingView>
  );
}
```

- `keyboardShouldPersistTaps="handled"`: without it the first tap only closes
  the keyboard. This also affects a `Select` with search, a `Modal` or an
  `InputPrompt` rendered inside the `ScrollView`: their buttons need two taps.
- `KeyboardAvoidingView`: on Android with edge-to-edge the window keeps its
  height under the keyboard, so the last fields could not be reached. iOS does
  the same with `automaticallyAdjustKeyboardInsets`. The dialogs and sheets of
  the library need neither.

### Subpath imports and bundle size

The package is marked `"sideEffects": false`, so Webpack, Rollup and esbuild
drop the components you do not import. Metro does not remove unused exports in
its default setup: a root import adds the whole library to the bundle. Where
that matters, import from subpaths:

```ts
import { Button } from '@polprog/native-ui/components/Button';
import { VStack } from '@polprog/native-ui/primitives/Stack';
```

There is a subpath for every component (`/components/<Name>`) and primitive
(`/primitives/<Name>`), plus `/forms`, `/gesture-handler`, `/tokens` and `/theme`.
Root and subpath imports can be mixed: both resolve to the same files, so there is always one copy of
the theme context. Internal folders are closed. CI checks this on the packed
archive (`npm run verify-tarball`).

### Re-exporting components from your own library

Types of every component can be emitted into your `.d.ts` files. Four components
need an annotation, because React Native keeps the types of their refs private:
`Input`, `TextArea`, `NumberInput` and `PressableScale`.

```tsx
import { Button, Input } from '@polprog/native-ui';

export const BrandButton = Button;
export const BrandInput: typeof Input = Input;
```

### Testing your app with Jest

Reanimated and Safe Area Context need a small setup. This one runs on a new
React Native 0.88 app:

```js
/* jest.config.js */
module.exports = {
  preset: '@react-native/jest-preset',
  resolver: 'react-native-reanimated/jest/resolver',
  setupFiles: ['./jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!(@polprog|@react-native|(@react-native-community|react-native)[^/]*)/)',
  ],
};
```

```js
/* jest.setup.js */
import mockSafeAreaContext from 'react-native-safe-area-context/jest/mock';

jest.mock('react-native-safe-area-context', () => mockSafeAreaContext);
```

In tests set `reduceAnimations: true` in the config. A closed sheet or a dismissed
toast is then gone in the same step, without fake timers.

Older versions differ in two lines:

- Reanimated 4.6 has no resolver. Copy
  [the file from a newer version](https://github.com/software-mansion/react-native-reanimated/blob/main/packages/react-native-reanimated/jest/resolver.js)
  into your project and point `resolver` at the copy.
- React Native 0.84 has the preset built in: `preset: 'react-native'`.

---

## Component Reference

> Live examples, props and accessibility notes are in
> **[Storybook](https://polprog-tech.github.io/Native-UI)**.

### Primitives

| Component           | Description                                                                |
| ------------------- | -------------------------------------------------------------------------- |
| `Box`               | View with token props `p`, `m`, `bg`, `radius`, `elevation`                |
| `VStack` / `HStack` | Vertical and horizontal stacks with `gap`                                  |
| `Text`              | Text with a `variant` of the type scale and a `color` token                |
| `Heading`           | Heading with `level` 1, 2, 3 or `display` and the header role              |
| `SectionLabel`      | Small caps label above a group                                             |
| `Divider`           | Hairline separator, horizontal or vertical                                 |
| `PressableScale`    | Pressable with a spring scale; `usePressableScale` is the headless version |
| `SystemIcon`        | Small set of drawn icons (check, close, chevrons, search, ...)             |
| `MarqueeText`       | Single line that scrolls when it does not fit                              |
| `PaginationDots`    | Page indicator                                                             |

### Actions

| Component    | Description                                                                            |
| ------------ | -------------------------------------------------------------------------------------- |
| `Button`     | `primary`, `secondary`, `outline`, `ghost` or `danger`, with icons and a loading state |
| `IconButton` | Icon-only button; needs an `accessibilityLabel`                                        |
| `ActionTile` | Tile with an icon and a label for quick actions                                        |

### Form controls

| Component                                 | Description                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------ |
| `Input` / `TextArea`                      | Single-line and multiline text with label, hint and error                |
| `NumberInput`                             | Number or amount in the format of the locale, as an exact decimal string |
| `Field`                                   | Label, hint and error around any control                                 |
| `FieldLabel` / `FieldHint` / `FieldError` | The texts of `Field`, for a custom layout                                |
| `Select`                                  | Single choice from a list in a bottom sheet, with optional search        |
| `MultiSelect`                             | Several choices from the same list, with a limit and a confirm step      |
| `Checkbox` / `Radio`                      | With an optional label                                                   |
| `Switch`                                  | Toggle with an optional label and subtitle                               |
| `Chip` / `ChipGroup`                      | Selectable filter chips                                                  |
| `SegmentedControl`                        | Single choice from a few segments                                        |
| `SearchBar`                               | Search text with debounce and a clear button                             |
| `Slider`                                  | Draggable value in a range, adjustable for screen readers                |
| `Stepper`                                 | Buttons that decrease and increase a number                              |
| `PinInput`                                | One-time code or PIN in separate cells, with SMS autofill                |
| `DatePickerInput`                         | Date, time or date-time over the native picker (optional peer)           |
| `DateRangePickerInput`                    | Start and end date that bound each other                                 |

### Display

| Component         | Description                                                |
| ----------------- | ---------------------------------------------------------- |
| `Card`            | Surface with elevation; pressable with `onPress`           |
| `Badge`           | Count or status dot                                        |
| `Avatar`          | Image with initials as the fallback                        |
| `StatTile`        | Number with a label and a caption                          |
| `Countdown`       | Time left until a date                                     |
| `ProgressBar`     | Horizontal progress                                        |
| `Skeleton`        | Animated placeholder while content loads                   |
| `Spinner`         | Loading indicator with an optional label                   |
| `Banner`          | Inline info, success, warning or error with an action      |
| `EmptyState`      | Icon, title, text and action when there is nothing to show |
| `Tooltip`         | Hint on hover, focus or long press                         |
| `Accordion`       | Collapsible section with a header button                   |
| `ConfettiOverlay` | Short celebration burst                                    |
| `ErrorBoundary`   | Fallback screen with retry; also `withErrorBoundary`       |

### Overlays

| Component                      | Description                                              |
| ------------------------------ | -------------------------------------------------------- |
| `Modal`                        | Centered dialog with title, content and footer           |
| `BottomSheet`                  | Sheet with a drag handle and optional snap points        |
| `ActionSheet`                  | Menu of actions in a sheet                               |
| `Popover`                      | Any content in a card next to its button                 |
| `Menu`                         | Actions next to a button, or a context menu on a card    |
| `InputPrompt`                  | System prompt for one line of text                       |
| `Toast` / `toast` / `useToast` | Stack of short messages with actions, swipe and promises |

### Navigation and layout

| Component                           | Description                                                   |
| ----------------------------------- | ------------------------------------------------------------- |
| `ScreenContainer`                   | Screen background, safe area and a centered column on tablets |
| `HeaderBar`                         | Title, back button and a trailing slot                        |
| `BottomTabBar`                      | Tab bar with badges                                           |
| `Tabs`                              | Row of tabs inside one screen                                 |
| `Section`                           | Titled group of content                                       |
| `ListItem`                          | List row with icon, subtitle, value and chevron               |
| `ListSection` / `ListHeader`        | Grouped rows and their title                                  |
| `ListSwitchItem`                    | List row with a switch                                        |
| `SwipeableRow`                      | Row with actions behind it, shown by a swipe                  |
| `AnimatedList`                      | Rows that make room when one comes, leaves or moves           |
| `ReorderableList`                   | The same list with rows a finger, keys or a reader can move   |
| `SettingsRow` / `SettingsSwitchRow` | Settings rows with a squared icon                             |
| `KeyboardLiftedFooter`              | Action bar that stays above the keyboard                      |

---

## Design Tokens

Read tokens from the theme, so they follow the variant, the color mode and the
overrides of the app:

```tsx
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Text, useTheme } from '@polprog/native-ui';

export function Notice({ children }: { children: ReactNode }) {
  const { borderRadius, colors, elevation, spacing } = useTheme();

  return (
    <View
      style={{
        ...elevation.md,
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        padding: spacing.lg,
      }}
    >
      <Text>{children}</Text>
    </View>
  );
}
```

The default scales are also exported as plain objects (`spacing`,
`borderRadius`, `elevation`, ...) for code outside React.

### Token categories

| Token          | Steps                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| `spacing`      | `2xs` 2, `xs` 4, `sm` 8, `smPlus` 12, `md` 16, `mdPlus` 20, `lg` 24, `xl` 32, `2xl` 40, `3xl` 56      |
| `borderRadius` | Aurora: `xs` 6, `sm` 10, `md` 14, `lg` 18, `xl` 24, `2xl` 32, `full`. Bloom and Lumen have their own. |
| `typography`   | Display, headings, title, body, label, caption, overline and mono variants                            |
| `elevation`    | `none`, `xs`, `sm`, `md`, `lg`, `xl`, as iOS shadows or Android elevation                             |
| `iconSize`     | `sm` 16, `md` 20, `lg` 24, `xl` 32                                                                    |
| `duration`     | `instant` 100 ms, `fast` 200 ms, `normal` 300 ms, `slow` 500 ms, divided by `motion.speed`            |
| `zIndex`       | `base` 0, `card` 1, `stickyHeader` 10, `overlay` 50, `modal` 100, `toast` 200                         |
| `opacity`      | `disabled`, `pressed`, `inactive`, `overlay`, `overlayDark`                                           |
| `borderWidth`  | `none`, `hairline`, `thin`, `thick`                                                                   |

---

## Migration from Legacy UI

If you're migrating from an app-local `@shared/ui` + `@shared/theme`
implementation, the steps below cover the most common cases.

### 1. Replace imports

```diff
- import { useTheme } from '@shared/theme';
+ import { useTheme } from '@polprog/native-ui';

- import { Button, Card, Input } from '@shared/ui';
+ import { Button, Card, Input } from '@polprog/native-ui';
```

### 2. Replace ThemeProvider

```diff
- import { ThemeProvider } from '@shared/theme';
+ import { NativeUIProvider } from '@polprog/native-ui';

- <ThemeProvider>
+ <NativeUIProvider config={{
+   colorMode: themeMode,
+   preset: preset,
+   fontColor: fontColor,
+   highContrast: highContrast,
+   reduceAnimations: reduceAnimations,
+   customAccent: globalAccent,
+ }}>
    <App />
- </ThemeProvider>
+ </NativeUIProvider>
```

### 3. Replace SettingsRow and SettingsSwitchRow

Both exist here under the same names, with the same basic props:

```diff
- import { SettingsRow, SettingsSwitchRow } from '@shared/ui';
+ import { SettingsRow, SettingsSwitchRow } from '@polprog/native-ui';
```

### 4. Replace LoadingScreen → Spinner

```diff
- import { LoadingScreen } from '@shared/ui';
+ import { Spinner } from '@polprog/native-ui';

- <LoadingScreen label="Loading..." />
+ <Spinner label="Loading..." />
```

### 5. Configure haptics

```ts fragment
/* In the entry point of the app; `haptics` is the module you already have. */
import { configureHaptics } from '@polprog/native-ui';
import { haptics } from './utils/haptics';

configureHaptics(haptics);
```

---

## Folder Structure

```
packages/native-ui/
├── src/
│   ├── tokens/      # Colors, spacing, type scales, per-component tokens
│   ├── theme/       # NativeUIProvider, hooks, labels, locales
│   ├── primitives/  # Box, Stack, Text, Heading, ...
│   ├── components/  # One file per component, its parts in a folder beside it
│   ├── modules/     # Optional features with their own entry point, such as /forms
│   ├── hooks/       # Focus ring, keyboard lift, text field, ...
│   ├── utils/       # Haptics, number parsing, accessibility helpers
│   └── index.ts     # Root entry
├── __tests__/       # Jest: a DOM project and one on the real React Native renderer
├── stories/         # Storybook stories and the examples they show
└── docs/            # ARCHITECTURE.md
```

[ARCHITECTURE.md](./docs/ARCHITECTURE.md) explains the layers,
[CONTRIBUTING.md](./CONTRIBUTING.md) how to change them. Releases are published
by CI from [changesets](https://github.com/changesets/changesets).

## Out of scope

| Not included              | Why                                                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------------------------ |
| Tab navigator             | Screens, swipe gestures and lazy mounting belong to the navigation library; `Tabs` is the tab row only |
| Brand icons and wordmarks | Branding assets belong in the app; `HeaderBar.renderTitle` takes yours                                 |

---

## License

[MIT](./LICENSE) © [POLPROG](https://polprog.pl/)
