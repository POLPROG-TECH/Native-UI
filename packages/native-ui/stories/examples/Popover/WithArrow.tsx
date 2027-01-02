import { Button, Popover, Text, VStack } from '@polprog/native-ui';

export function PopoverWithArrow() {
  return (
    <Popover
      showArrow
      trigger={(trigger) => <Button title="What is VAT?" variant="ghost" {...trigger} />}
      style={{ maxWidth: 260 }}
      testID="vat"
    >
      <VStack gap="xs">
        <Text variant="label">Value added tax</Text>
        <Text variant="bodySmall" color="textSecondary">
          The tax you add to the price and pay to the tax office each month.
        </Text>
      </VStack>
    </Popover>
  );
}
