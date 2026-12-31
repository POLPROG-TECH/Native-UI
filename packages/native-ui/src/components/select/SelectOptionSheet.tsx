import { useTheme } from '../../theme';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { CHOICE_ROLE } from '../selection/choiceRole';
import { OptionPicker } from './OptionPicker';
import { OptionSheet } from './OptionSheet';
import type { SelectProps } from './types';
import type { SelectState } from './useSelectState';

type SelectOptionSheetProps<T extends string> = SelectProps<T> & { state: SelectState<T> };

export function SelectOptionSheet<T extends string>(props: SelectOptionSheetProps<T>) {
  const { state, testID } = props;
  const theme = useTheme();

  return (
    <OptionSheet
      visible={state.isOpen}
      onClose={state.close}
      title={props.label}
      closeAccessibilityLabel={props.closeAccessibilityLabel}
      testID={testID}
      footer={
        <BottomSheet.Footer layout="stacked">
          <Button
            title={props.cancelLabel ?? theme.labels.cancel}
            variant="secondary"
            onPress={state.close}
            fullWidth
          />
        </BottomSheet.Footer>
      }
    >
      <OptionPicker
        {...props}
        selectedValues={state.selectedValues}
        optionRole={CHOICE_ROLE.radio}
        onSelect={state.select}
      />
    </OptionSheet>
  );
}
