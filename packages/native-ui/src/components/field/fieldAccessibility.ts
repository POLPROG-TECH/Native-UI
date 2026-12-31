import { isWeb } from '../../utils/platform';

/** Ids of the texts around a control, stable for the life of the field. */
export interface FieldIds {
  label: string;
  hint: string;
  error: string;
}

export function buildFieldIds(base: string): FieldIds {
  return { label: `${base}-label`, hint: `${base}-hint`, error: `${base}-error` };
}

export interface FieldNameParts {
  label?: string;
  required?: boolean;
  error?: string;
}

export function fieldAccessibleName(
  { label, required, error }: FieldNameParts,
  requiredWord: string,
): string | undefined {
  const requirement = label && required ? requiredWord : undefined;

  return [label, requirement, error].filter(Boolean).join(', ') || undefined;
}

/** iOS and Android have no such group; their users read its label on the way. */
export function fieldGroupProps(name: string | undefined) {
  return isWeb() && name ? { role: 'group' as const, accessibilityLabel: name } : {};
}

/** A button has no value in a browser, so there it becomes part of the name. */
export function fieldButtonAccessibility(name: string | undefined, valueText: string | undefined) {
  if (name === undefined || valueText === undefined) {
    return { accessibilityLabel: name };
  }

  return isWeb()
    ? { accessibilityLabel: `${name}, ${valueText}` }
    : { accessibilityLabel: name, accessibilityValue: { text: valueText } };
}

export function fieldHintProps(hint: string | undefined, hintID: string) {
  if (!hint) {
    return {};
  }

  return isWeb() ? { 'aria-describedby': hintID } : { accessibilityHint: hint };
}

/** How a control without texts of its own takes the hint of the `Field` around it. */
export interface DescribedControlProps {
  /** Explanation that native screen readers add after the name and value. */
  accessibilityHint?: string;
  /** Id of the element that explains the control, for browsers. */
  'aria-describedby'?: string;
}

export function descriptionProps(props: DescribedControlProps): DescribedControlProps {
  return {
    accessibilityHint: props.accessibilityHint,
    'aria-describedby': props['aria-describedby'],
  };
}

export function fieldValidityProps({ required, error }: FieldNameParts) {
  return isWeb() ? { 'aria-invalid': Boolean(error), 'aria-required': Boolean(required) } : {};
}
