import { createContext, useContext } from 'react';
import { useTheme } from '../../theme';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { CHOICE_ROLE } from '../selection/choiceRole';
import { OptionPicker } from './OptionPicker';
import { OptionSheet } from './OptionSheet';
import type { SelectProps } from './types';
import type { SelectState } from './useSelectState';

type SelectOptionSheetProps<T extends string> = SelectProps<T> & { state: SelectState<T> };

/**
 * A sheet on its way out keeps its last content. The choice reaches the list
 * past that, so the option just tapped is the marked one while the sheet leaves.
 */
const ChoiceContext = createContext<ReadonlyArray<string>>([]);

function ChoicePicker<T extends string>({ state, ...props }: SelectOptionSheetProps<T>) {
  const chosen = useContext(ChoiceContext);

  return (
    <OptionPicker
      {...props}
      selectedValues={chosen}
      optionRole={CHOICE_ROLE.radio}
      onSelect={state.select}
    />
  );
}

export function SelectOptionSheet<T extends string>(props: SelectOptionSheetProps<T>) {
  const { state, testID } = props;
  const theme = useTheme();

  return (
    <ChoiceContext.Provider value={state.selectedValues}>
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
        <ChoicePicker {...props} />
      </OptionSheet>
    </ChoiceContext.Provider>
  );
}
