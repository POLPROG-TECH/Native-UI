import {
  EmptyState,
  HeaderBar,
  ListItem,
  ScreenContainer,
  SearchBar,
  useTheme,
} from '@polprog/native-ui';
import { useState } from 'react';
import { FlatList } from 'react-native';
import { useAndroidBack } from '../products/shared/useAndroidBack';
import { EXAMPLE_GROUPS, type ExampleGroup } from './exampleGroups';

interface ExampleListScreenProps {
  onOpen: (group: ExampleGroup) => void;
  onBack: () => void;
}

const nameOf = ({ name }: ExampleGroup) => name;

function matching(query: string): ReadonlyArray<ExampleGroup> {
  const wanted = query.trim().toLowerCase();

  return EXAMPLE_GROUPS.filter(({ name }) => name.toLowerCase().includes(wanted));
}

function countText(count: number): string {
  return count === 1 ? '1 example' : `${count} examples`;
}

export function ExampleListScreen({ onOpen, onBack }: ExampleListScreenProps) {
  const { spacing } = useTheme();
  const [query, setQuery] = useState('');

  useAndroidBack(onBack);

  return (
    <ScreenContainer edges={['top', 'bottom']} testID="examples">
      <HeaderBar title="All components" onBack={onBack} backTestID="examples-back" />
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search"
        accessibilityLabel="Search components"
        testID="examples-search"
      />
      <FlatList
        data={matching(query)}
        keyExtractor={nameOf}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingVertical: spacing.md }}
        ListEmptyComponent={<EmptyState title="No such component" />}
        renderItem={({ item }) => (
          <ListItem
            title={item.name}
            subtitle={countText(item.examples.length)}
            onPress={() => onOpen(item)}
            testID={`example-${item.name}`}
          />
        )}
      />
    </ScreenContainer>
  );
}
