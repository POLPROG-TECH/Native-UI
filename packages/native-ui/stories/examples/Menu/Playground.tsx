import { useState } from 'react';
import {
  IconButton,
  Menu,
  SystemIcon,
  Text,
  useTheme,
  VStack,
  type IconRenderProps,
  type MenuProps,
  type SystemIconName,
} from '@polprog/native-ui';

const glyph = (name: SystemIconName) =>
  function Glyph({ color, size }: IconRenderProps) {
    return <SystemIcon name={name} color={color} size={size} />;
  };

export function MenuPlayground(props: Pick<MenuProps, 'placement' | 'align' | 'title'>) {
  const { colors } = useTheme();
  const [lastAction, setLastAction] = useState('none');

  return (
    <VStack gap="sm">
      <Menu
        {...props}
        trigger={(trigger) => (
          <IconButton
            icon={<SystemIcon name="more" color={colors.textPrimary} size={20} />}
            accessibilityLabel="Invoice actions"
            {...trigger}
          />
        )}
        items={[
          {
            id: 'details',
            label: 'Details',
            icon: glyph('info'),
            hint: '⌘I',
            onPress: () => setLastAction('details'),
          },
          {
            id: 'find',
            label: 'Find similar',
            icon: glyph('search'),
            hint: '⌘F',
            onPress: () => setLastAction('find'),
          },
          {
            id: 'item',
            label: 'Add an item',
            icon: glyph('plus'),
            disabled: true,
            onPress: () => setLastAction('item'),
          },
          {
            id: 'danger',
            items: [
              {
                id: 'cancel',
                label: 'Cancel invoice',
                icon: glyph('close'),
                tone: 'destructive',
                onPress: () => setLastAction('cancel'),
              },
            ],
          },
        ]}
        testID="invoice-menu"
      />
      <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
        Last action: {lastAction}
      </Text>
    </VStack>
  );
}
