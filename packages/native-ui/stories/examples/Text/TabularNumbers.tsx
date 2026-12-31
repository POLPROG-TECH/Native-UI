import { Text, VStack } from '@polprog/native-ui';

export function TextTabularNumbers() {
  return (
    <VStack gap="xs" style={{ alignItems: 'flex-end', maxWidth: 200 }}>
      <Text variant="mono">€1,234.56</Text>
      <Text variant="mono">€987.00</Text>
      <Text variant="mono">€12,345.78</Text>
      <Text variant="mono" color="success">
        +€500.00
      </Text>
      <Text variant="mono" color="error">
        -€123.45
      </Text>
    </VStack>
  );
}
