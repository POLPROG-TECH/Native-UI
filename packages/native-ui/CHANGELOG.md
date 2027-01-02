# @polprog/native-ui

## 2.3.0

### Minor Changes

- 3e3079a: One spring moves every component, toasts stack, rows can be swiped and moved, menus open next to their button, and a theme can be made from one brand color. No import, prop name or type was removed.
  
  **New**
  
  - `motion` in the config of `NativeUIProvider`: `'calm'`, `'balanced'` or `'lively'`, or `{ preset, speed, bounce }` with one bounce for all moves or one for each kind. `useTheme().motion` and `springOf` give your own components the same spring.
  - `theme: 'lumen'`: cool neutrals, layered shadows, the system font and the accents `cobalt`, `jade`, `ember`, `orchid` and `graphite`.
  - `brandTheme` makes a whole light and dark theme from one brand color, with guaranteed text contrast, and `inspectBrand` tells tools what it changed. The new color token `primaryControl` is the accent for parts of controls.
  - `Popover` shows any content in a card next to its button. `Menu` shows actions with sections, check marks and full keyboard support, also as a context menu on long press or right click.
  - `BottomSheet` takes `snapPoints`, `snapIndex`, `defaultSnapIndex` and `onSnapChange`. With `BottomSheet.ScrollView` one drag opens the sheet and then scrolls its content.
  - `SwipeableRow` shows actions behind a row, and a long swipe runs the outermost one. `AnimatedList` makes room when a row comes, leaves or moves. `ReorderableList` adds a handle for a finger, arrow keys and screen readers.
  - Entry point `@polprog/native-ui/gesture-handler`: `configureGestures(gestureHandler)` lets every draggable component follow the finger on the UI thread. `react-native-gesture-handler` is an optional peer, and without it all gestures work as before.
  - `configureHaptics` takes `selection`, a light tick for each step of a sheet, a slider, a swipe or a moved row.
  - `Toast` stacks new messages in front of older ones. The stack opens on a tap, under the mouse and with keyboard focus. A swipe towards the edge dismisses a toast, and its time stands still while the user reads or the app is in the background.
  - `toast` and `useToast()` have `success`, `error`, `warning`, `info`, `dismiss` and `promise`. `show` returns an id, and showing the same `id` again changes the toast in place. Messages take `id`, `description`, `loading` and `dismissible`; `Toast` takes `maxVisible`, `expanded`, `swipeToDismiss` and `defaultDuration`.
  - All controls, dialogs and indicators have motion that can be interrupted. Sheets, toasts, `Slider` and `SegmentedControl` follow the finger and carry its speed on.
  - `Slider` takes `showValue`, which shows the value above the thumb.
  - `Button` and `IconButton` take `aria-expanded` and `aria-haspopup`.
  - `components.switch.appearance` chooses between the switch of the system and the one of the library. `components.progressBar.track` and `components.slider.track` take `'soft'`, `components.button.sheenOpacity` puts light on the edge of filled buttons, `components.skeleton.animation` is `'sweep'` or `'pulse'`, and every new time and distance is a token.
  
  **Check when you update**
  
  - A second toast no longer replaces the first. `<Toast maxVisible={1} />` shows only the newest one, and an older one comes back if it still has time left.
  - What closes stays mounted until it has left: a `BottomSheet`, `Modal` and `InputPrompt` on Android and web, and a toast, a `Tooltip` and the content of an `Accordion` everywhere. Tests that expect them to be gone at once can set `reduceAnimations: true`.
  - On Android and web `Switch` is drawn by the library. `components: { switch: { appearance: 'platform' } }` brings the one of the system back.
  - `Banner` and `Toast` have a tinted card or an icon instead of the bar along their edge. `components.banner.accentWidth` and `components.toast.accentBorderWidth` bring the bar back.
  - Under a mouse a `Tooltip` waits 300 ms (`hoverDelayMs`).
  - A `Slider` without a `step` tells screen readers a value rounded to a hundredth of its range instead of a long fraction.
  - A `NativeUILabels` object written by hand needs the new keys `resizeSheet`, `reorder`, `moveUp`, `moveDown` and `movedTo`. The label packs have them.
  - `ConfettiOverlay` shoots from the bottom corners. `components: { confetti: { origin: 'top' } }` lets it rain again. Ten of its tokens, such as `fallDurationMs` and `spawnOffset`, have no effect any more and are deprecated.
  
  **Fixed**
  
  - A closed `BottomSheet` slides out on Android and web instead of disappearing, and on Android it no longer jumps down before it slides in. On iOS a swipe moves it out first.
  - A swipe on the handle of a `BottomSheet` did nothing on phones. It now closes the sheet, and so does a swipe on `BottomSheet.Header`. `swipeToDismiss={false}` turns both off.
  - In a browser that runs from right to left, the thumb of `Slider` stood on the wrong side of its fill, and arrows pointed the wrong way.
  - `MarqueeText` cut the end of its text in a browser.
  - On Android a text field inside `KeyboardLiftedFooter` lost the focus as soon as the keyboard opened.
  - With TalkBack a finger finds `Slider`, `Checkbox`, `MarqueeText`, a loading `Button` and the active tab of `BottomTabBar` wherever it touches them.
  - The icon and the action of a `Toast` reach the contrast of the theme on every look.
  - The source maps no longer hold a second copy of the sources, so the package does not grow with the new parts.
  - In a browser a toast with an action stayed until someone pressed it, and other toasts stayed longer than their `duration`.
  - In a browser the focus goes back to the button that opened an `ActionSheet` also after a second dialog, and a click no longer leaves a `Tooltip` open.
  - Animations work on web when the bundler does not run the Babel plugin of Worklets.

## 2.2.0

### Minor Changes

- 25d95a4: Forms, `NumberInput`, `MultiSelect` and search in `Select`, with fixes for Android dialogs, dates and accessibility. No import, prop name or default value was removed or renamed.
  
  **New**
  
  - Entry point `@polprog/native-ui/forms`: `useForm` with sync and async validation, field and form errors, focus on the first invalid field and a submit that cannot run twice at once. It has bindings for the controls of the library, `schemaValidator` for Zod or any Standard Schema and `fromController` for React Hook Form. The package depends on neither.
  - `NumberInput` reads and writes numbers the way the locale does and reports exact decimal strings. Text that is not an acceptable number becomes `INVALID_NUMBER` and is never rounded or clamped. `decimalToMinorUnits`, `minorUnitsToDecimal` and `formatDecimal` help with money.
  - `MultiSelect` chooses several options in a sheet, with search, a limit (`maxSelected`) and one change on confirm or a change with every tap (`commitOn`).
  - `Select` takes `searchable` to filter options on the device, or `onSearch` with `status`, `onRetry` and `onEndReached` to search in your app. Long lists render only the visible rows and open at the selected option. Options can be `disabled`, and `selectedOption` names a value missing from the results.
  - `Field` puts a label, a hint and an error around a control that has none, and `FieldHint` shows help text. Text fields, `Select` and date fields take a `hint`; `Slider`, `Stepper`, `SegmentedControl` and `PinInput` take `accessibilityHint` and `aria-describedby`.
  - `PinInput` takes a `purpose`. With `purpose="pin"` the system does not offer SMS codes or saved passwords.
  - `Switch` and `BottomSheet` take an `accessibilityLabel`. `Select.Option`, `ListSwitchItem` and `SettingsSwitchRow` take `disabled`.
  
  **Check when you update**
  
  - A `NativeUILabels` object written by hand needs the new keys `search`, `noResults`, `selectedCount`, `selectionLimit`, `numberInvalid`, `numberTooSmall`, `numberTooLarge` and `numberTooPrecise`. The label packs have them, and `NativeUIConfig.labels` stays partial.
  - Tests that match exact accessible names may need an update. `Stepper` buttons say what they change ("Increase, Guests"), `ListItem` includes its subtitle and value, `BottomTabBar` its badge and `StatTile` its number. Fields announce that they are required, and pickers announce the chosen value.
  - Roles changed too. Titles of sections are headings, and on web headings have levels instead of all being `h1`. `Modal`, `BottomSheet`, `ActionSheet`, `InputPrompt` and the list of `Select` are named dialogs on web. `Skeleton` is hidden from screen readers unless it has an `accessibilityLabel`.
  - `TextArea` shows as many lines as `lines` says, which makes it 26 points higher in the default theme: `lines={3}` is now about as high as `lines={4}` was.
  - `Skeleton` uses the more visible `border` color. On Android `systemFontFamilies` draws the weights 500 and 600 in the medium face, and an `outline` or `ghost` `Button` has no `glow`, which used to fill it with gray. With an Arabic, Persian or Urdu `locale` the type scale has no letter spacing.
  - `DatePickerInput` with neither a value nor a `placeholder` shows `labels.selectPlaceholder` instead of today's date. `parseDecimalInput` rejects `0x10`, `1e5` and `Infinity`.
  - A hand-written mock of Reanimated needs `get()` and `set()` on animated values. A mock of the native date picker has to call `onValueChange(event, date)` and `onDismiss()`.
  
  **Fixed**
  
  - Dates: on Android, cancelling the time step of `mode="datetime"` saved the day at midnight, and an open dialog jumped back whenever the form rendered. Times between 02:00 and 03:00 were shown an hour later on the day clocks go forward. On iOS, closing the compact picker without a choice reported a change.
  - Android keyboard: `BottomSheet`, `Modal`, `InputPrompt` and the list of `Select` stay above it with edge-to-edge. `InputPrompt` opens it, starts empty after the app closed it and submits once on a double tap.
  - `PinInput` can be reached with TalkBack, accepts pasted codes with spaces or hyphens and digits of other scripts, and calls `onComplete` once per completed code.
  - `Slider` and `Stepper` keep the precision of small steps and fractions. `Slider` counts its steps from `minimumValue`.
  - `Countdown` never skips a second and calls `onExpire` once. `Toast` closes before it runs its action. `Tabs` with `scrollable` brings the selected tab into view. A `Switch` with a label no longer reports each click twice on web.
  - Long texts and large system fonts no longer push icons, values or dialog buttons off the edge. `ActionSheet` and `InputPrompt` scroll when they do not fit, and `Tooltip` opens next to its element on phones.
  - Right-to-left layouts: chevrons point the right way, the check mark keeps its shape and `PinInput` shows its digits from left to right.
  - `ErrorBoundary` handles thrown values that are not an `Error` and no longer loops on changing `resetKeys`. `Avatar` falls back to initials when its image fails. `ConfettiOverlay` always unmounts. `ScreenContainer` keeps the state of its children when a tablet rotates.
  - Accessibility: focus rings are no longer cut off, the clear buttons of `SearchBar` and `DatePickerInput` are easier to reach, `Tooltip` closes with Escape, `Modal` and `InputPrompt` respect `reduceAnimations`, and icons in the error tone reach 3:1 in the dark Aurora theme.
  - TypeScript: React Native apps read the built typings, so strict compiler flags no longer report errors inside the library. A library that re-exports `Select`, `Modal` or `BottomSheet` can emit its declarations.
  - The source maps of the CommonJS files name files of the package instead of paths of the machine that built it.

## 2.1.0

### Minor Changes

- 1984798: New components, ready-made translations and a stricter package.
  
  - New components: `Banner` (inline info, success, warning or error message with an action and a close button), `Accordion` (collapsible section, controlled or uncontrolled), `Tabs` (tab row with a selection indicator, optionally scrollable), `Slider` (draggable value, adjustable by screen readers), `Stepper` (decrease and increase buttons around a number), `PinInput` (one-time code or PIN in separate cells with SMS autofill), `Tooltip` (hint on hover, focus or long press) and `ActionSheet` (menu of actions in a bottom sheet). Each reads its dimensions from `theme.components.<name>`.
  - Label packs: `plLabels`, `esLabels`, `deLabels` and `arLabels` translate every string the library renders. Pass one as `config.labels`.
  - New label keys: `dismiss`, `increase`, `decrease` and `pinProgress`.
  - Web accessibility: checked, selected, expanded, busy and disabled state now reaches the browser. React Native Web ignores `accessibilityState`, so on web every control also writes the ARIA attribute that is valid for its role (`aria-selected` on tabs, `aria-checked` on radios, checkboxes and switches, `aria-pressed` on chips, `aria-expanded` on Select and Accordion). `Slider`, `ProgressBar` and `PaginationDots` write `aria-value*`. Native announcements are unchanged.
  - `Slider` takes keyboard focus on web and answers to the arrow, Home and End keys.
  - `Tooltip` flips to the other side when the requested one has no room and slides sideways to stay inside the window (`components.tooltip.edgeInset`).
  - Fixed: the switch inside `ListSwitchItem` and `SettingsSwitchRow` had no accessible name; it is now named by the row's label and subtitle.
  - Fixed: the wildcard subpaths no longer reach internal files (`@polprog/native-ui/components/button/...`). They never resolved outside Metro; now they are closed everywhere.
  - `ColorToken`, the type of the `bg` prop of `Box`, `VStack` and `HStack`, is exported (declaration builds of apps that re-export those props could fail with TS2742).
  - Fixed: the subpath exports (`/components/*`, `/primitives/*`, `/tokens`, `/theme`) now have the same `react-native` condition as the root entry. Before, Metro loaded the root from `src` and the subpaths from `dist`, so an app that mixed them got two copies of the theme context and `useTheme` threw inside a provider.
  - ESM and CJS consumers now each get their own type declarations (`.d.mts` and `.d.ts`); the package declares `"type": "commonjs"`.
  - Peer ranges start at versions that can actually be installed together with React Native 0.84: `react` 19.2.3 (what React Native 0.84 requires) and `react-native-reanimated` 4.2.3 (the first release that supports it). CI type-checks the library against these minimums. `engines.node` follows React Native 0.84: 20.19.4 or newer.

## 2.0.0

### Major Changes

- 9dee895: Accessibility, configuration and robustness release. Breaking: see the "Upgrading to 2.0" guide in Storybook for every change that needs code edits.
  
  - Removed (deprecated since 1.x): `useThemeColors` (use `useColors`), Button `variant="destructive"` (use `danger`), typography `amount` / `amountLarge` / `amountSmall` (use `mono*`), Card `longPressHint` (use `accessibilityHint`), Select `selectedValue` / `onValueChange` (use `value` / `onChange`), unused Select tokens (`titlePadding*`, `cancelPaddingVertical`, `cancelMarginTop`, `minBottomPadding`).
  - Peer ranges now start at verified versions: React 19, React Native 0.84, Reanimated 4 (required), Safe Area Context 5, DateTimePicker 9.
  - `usePressableScale` always uses Reanimated; its result no longer has `isReanimated` and `animatedStyle` is a Reanimated animated style.
  - Color: new `onPrimary`, `onSuccess`, `onWarning`, `onError`, `onInfo` tokens computed with WCAG contrast (`minTextContrast`, default 4.5). Light-mode primary buttons now use dark text where white was unreadable (1.7:1 on the default green). `textInverse` is an alias of `onPrimary`. The default light `error` is now `#DC2626` (white on the old `#EF4444` was 3.8:1). `getContrastText` uses WCAG luminance. New helpers: `contrastRatio`, `resolveOnColor`, `withAlpha`.
  - Config: `labels` + `locale` localise every string the library renders (`useLabels`); `spacing`, `borderRadius` and `components` override global scales and per-component tokens (`theme.components`). The spacing scale gains `smPlus` (12) and `mdPlus` (20).
  - Toast: the action button is reachable by screen readers, iOS announces messages, auto-dismiss is extended (or paused for actionable toasts) while a screen reader runs, `announce` and `defaultDuration` options.
  - Modal / BottomSheet: VoiceOver escape gesture closes them; BottomSheet adds drag-to-dismiss, keyboard avoidance, `Footer layout` (`row` / `fill` / `stacked`), `backgroundColor`.
  - Button: `haptic`, `renderBackground` (gradients), `labelStyle`, `numberOfLines`, `accessibilityHint`, `testID`; reports `busy` and keeps its width while loading.
  - HeaderBar `titleAlign`, `titleStyle`, `backButtonStyle`; EmptyState `size`, node `icon`, `fill`.
  - Every component reads its dimensions from `theme.components.<name>` (badge, checkbox, radio, switch, chip, input, textArea, searchBar, datePicker, card, listItem, listHeader, settingsRow, statTile, bottomTabBar, pressable, and more), accepts `StyleProp` styles and forwards `testID`. Defaults are unchanged.
  - Unicode glyphs (`✕`, `✓`, `›`, `▼`) are replaced by `SystemIcon`, which renders identically on iOS and Android and mirrors in RTL. Required field labels are announced as "<label>, required".
  - New: `SegmentedControl`, `KeyboardLiftedFooter` / `useKeyboardLift`, `SystemIcon`, `useScreenReaderEnabled`.
  - `parseDecimalInput` handles thousands grouping ("1 234,56", "1.234.567", "1'234.50") and accepts `{ decimalSeparator }`; trailing garbage now returns `NaN` instead of a truncated number.
  - `react-native-reanimated` is now declared as a required peer dependency (it was already imported unconditionally).
  - Readable text colors: new `primaryText`, `successText`, `warningText`, `errorText`, `infoText` tokens, and `textPrimary` / `textSecondary` / `textTertiary` are held to `minTextContrast` on every surface. In the default light theme accent-colored text (ghost and secondary buttons, active tabs, selected chips and options, focus borders) becomes a darker green (`#00E67A` was 1.7:1 on white) and `textTertiary` gets darker; dark-mode tertiary text gets lighter. `<Text>` / `<Heading>` resolve `color="primary"` and feedback keys to the readable variants. The Bloom violet accent moves from `#7c5cff` to `#7658f3` so white labels reach AA. New helpers `ensureReadable` and `textColorOf`.
  - Storybook now runs every story as a Vitest browser test with axe, including color contrast, on every story (`@storybook/addon-vitest`, replacing the test runner).
  - Visual polish: new color tokens `controlTrack`, `controlThumb`, `controlBorder` (3:1 non-text contrast for Switch off tracks, ProgressBar tracks, field and checkbox borders), `surfaceSelected` (SegmentedControl thumb, visible in dark mode), `inverseSurface` / `onInverseSurface` / `inversePrimaryText` (toasts now use the inverse surface by default, `components.toast.appearance: 'surface'` restores the old card). `textSecondary` is kept a visible step above `textTertiary`.
  - BottomTabBar shows an animated pill behind the active icon (`components.bottomTabBar.indicator`). Sheets cap at `components.bottomSheet.maxWidth` (640) and center on wide screens. Select's option sheet is now a BottomSheet (handle, drag, VoiceOver escape, separators, Cancel button).
  - Icons: every component accepts the shared `IconSlot` (render function `({ color, size })`, node, or emoji string; `renderIconSlot`). ErrorBoundary uses a drawn alert icon. SystemIcon gains `plus`, `minus`, `search`, `more`.
  - Keyboard focus: themed focus ring (`useFocusRing`, `components.focusRing`) on all pressable controls, shown only for keyboard focus on web.
  - MarqueeText defaults its text to the theme `textPrimary` (it rendered black, unreadable in dark mode); a `style` colour still wins.
  - `withErrorBoundary` names wrapped anonymous components `withErrorBoundary(Component)` (it produced `withErrorBoundary()`).

## 1.7.2

### Patch Changes

- f8861e3: Fix type checking against React Native 0.87 and newer. `Box` and `Stack` no
  longer assign to readonly style properties, and the `ref` of `Input`,
  `TextArea` and `SearchBar` is typed as the `TextInput` instance via
  `ComponentRef<typeof TextInput>`, which matches older React Native versions
  as well. `Input`, `TextArea` and `PressableScale` now declare their exported
  types explicitly, so the published declarations no longer depend on React
  Native internal type names.

## 1.7.1

### Patch Changes

- a9eb0ce: Add the `react-native` condition to the root `exports` entry so Metro resolves
  the TypeScript source instead of the dist bundles. Metro in React Native 0.84
  enables package exports by default, and an `exports` map takes precedence over
  the top-level `react-native` field, so consumers were bundling both dist
  flavours (.mjs and .js) at once and needed per-app `resolveRequest` workarounds.

## 1.7.0

### Minor Changes

- ba99bda: Add the Bloom theme variant and a `theme` config key.

  `NativeUIProvider` now accepts `theme: 'default' | 'bloom' | ThemeVariant`. A theme variant bundles a complete visual identity (colour palette, corner radii, elevation, type density, and default fonts) behind one name and restyles every component. The new **Bloom** variant is a soft, rounded look: violet/pink accents, rounded corners, purple-tinted neutrals, and Outfit + Plus Jakarta Sans typography. The original look ships unchanged as the **Aurora** (`'default'`) variant, so existing apps are unaffected.

  `FontFamilies` gains an optional `display` group so a variant can pair a heading family with a separate body family. New exports: `THEME_VARIANTS`, `defaultThemeVariant`, `bloomThemeVariant`, `resolveThemeVariant`, `defaultColorPalette`, `bloomColorPalette`, `BLOOM_PRESETS`, `bloomFontFamilies`, and the types `ThemeVariant`, `ThemeVariantName`, `ColorPalette`, `TextRamp`, `SemanticRamp`, `NeutralRamp`, `BloomPreset`, `BorderRadiusScale`.

## 1.6.0

### Minor Changes

- 7e2e2a6: Add the `ActionTile` component, a decimal input parser, and a long-value fix for `StatTile`.

  **New components**
  - `ActionTile` - compact tappable tile with a tinted icon chip and a label below, built for quick-action grids on dashboards and home screens. Supports tones (`primary`/`success`/`warning`/`error`/`neutral`), a `disabled` state, `accessibilityLabel` override, debounced press handling and light haptics, matching the other interactive controls.

  **New utilities**
  - `parseDecimalInput` - parses a user-entered number accepting both comma and dot as the decimal separator (European keyboards), returning `NaN` for empty or non-numeric input so callers can validate.

  **Fixes**
  - `StatTile` now renders long values on a single shrink-to-fit line (`numberOfLines={1}`, `adjustsFontSizeToFit`, `minimumFontScale={0.7}`) instead of overflowing.

  **Tests & Storybook**
  - Added unit coverage for `ActionTile` and `parseDecimalInput`, a long-value test for `StatTile`, and an `ActionTile` Storybook page with a quick-actions grid.

## 1.5.0

### Minor Changes

- cfe95b8: Code-quality audit fixes across the component library.

  **Accessibility**
  - `Input` / `TextArea` now append their error message to the accessible label and `TextArea` exposes a `disabled` accessibility state.
  - `Switch` makes the entire label/subtitle row tappable and exposes the subtitle in the accessible name; the inner native switch is hidden from assistive tech when wrapped.
  - `Modal` and `BottomSheet` backdrops are now exposed as a dismiss button (or hidden when non-dismissable), and decorative handles/glyphs in `BottomSheet`, `Select`, `ListItem` and `Checkbox` are hidden from screen readers.

  **API**
  - `Input` and `TextArea` now forward refs to the underlying `TextInput`.
  - `Radio` accepts a `style` prop and triggers light haptics on press, matching `Checkbox`/`Switch`.
  - `Box` now extends `ViewProps`, fixing the previously mistyped `accessibilityRole` and untyped passthrough props.
  - The `selectedValue` / `onValueChange` aliases on `Select` are marked `@deprecated`.

  **Performance**
  - `Button`, `IconButton`, `Switch`, `Checkbox` and `Radio` are wrapped in `React.memo`, with memoized styles and a shared `useDebouncedPress` hook for press handling.
  - `Select` uses `useWindowDimensions` and memoized callbacks instead of inline closures.

  **Types**
  - `elevation` tokens are now strongly typed via the exported `Elevation` type, removing `as ViewStyle` casts throughout the library.

  A new public `useDebouncedPress` hook is exported for consumers.

  **Docs**
  - The Storybook dashboard now documents PhotoToPuzzle, the first production app built on Native-UI, with a production-usage card linking to https://polprog.pl/apps/PhotoToPuzzle/.

## 1.4.0

### Minor Changes

- 6ebdff9: feat(DatePickerInput): Full-featured cross-platform date/time picker
  - Added `mode` prop supporting `date`, `time`, and `datetime` modes
  - Added `disabled`, `placeholder`, `testID`, `icon` props
  - Implemented controlled open/close via `isOpen` / `onOpen` / `onClose`
  - Added `clearable` / `onClear` props for clearing selected value
  - Android datetime mode: two-step picker flow (date → time)
  - iOS: compact native picker with placeholder-first flow support
  - DEV-only console warning when peer dependency is missing
  - Created `DateRangePickerInput` composite component for date range selection
  - Storybook story with playground and multiple variants

## 1.3.1

### Patch Changes

- 223a23c: Code quality sweep: performance, accessibility, and DRY improvements across 10 components.

  **Performance**
  - `ListItem` - wrapped in `React.memo`
  - `Chip` - `handlePress` stabilised with `useCallback`.
  - `SettingsRow` / `SettingsSwitchRow` - merged `iconColorMap` memoised with `useMemo`.
  - `Select` - `SelectRow.onPress` closure replaced with stable `value` + `onSelect` props, eliminating per-option re-renders.
  - `Countdown` - `onExpire` moved to a ref to avoid unnecessary effect re-runs.

  **Accessibility**
  - `Modal` - replaced incorrect `accessibilityRole="alert"` with `accessibilityViewIsModal`.
  - `BottomSheet` / `Select` sheet - replaced hardcoded `paddingBottom: 34` with `useSafeAreaInsets().bottom`.
  - `Select` - replaced hardcoded `maxHeight: 320` with `40%` of window height for better scaling with large text sizes.

  **DRY / Maintainability**
  - Extracted shared `FieldLabel` and `FieldError` components; refactored `Input`, `TextArea`, and `Select` to use them.

## 1.3.0

### Minor Changes

- 58820f9: Component bug fixes, single-responsibility refactors, and a test-coverage push past 90%.

  **Fixes**
  - `SearchBar` - honour parent-driven resets even when the debounce timer is in flight.
  - `BottomTabBar` - hide the badge for `0`, negative, and empty-string counts.
  - `Countdown` - clear the interval the moment the counter expires instead of leaking timers.
  - `BottomSheet` - respect `theme.reduceAnimations` on exit, not only on enter.
  - `Toast` - treat `duration: 0` as sticky rather than collapsing to the default 3 s timeout.
  - `ErrorBoundary` - treat `resetKeys` transitioning between defined and `undefined` (and back) as a reset trigger.

  **Refactor**
  - Extracted helpers, hooks, and subcomponents across `SearchBar`, `BottomTabBar`, `Countdown`, `BottomSheet`, `Toast`, and `ErrorBoundary` for clearer single-responsibility boundaries.

  **Tests & infrastructure**
  - Added suites for `Avatar`, `Skeleton`, `ScreenContainer`, `Modal`, `BottomSheet`, `ConfettiOverlay`, `Select`, `InputPrompt`, `Divider`, `Heading`, `SectionLabel`, `PaginationDots`, `MarqueeText`, `PressableScale`, responsive tokens, `useResponsiveSpacing`, and `ThemeProvider`.
  - Centralised React Native and Reanimated jest mocks, injected `__DEV__` globally.

## 1.2.0

### Minor Changes

- c7ac7bb: Add new components and full unit-test coverage.

  **New components**
  - `BottomTabBar` - iOS-style bottom tab rail with badges, safe-area insets, accessibility roles (`tab`/`tablist`) and `accessibilityState.selected`.
  - `Countdown` - self-ticking countdown with `hms`/`hm`/`ms`/`auto` format variants, `expiredLabel`, `onExpire` callback and `renderLabel` transform.
  - `StatTile` - compact metric tile with `label` / `value` / optional `caption`, supporting tones (`neutral`/`primary`/`success`/`warning`/`error`), sizes (`sm`/`md`/`lg`), `mono` digits and `align`.

  **Tests & infrastructure**
  - Added Jest + React Testing Library coverage for every component that can render in jsdom (Badge, BottomTabBar, Button, Card, Checkbox, Chip, Countdown, EmptyState, ErrorBoundary, HeaderBar, IconButton, Input, ListHeader, ListItem, ListSection, ListSwitchItem, ProgressBar, Radio, SearchBar, Section, SettingsRow, Spinner, StatTile, Switch, TextArea) plus export-shape tests for native-only components (Avatar, BottomSheet, ConfettiOverlay, InputPrompt, Modal, ScreenContainer, Select, Skeleton, Toast).
  - Raised the Jest coverage threshold to 50% across branches, functions, lines and statements (previously 25% for branches/functions).
  - Extended the `react-native` jsdom mock to expose `aria-label` / `aria-selected` / `aria-disabled` on `TouchableOpacity` and `Pressable`, and to suppress `onValueChange` on a disabled `Switch`.

  **Storybook**
  - Added stories for `BottomTabBar`, `Countdown` and `StatTile` with play-tests for interaction flows.
  - Fixed play-tests for `BottomTabBar` (use `role="tab"`) and `IconButton` (honour the 300 ms press debounce, allow `pointer-events: none` clicks on the disabled-state assertion).
  - Enabled MSW integration in the Storybook preview.
  -

## 1.1.0

### Minor Changes

- 1dc6ab5: Added semantic tokens layer, strict TypeScript, ESLint a11y rules, and changesets for automated versioning.

All notable changes to this package will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Releases are managed via [Changesets](https://github.com/changesets/changesets).
To add a changelog entry, run `npx changeset` from the monorepo root.

## 1.0.0 - Stable release

### Added

- Optional `react-native-reanimated` peer dependency: `PressableScale`
  gracefully falls back to an animated `Animated.View` when reanimated
  is not installed.
- `usePressableScale` headless hook for building custom pressables that
  reuse the library's press-scale animation curve.
- `toast` singleton facade so toasts can be triggered from anywhere
  without threading the `useToast` hook through the component tree.
- Monorepo tooling: husky pre-commit + pre-push hooks, lint-staged,
  jest `coverageThreshold`, Changesets-powered release flow.
- `CONTRIBUTING.md`, expanded README theming guide, documented
  tree-shaking and subpath import guarantees.
- Additional unit tests (Badge, Toast facade, `usePressableScale`,
  exports surface) - suite now at 188 tests.

### Changed

- `package.json` declares `"sideEffects": false` and ships per-component
  subpath exports (`@polprog/native-ui/components/Button`, etc.) to
  guarantee tree-shakeability.
- README logo uses the compact Bracket-N logotype with dark-mode variant
  via `<picture>`.

## 0.1.0 - Initial release

### Added

- Complete design system aligned 1:1 with platform-native metrics (platform defaults on Android).
- Typography scale tuned to the iOS system text styles (largeTitle 34/41, headline 17/22,
  body 17/22, footnote 13/18, caption2 11/13) with accurate letter-spacing.
- Primitive components: `Box`, `VStack`, `HStack`, `Text`, `Heading`,
  `Divider`, `PressableScale`.
- Component library: `Button`, `Card`, `Checkbox`, `Chip`, `HeaderBar`,
  `IconButton`, `Input`, `InputPrompt`, `ListItem`, `ListSection`,
  `ListSwitchItem`, `Radio`, `ScreenContainer`, `SearchBar`, `Section`,
  `SettingsRow`, `Select`, `Skeleton`, `Spinner`, `Switch`, `TextArea`,
  `Toast`, `Avatar`.
- Theme engine with `NativeUIProvider`, colour presets, dark/light mode,
  high-contrast mode, font-scale tiers.
- Full ESM + CJS + `.d.ts` output via `tsup`.
- 178 unit tests covering tokens, primitives, components, and exports.
