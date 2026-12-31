/** React Native Web ignores the two native props, so `aria-hidden` is needed as well. */
export const hiddenFromAccessibility = {
  'aria-hidden': true,
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
} as const;
