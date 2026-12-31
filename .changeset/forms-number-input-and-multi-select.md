---
'@polprog/native-ui': minor
---

Forms, `NumberInput`, `MultiSelect` and search in `Select`, with fixes for Android dialogs, dates and accessibility. No import, prop name or default value was removed or renamed.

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
