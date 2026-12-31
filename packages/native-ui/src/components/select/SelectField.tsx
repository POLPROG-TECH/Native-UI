import { useId, type ReactNode } from 'react';
import { useTheme } from '../../theme';
import { FieldFrame } from '../field/FieldFrame';
import { buildFieldIds } from '../field/fieldAccessibility';
import { SelectTriggerButton } from './SelectTriggerButton';
import type { SelectProps } from './types';
import type { SheetState } from './useSelectState';

type SharedFieldProps = Pick<
  SelectProps,
  'label' | 'hint' | 'error' | 'required' | 'disabled' | 'placeholder' | 'containerStyle' | 'testID'
>;

interface SelectFieldProps {
  field: SharedFieldProps;
  sheet: SheetState;
  valueText: string | undefined;
  children: ReactNode;
}

export function SelectField({ field, sheet, valueText, children }: SelectFieldProps) {
  const { label, required, hint, error, containerStyle } = field;
  const { containerMarginBottom } = useTheme().components.select;
  const ids = buildFieldIds(useId());

  return (
    <FieldFrame
      label={label}
      required={required}
      hint={hint}
      error={error}
      ids={ids}
      style={[{ marginBottom: containerMarginBottom }, containerStyle]}
      testID={field.testID}
      overlay={children}
    >
      <SelectTriggerButton field={field} hintID={ids.hint} sheet={sheet} valueText={valueText} />
    </FieldFrame>
  );
}

export function sheetTestID(testID: string | undefined): string | undefined {
  return testID ? `${testID}-sheet` : undefined;
}
