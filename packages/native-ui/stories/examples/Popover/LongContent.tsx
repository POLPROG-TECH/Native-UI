import { Button, Popover, Text, VStack } from '@polprog/native-ui';

const CHANGES = Array.from({ length: 24 }, (_, index) => `Version ${24 - index} was saved`);

export function PopoverLongContent() {
  return (
    <Popover
      align="start"
      trigger={(trigger) => <Button title="History" variant="secondary" {...trigger} />}
      accessibilityLabel="History"
      style={{ width: 240 }}
      testID="history"
    >
      <VStack gap="md">
        {CHANGES.map((change) => (
          <Text key={change} variant="bodySmall">
            {change}
          </Text>
        ))}
      </VStack>
    </Popover>
  );
}
