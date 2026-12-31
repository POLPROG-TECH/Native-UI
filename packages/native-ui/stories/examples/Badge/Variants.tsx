import { Badge, HStack, Text, VStack } from '@polprog/native-ui';

export function BadgeVariants() {
  return (
    <HStack gap="xl">
      {(['error', 'primary', 'warning', 'success'] as const).map((variant) => (
        <VStack key={variant} gap="xs" align="center">
          <Badge count={7} variant={variant} />
          <Text variant="caption" color="textTertiary">
            {variant}
          </Text>
        </VStack>
      ))}
    </HStack>
  );
}
