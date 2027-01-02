---
'@polprog/native-ui': minor
---

One spring moves every component, toasts stack, rows can be swiped and moved, menus open next to their button, and a theme can be made from one brand color. No import, prop name or type was removed.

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
