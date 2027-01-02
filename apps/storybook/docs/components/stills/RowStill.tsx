import { HStack, SystemIcon, Text, useTheme, type SystemIconName } from '@polprog/native-ui';

interface RowStillProps {
  label: string;
  icon: SystemIconName;
  isDestructive?: boolean;
}

export function RowStill({ label, icon, isDestructive = false }: RowStillProps) {
  const { colors, components } = useTheme();
  const { menu } = components;

  return (
    <HStack
      style={{
        gap: menu.itemGap,
        paddingHorizontal: menu.itemPaddingHorizontal,
        paddingVertical: menu.itemPaddingVertical,
      }}
    >
      <SystemIcon
        name={icon}
        size={menu.iconSize}
        color={isDestructive ? colors.errorText : colors.textSecondary}
      />
      <Text variant={menu.labelVariant} color={isDestructive ? 'errorText' : 'textPrimary'}>
        {label}
      </Text>
    </HStack>
  );
}
