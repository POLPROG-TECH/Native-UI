import { HStack, SystemIcon, Text, VStack, type SystemIconName } from '@polprog/native-ui';

const NAMES: readonly SystemIconName[] = [
  'close',
  'check',
  'alert',
  'info',
  'chevronDown',
  'chevronUp',
  'chevronLeft',
  'chevronRight',
  'plus',
  'minus',
  'search',
  'more',
];

export function SystemIconGallery() {
  return (
    <HStack gap="lg" wrap>
      {NAMES.map((name) => (
        <VStack key={name} gap="xs" align="center">
          <SystemIcon name={name} size={24} />
          <Text variant="caption" color="textTertiary">
            {name}
          </Text>
        </VStack>
      ))}
    </HStack>
  );
}
