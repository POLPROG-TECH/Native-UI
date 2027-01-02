import { useCallback, useMemo, useState } from 'react';
import type { SelectOption, SelectProps } from './types';
import { useSelectedOptions } from './useSelectedOptions';

type SelectStateInput<T extends string> = Pick<
  SelectProps<T>,
  'value' | 'options' | 'selectedOption' | 'onChange' | 'disabled' | 'onSearch' | 'onEndReached'
>;

export interface SheetState {
  isOpen: boolean;
  /** How many times the sheet was opened; a `key` that gives each opening a fresh state. */
  openings: number;
  open: () => void;
  close: () => void;
}

export interface SelectState<T extends string> extends SheetState {
  selectedValues: ReadonlyArray<T>;
  selectedOption: SelectOption<T> | undefined;
  select: (option: SelectOption<T>) => void;
}

export function useSheetState(disabled: boolean | undefined): SheetState {
  const [isOpen, setIsOpen] = useState(false);
  const [openings, setOpenings] = useState(0);

  const open = useCallback(() => {
    if (!disabled) {
      setIsOpen(true);
      setOpenings((count) => count + 1);
    }
  }, [disabled]);

  const close = useCallback(() => setIsOpen(false), []);

  return { isOpen, openings, open, close };
}

export function useSelectState<T extends string>(props: SelectStateInput<T>): SelectState<T> {
  const { value, options, onChange } = props;
  const sheet = useSheetState(props.disabled);
  const { close } = sheet;
  const selectedValues = useMemo(() => (value == null ? [] : [value]), [value]);
  const described = useMemo(
    () => (props.selectedOption ? [props.selectedOption] : undefined),
    [props.selectedOption],
  );
  const [selectedOption] = useSelectedOptions({
    values: selectedValues,
    options,
    described,
    source: props,
  });

  const select = useCallback(
    (option: SelectOption<T>) => {
      onChange?.(option.value);
      close();
    },
    [onChange, close],
  );

  return { ...sheet, selectedValues, selectedOption, select };
}
