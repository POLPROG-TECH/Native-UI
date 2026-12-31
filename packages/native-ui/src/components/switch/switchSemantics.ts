import type { AccessibilityProps } from 'react-native';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { isWeb } from '../../utils/platform';

interface SwitchDescription {
  name: string | undefined;
  value: boolean;
  disabled: boolean;
}

interface SwitchRowDescription extends SwitchDescription {
  onControlChange: (value: boolean) => void;
}

/** A browser click on the control also reaches the row, which already reports it. */
const ignoreControlChange = () => undefined;

/**
 * React Native Web renders a real `<input role="switch">`, so a second role on
 * its wrapper would announce two switches.
 */
export function switchControlSemantics(description: SwitchDescription): AccessibilityProps {
  const { name, value, disabled } = description;

  if (isWeb()) {
    return { accessibilityLabel: name };
  }

  return {
    accessibilityLabel: name,
    ...accessibilityStateProps('switch', { checked: value, disabled }),
  };
}

/**
 * On iOS and Android the whole row is the switch. In a browser the control
 * stays the switch, because it handles Space and focus, and the row is only a
 * larger click target.
 */
export function switchRowSemantics(description: SwitchRowDescription) {
  const { name, value, disabled, onControlChange } = description;

  if (isWeb()) {
    return {
      row: { tabIndex: -1 } as const,
      control: { accessibilityLabel: name },
      onControlChange: ignoreControlChange,
    };
  }

  return {
    row: {
      accessibilityLabel: name,
      ...accessibilityStateProps('switch', { checked: value, disabled }),
    },
    control: { ...hiddenFromAccessibility, accessible: false },
    onControlChange,
  };
}
