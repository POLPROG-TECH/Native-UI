<p align="center">
  <img alt="native-ui" src="docs/assets/logo-full.svg" width="520">
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@polprog/native-ui"><img src="https://img.shields.io/npm/v/@polprog/native-ui.svg?style=flat-square&color=0A84FF" alt="npm version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-6366f1?style=flat-square" alt="License: MIT"></a>
  <a href="https://polprog-tech.github.io/Native-UI/stats.json"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fpolprog-tech.github.io%2FNative-UI%2Fstats.json&query=%24.tests.passed&label=tests&suffix=%20passed&color=22c55e&style=flat-square&logo=jest&logoColor=white" alt="Passing tests, read from the published stats.json"></a>
  <a href="https://github.com/polprog-tech/native-ui/actions"><img src="https://img.shields.io/github/actions/workflow/status/polprog-tech/native-ui/ci.yml?branch=main&style=flat-square" alt="CI"></a>
  <a href="https://polprog-tech.github.io/Native-UI"><img src="https://img.shields.io/badge/Storybook-ff4785?style=flat-square&logo=storybook&logoColor=white" alt="Storybook"></a>
  <img src="https://img.shields.io/badge/React%20Native-0.84%2B-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React Native 0.84+">
</p>

<p align="center">
  <b>Production-grade React Native design system with native-feeling components on iOS and Android.</b><br>
  <sub>Design tokens . Primitives . 50+ components . Dark mode . A11y-first . Zero-config theming</sub>
</p>

<p align="center">
  <a href="#what-is-native-ui">About</a> .
  <a href="#quick-start">Quick Start</a> .
  <a href="#components">Components</a> .
  <a href="#theming">Theming</a> .
  <a href="#storybook">Storybook</a> .
  <a href="#development">Development</a> .
  <a href="#license">License</a>
</p>

<p align="center">
  <a href="https://buymeacoffee.com/polprog"><img src="https://img.shields.io/badge/Support%20this%20project-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black" alt="Support this project"></a>
</p>

---

## What is native-ui?

`@polprog/native-ui` is a production-grade React Native component library and
design system. Components are tuned to the platform defaults of iOS and Android
so that any app built on top gets a native look and feel out of the box.

| Area           | What you get                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tokens**     | Colours (light + dark + high-contrast), two type densities, spacing, radius, elevation, motion, per-component tokens                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Primitives** | `Box`, `VStack`, `HStack`, `Text`, `Heading`, `Divider`, `PressableScale`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Components** | Actions (Button, IconButton, ActionTile), form controls (Input, TextArea, Select, Checkbox, Radio, Switch, Chip, SearchBar, SegmentedControl, Slider, Stepper, PinInput, date pickers), feedback (Banner, Toast, Tooltip, Spinner, Skeleton, ProgressBar, EmptyState), overlays (Modal, BottomSheet, ActionSheet, Popover, Menu, InputPrompt), navigation and layout (HeaderBar, BottomTabBar, Tabs, Accordion, sections), lists (ListItem, SwipeableRow, AnimatedList, ReorderableList). The full list is in the [package README](packages/native-ui/README.md#component-reference). |
| **Modules**    | Optional, with an import of their own: forms (`@polprog/native-ui/forms`) with validation, Zod and React Hook Form, and gestures on the UI thread (`@polprog/native-ui/gesture-handler`)                                                                                                                                                                                                                                                                                                                                                                                              |
| **Theming**    | `NativeUIProvider`, colour presets, system dark mode, font-size tiers, translations (EN, PL, ES, DE, AR), runtime config                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Platforms**  | iOS and Android (React Native 0.84+). Web through `react-native-web` is used for the Storybook preview.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Output**     | ESM + CJS + `.d.ts`, tree-shakeable, zero runtime dependencies beyond peers                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

## Quick Start

React Native CLI (React Native 0.87 or later):

```bash
npm install @polprog/native-ui react-native-reanimated react-native-worklets react-native-safe-area-context
```

Then add `react-native-worklets/plugin` as the last Babel plugin, run
`pod install` and rebuild the app. With Expo it is one command,
`npx expo install` with the same four packages. The
[package README](packages/native-ui/README.md#installation) has every step,
the versions for React Native 0.84 to 0.86 and the font setup.

`App.tsx`:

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

## Components

Browse the full catalogue with live examples, accessibility notes, and code
snippets in [**Storybook**](https://polprog-tech.github.io/Native-UI).

## Theming

Every component reads from a single theme object resolved by `NativeUIProvider`.
The config is optional:

```tsx
import type { NativeUIConfig } from '@polprog/native-ui';

export const config: NativeUIConfig = {
  theme: 'default', // Aurora, or 'bloom' or 'lumen'
  colorMode: 'system', // 'light' | 'dark' | 'system'
  preset: 'ocean', // accent colors of the chosen theme
  fontSize: 'medium', // 'default' | 'medium' | 'large'
  motion: 'balanced', // 'calm' | 'balanced' | 'lively'
  highContrast: false,
};
```

Read the theme in your own components:

```tsx
import { View } from 'react-native';
import { useTheme } from '@polprog/native-ui';

export function Swatch() {
  const { borderRadius, colors, spacing } = useTheme();

  return (
    <View
      style={{
        backgroundColor: colors.primary,
        borderRadius: borderRadius.md,
        height: spacing.xl,
      }}
    />
  );
}
```

## Storybook

Storybook hosts the full component gallery, interactive controls, and design
token documentation. It auto-deploys to GitHub Pages on every push to `main`.

Live: **<https://polprog-tech.github.io/Native-UI>**

Run locally:

```bash
npm install
npm run storybook
```

## Development

```
Libraries/Native-UI/
├── packages/
│   └── native-ui/              The published library (@polprog/native-ui)
│       ├── src/                Tokens, primitives, components, theme, modules
│       ├── __tests__/          Jest + @testing-library/react-native
│       ├── stories/            Storybook stories (source of truth for docs)
│       └── docs/               ARCHITECTURE.md
├── apps/
│   ├── storybook/              Storybook host app (deploys to GitHub Pages)
│   └── example/                Expo app for checks on iOS and Android
├── .changeset/                 Versioning + changelog automation
└── .github/workflows/          CI, release, deploy-storybook
```

Common tasks:

```bash
npm install                                              # Bootstrap workspace
npm run typecheck --workspace=@polprog/native-ui         # TypeScript strict
npm run lint      --workspace=@polprog/native-ui         # ESLint
npm run test      --workspace=@polprog/native-ui         # Jest
npm run build     --workspace=@polprog/native-ui         # tsup - ESM + CJS + d.ts
npm run storybook                                        # Dev Storybook on :6006
npm run build-storybook                                  # Static build
npm run ios       --workspace=@polprog/example           # Example app on an iOS simulator
```

## Releasing

Releases are automated via [Changesets](https://github.com/changesets/changesets):

```bash
npx changeset   # Describe the change (patch / minor / major) and commit the file with it
```

After the pull request is merged, `release.yml` opens a version pull request.
Merging that one publishes to npm with provenance.

## License

[MIT](LICENSE) (c) [POLPROG](https://polprog.pl/)
