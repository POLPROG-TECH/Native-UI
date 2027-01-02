import { useCallback, useMemo, type ReactElement } from 'react';
import { FlatList, View, useWindowDimensions } from 'react-native';
import { useTheme } from '../../theme';
import type { SelectOption } from './types';
import { CHOICE_ROLE, type ChoiceRole } from '../selection/choiceRole';
import { SelectRow, useSelectRowAppearance } from './SelectRow';
import { selectStyles } from './selectStyles';
import { useOpenAtChoice, useTopOfNewQuery } from './useListPosition';
import { useWhileDialogOpen } from '../dialog/useWhileDialogOpen';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { isWeb } from '../../utils/platform';

export interface SelectOptionListProps<T extends string> {
  options: ReadonlyArray<SelectOption<T>>;
  selectedValues: ReadonlyArray<string>;
  optionRole: ChoiceRole;
  isFull?: boolean;
  onSelect: (option: SelectOption<T>) => void;
  query: string;
  onEndReached?: () => void;
  footer: ReactElement;
  testID?: string;
}

function useOptionLookup<T extends string>(
  options: ReadonlyArray<SelectOption<T>>,
  onSelect: (option: SelectOption<T>) => void,
): (value: string) => void {
  return useCallback(
    (rowValue: string) => {
      const option = options.find((o) => o.value === rowValue);

      if (option) {
        onSelect(option);
      }
    },
    [options, onSelect],
  );
}

function useOptionRenderer<T extends string>(
  props: SelectOptionListProps<T>,
  onRowLayout: ((value: string, height: number) => void) | undefined,
) {
  const { options, selectedValues, optionRole, isFull = false, onSelect } = props;
  const appearance = useSelectRowAppearance();
  const handleRowSelect = useOptionLookup(options, useWhileDialogOpen(onSelect));
  const selected = useMemo(() => new Set<string>(selectedValues), [selectedValues]);

  return useCallback(
    ({ item }: { item: SelectOption<T> }) => {
      const isSelected = selected.has(item.value);

      return (
        <SelectRow
          label={item.label}
          icon={item.icon}
          value={item.value}
          role={optionRole}
          isSelected={isSelected}
          isDisabled={item.disabled === true || (isFull && !isSelected)}
          onSelect={handleRowSelect}
          onMeasure={onRowLayout}
          appearance={appearance}
        />
      );
    },
    [appearance, selected, optionRole, isFull, handleRowSelect, onRowLayout],
  );
}

function OptionSeparator() {
  const theme = useTheme();

  return (
    <View
      {...hiddenFromAccessibility}
      style={[
        selectStyles.separator,
        {
          backgroundColor: theme.colors.divider,
          marginHorizontal: theme.components.select.optionPaddingHorizontal,
        },
      ]}
    />
  );
}

function groupRole(optionRole: ChoiceRole) {
  if (optionRole === CHOICE_ROLE.radio) {
    return { accessibilityRole: 'radiogroup' as const };
  }

  return isWeb() ? { role: 'group' as const } : {};
}

export function SelectOptionList<T extends string>(props: SelectOptionListProps<T>) {
  const { options, optionRole } = props;
  const tokens = useTheme().components.select;
  const maxHeight = useWindowDimensions().height * tokens.listMaxHeightRatio;
  const { placement, onRowLayout } = useOpenAtChoice({ ...props, maxHeight });
  const renderOption = useOptionRenderer(props, onRowLayout);
  const listRef = useTopOfNewQuery(props.query);

  return (
    <FlatList
      ref={listRef}
      testID={props.testID}
      data={options}
      keyExtractor={(item) => item.value}
      style={{ maxHeight }}
      {...groupRole(optionRole)}
      renderItem={renderOption}
      ItemSeparatorComponent={OptionSeparator}
      ListFooterComponent={props.footer}
      {...placement}
      onEndReached={props.onEndReached}
      keyboardShouldPersistTaps="handled"
    />
  );
}
