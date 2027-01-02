const RN_ONLY_PROPS = new Set([
  'accessibilityViewIsModal',
  'onAccessibilityEscape',
  'accessibilityActions',
  'accessibilityHint',
  'onAccessibilityAction',
  'secureTextEntry',
  'caretHidden',
  'textContentType',
  'importantForAutofill',
  'keyboardType',
  'hitSlop',
  'selectionColor',
  'enabled',
  'behavior',
  'collapsable',
  'needsOffscreenAlphaCompositing',
]);

function valueAria(accessibilityValue) {
  if (!accessibilityValue) {
    return {};
  }

  return {
    'aria-valuemin': accessibilityValue.min,
    'aria-valuemax': accessibilityValue.max,
    'aria-valuenow': accessibilityValue.now,
    'aria-valuetext': accessibilityValue.text,
  };
}

function domProps({ testID, nativeID, accessibilityValue, ...props }) {
  const out = valueAria(accessibilityValue);
  for (const key of Object.keys(props)) {
    if (!RN_ONLY_PROPS.has(key)) {
      out[key] = props[key];
    }
  }

  if (nativeID !== undefined) {
    out.id = nativeID;
  }

  if (testID !== undefined) {
    out['data-testid'] = testID;
  }

  return out;
}

function stateAria(accessibilityState, disabled) {
  return {
    'aria-disabled': disabled || accessibilityState?.disabled,
    'aria-checked': accessibilityState?.checked,
    'aria-selected': accessibilityState?.selected,
    'aria-expanded': accessibilityState?.expanded,
    'aria-busy': accessibilityState?.busy,
  };
}

function isHiddenFromAccessibility({
  accessible,
  accessibilityElementsHidden,
  importantForAccessibility,
}) {
  return (
    accessible === false ||
    accessibilityElementsHidden === true ||
    importantForAccessibility === 'no-hide-descendants'
  );
}

module.exports = { domProps, stateAria, isHiddenFromAccessibility };
