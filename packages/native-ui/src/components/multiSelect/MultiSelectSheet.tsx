import { Text } from 'react-native';
import { useTheme } from '../../theme';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { OptionPicker } from '../select/OptionPicker';
import { OptionSheet } from '../select/OptionSheet';
import { CHOICE_ROLE } from '../selection/choiceRole';
import { MULTI_SELECT_COMMIT, type MultiSelectProps } from './types';
import type { SelectOption } from '../select/types';
import { useSelectionDraft, type SelectionDraft } from './useSelectionDraft';

type MultiSelectSheetProps<T extends string> = MultiSelectProps<T> & {
  visible: boolean;
  selected: ReadonlyArray<SelectOption<T>>;
  onClose: () => void;
};

function LimitNote({ max }: { max: number }) {
  const theme = useTheme();
  const tokens = theme.components.select;

  return (
    <Text
      accessibilityLiveRegion="polite"
      style={[
        theme.typography.caption,
        {
          color: theme.colors.textSecondary,
          paddingHorizontal: tokens.optionPaddingHorizontal,
          paddingBottom: tokens.searchPaddingBottom,
        },
      ]}
    >
      {theme.labels.selectionLimit(max)}
    </Text>
  );
}

function ClearButton<T extends string>({ draft }: { draft: SelectionDraft<T> }) {
  const { labels } = useTheme();

  return (
    <Button
      title={labels.clear}
      variant="ghost"
      size="sm"
      onPress={draft.clear}
      disabled={draft.values.length === 0}
    />
  );
}

function SheetActions<T extends string>(
  props: MultiSelectSheetProps<T> & { onConfirm: () => void },
) {
  const { labels } = useTheme();
  const confirm = (
    <Button title={props.confirmLabel ?? labels.confirm} onPress={props.onConfirm} fullWidth />
  );

  if (props.commitOn === MULTI_SELECT_COMMIT.change) {
    return <BottomSheet.Footer layout="stacked">{confirm}</BottomSheet.Footer>;
  }

  return (
    <BottomSheet.Footer layout="fill">
      <Button
        title={props.cancelLabel ?? labels.cancel}
        variant="secondary"
        onPress={props.onClose}
        fullWidth
      />
      {confirm}
    </BottomSheet.Footer>
  );
}

export function MultiSelectSheet<T extends string>(props: MultiSelectSheetProps<T>) {
  const { onClose, maxSelected, testID } = props;
  const draft = useSelectionDraft(props);

  const handleConfirm = () => {
    draft.confirm();
    onClose();
  };

  return (
    <OptionSheet
      visible={props.visible}
      onClose={onClose}
      title={props.label}
      headerAction={<ClearButton draft={draft} />}
      closeAccessibilityLabel={props.closeAccessibilityLabel}
      testID={testID}
      footer={<SheetActions {...props} onConfirm={handleConfirm} />}
    >
      {maxSelected !== undefined && <LimitNote max={maxSelected} />}
      <OptionPicker
        {...props}
        selectedValues={draft.values}
        optionRole={CHOICE_ROLE.checkbox}
        isFull={draft.isFull}
        onSelect={draft.toggle}
      />
    </OptionSheet>
  );
}
