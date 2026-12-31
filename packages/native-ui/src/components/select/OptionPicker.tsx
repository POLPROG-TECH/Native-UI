import { View } from 'react-native';
import { useTheme } from '../../theme';
import { SearchBar } from '../SearchBar';
import { OptionListMessage } from './OptionListMessage';
import { SelectOptionList, type SelectOptionListProps } from './SelectOptionList';
import { selectStyles } from './selectStyles';
import { SELECT_STATUS, type SelectSearchProps } from './types';
import { useOptionSearch, type OptionSearch } from './useOptionSearch';

type OptionPickerProps<T extends string> = SelectSearchProps &
  Pick<
    SelectOptionListProps<T>,
    'options' | 'selectedValues' | 'optionRole' | 'isFull' | 'onSelect'
  > & {
    testID?: string;
  };

const NO_DELAY_MS = 0;

function OptionSearchField<T extends string>(
  props: Pick<OptionPickerProps<T>, 'onSearch' | 'searchPlaceholder' | 'testID'> & {
    search: OptionSearch<T>;
  },
) {
  const { search, testID } = props;
  const theme = useTheme();
  const tokens = theme.components.select;

  return (
    <SearchBar
      value={search.query}
      onChangeText={search.setQuery}
      placeholder={props.searchPlaceholder ?? theme.labels.search}
      debounceMs={props.onSearch ? undefined : NO_DELAY_MS}
      style={{
        marginHorizontal: tokens.optionPaddingHorizontal,
        marginBottom: tokens.searchPaddingBottom,
      }}
      testID={testID ? `${testID}-search` : undefined}
    />
  );
}

export function OptionPicker<T extends string>(props: OptionPickerProps<T>) {
  const { status = SELECT_STATUS.ready, testID } = props;
  const search = useOptionSearch(props.options, props);
  const isEmpty = search.matches.length === 0;

  return (
    <View style={selectStyles.picker}>
      {search.isSearchable && <OptionSearchField {...props} search={search} />}
      <SelectOptionList
        options={search.matches}
        selectedValues={props.selectedValues}
        optionRole={props.optionRole}
        isFull={props.isFull}
        onSelect={props.onSelect}
        query={search.query}
        /* The message below the options changes the length of the list, which reports its end again. */
        onEndReached={status === SELECT_STATUS.ready ? props.onEndReached : undefined}
        testID={testID ? `${testID}-list` : undefined}
        footer={<OptionListMessage status={status} isEmpty={isEmpty} onRetry={props.onRetry} />}
      />
    </View>
  );
}
