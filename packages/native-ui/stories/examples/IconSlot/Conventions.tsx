import {
  HStack,
  renderIconSlot,
  SystemIcon,
  Text,
  useTheme,
  VStack,
  type IconSlot,
} from '@polprog/native-ui';

function SlotPreview({ label, slot }: { label: string; slot: IconSlot }) {
  const theme = useTheme();

  return (
    <VStack gap="xs" align="center">
      {renderIconSlot(slot, { color: theme.colors.primaryText, size: theme.iconSize.lg })}
      <Text variant="caption" color="textSecondary">
        {label}
      </Text>
    </VStack>
  );
}

export function IconSlotConventions() {
  return (
    <HStack gap="xl">
      <SlotPreview
        label="Render function"
        slot={({ color, size }) => <SystemIcon name="search" color={color} size={size} />}
      />
      <SlotPreview label="Node" slot={<SystemIcon name="check" />} />
      <SlotPreview label="Emoji string" slot="📁" />
    </HStack>
  );
}
