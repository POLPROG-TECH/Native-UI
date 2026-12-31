import { useId, type ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { FieldFrame } from './field/FieldFrame';
import {
  buildFieldIds,
  fieldAccessibleName,
  fieldHintProps,
  fieldValidityProps,
  type DescribedControlProps,
  type FieldIds,
} from './field/fieldAccessibility';

export type { FieldIds };

/** Spread on the control, so screen readers connect it with the texts around it. */
export interface FieldControlProps extends DescribedControlProps {
  /** Label, requirement and error in one phrase. */
  accessibilityLabel: string;
  'aria-invalid'?: boolean;
  'aria-required'?: boolean;
}

export interface FieldProps {
  /** Label above the control, and the start of its accessible name. */
  label: string;
  /** Adds the required marker, and the word to the accessible name. @default false */
  required?: boolean;
  /** Help text below the control. */
  hint?: string;
  /** Error below the hint. */
  error?: string;
  /** Renders the control. Spread `controlProps` on it; `ids` name the texts around it. */
  children: (controlProps: FieldControlProps, ids: FieldIds) => ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Label, hint and error around a control that has none of its own, such as
 * `Slider`, `Stepper`, `PinInput`, `SegmentedControl` or a control of the app. `Input`,
 * `Select` and the other fields already have the same parts built in.
 *
 * @example
 * ```tsx
 * <Field label="Volume" hint="Applies to notifications" error={errors.volume}>
 *   {(controlProps) => (
 *     <Slider {...controlProps} value={volume} onValueChange={setVolume} maximumValue={100} />
 *   )}
 * </Field>
 * ```
 */
export function Field(props: FieldProps) {
  const { label, required, hint, error } = props;
  const theme = useTheme();
  const ids = buildFieldIds(useId());
  const controlProps: FieldControlProps = {
    accessibilityLabel: fieldAccessibleName(props, theme.labels.required) ?? label,
    ...fieldHintProps(hint, ids.hint),
    ...fieldValidityProps(props),
  };

  return (
    <FieldFrame
      label={label}
      required={required}
      hint={hint}
      error={error}
      ids={ids}
      style={[{ marginBottom: theme.components.input.containerMarginBottom }, props.style]}
      testID={props.testID}
    >
      {props.children(controlProps, ids)}
    </FieldFrame>
  );
}
