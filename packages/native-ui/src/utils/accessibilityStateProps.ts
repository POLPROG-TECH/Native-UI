import type { AccessibilityRole, AccessibilityState } from 'react-native';
import { isWeb } from './platform';

const CHOICE_ATTRIBUTE = {
  selected: 'aria-selected',
  checked: 'aria-checked',
  pressed: 'aria-pressed',
} as const;

type ChoiceAttribute = (typeof CHOICE_ATTRIBUTE)[keyof typeof CHOICE_ATTRIBUTE];

export interface WebAriaState {
  'aria-selected'?: boolean;
  'aria-checked'?: boolean | 'mixed';
  'aria-pressed'?: boolean;
  'aria-expanded'?: boolean;
  'aria-busy'?: boolean;
  'aria-disabled'?: boolean;
}

/**
 * ARIA allows `aria-selected` only on tabs and options; a selected radio is
 * `aria-checked` and a selected button is `aria-pressed`.
 */
const ROLE_ATTRIBUTE: Partial<Record<AccessibilityRole, ChoiceAttribute>> = {
  tab: CHOICE_ATTRIBUTE.selected,
  radio: CHOICE_ATTRIBUTE.checked,
  checkbox: CHOICE_ATTRIBUTE.checked,
  switch: CHOICE_ATTRIBUTE.checked,
  button: CHOICE_ATTRIBUTE.pressed,
  togglebutton: CHOICE_ATTRIBUTE.pressed,
};

function choiceState(
  attribute: ChoiceAttribute,
  state: AccessibilityState,
): Pick<WebAriaState, ChoiceAttribute> {
  const chosen = state.checked ?? state.selected;

  if (chosen === undefined) {
    return {};
  }

  if (attribute === CHOICE_ATTRIBUTE.checked) {
    return { 'aria-checked': chosen };
  }

  return { [attribute]: chosen === true };
}

function webAriaState(role: AccessibilityRole, state: AccessibilityState): WebAriaState {
  const attribute = ROLE_ATTRIBUTE[role];

  return {
    ...(attribute ? choiceState(attribute, state) : {}),
    'aria-expanded': state.expanded,
    'aria-busy': state.busy,
    'aria-disabled': state.disabled,
  };
}

/**
 * A browser gets the ARIA attributes that are valid for the role, never
 * `accessibilityState` as well: React Native Web copies it one to one since
 * 0.22, which puts `aria-selected` on a radio, and ignores it before.
 */
export function accessibilityStateProps(role: AccessibilityRole, state: AccessibilityState) {
  const base = { accessibilityRole: role };

  return isWeb()
    ? { ...base, ...webAriaState(role, state) }
    : { ...base, accessibilityState: state };
}
