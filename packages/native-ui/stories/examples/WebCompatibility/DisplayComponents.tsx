import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Chip,
  EmptyState,
  Heading,
  HStack,
  ListItem,
  ProgressBar,
  SearchBar,
  Skeleton,
  Spinner,
  Text,
  VStack,
} from '@polprog/native-ui';

const SectionLabel = ({ children }: { children: string }) => (
  <Text
    variant="caption"
    color="textSecondary"
    style={{
      fontSize: 11,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginTop: 24,
      marginBottom: 8,
    }}
  >
    {children}
  </Text>
);

export function WebCompatibilityDisplayComponents() {
  const [value, setValue] = useState('');
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack spacing="md">
      <Heading level={2}>Display Components</Heading>

      <SectionLabel>Button</SectionLabel>
      <HStack spacing="sm" wrap>
        <Button title="Primary" onPress={() => setLastAction('Primary')} />
        <Button title="Secondary" variant="secondary" onPress={() => setLastAction('Secondary')} />
        <Button title="Ghost" variant="ghost" onPress={() => setLastAction('Ghost')} />
      </HStack>

      <SectionLabel>Card</SectionLabel>
      <Card>
        <Text>Card content renders here</Text>
      </Card>

      <SectionLabel>Chip</SectionLabel>
      <HStack spacing="sm" wrap>
        <Chip label="React Native" />
        <Chip label="TypeScript" />
        <Chip label="Web" />
      </HStack>

      <SectionLabel>Badge</SectionLabel>
      <HStack spacing="sm">
        <Badge label="New" />
        <Badge label="3" variant="info" />
        <Badge label="Error" variant="error" />
      </HStack>

      <SectionLabel>ProgressBar</SectionLabel>
      <ProgressBar progress={0.65} accessibilityLabel="Storage used" />

      <SectionLabel>Skeleton</SectionLabel>
      <Skeleton width={200} height={20} />

      <SectionLabel>Spinner</SectionLabel>
      <Spinner />

      <SectionLabel>SearchBar</SectionLabel>
      <SearchBar placeholder="Search..." value={value} onChangeText={setValue} />

      <SectionLabel>EmptyState</SectionLabel>
      <EmptyState title="Nothing here" message="Add items to see them listed." />

      <SectionLabel>ListItem</SectionLabel>
      <ListItem
        title="List Item"
        subtitle="With subtitle"
        onPress={() => setLastAction('List Item')}
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}
