import type React from 'react';
import { TouchableOpacity } from 'react-native';
import { useFocusRing } from '../../hooks/useFocusRing';
import { useTheme } from '../../theme';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';
import type { ListItemStyles } from './listItemStyles';

interface ListItemPressableProps {
  accessibilityLabel: string;
  disabled: boolean;
  onPress: () => void;
  testID?: string;
  styles: ListItemStyles;
  children: React.ReactNode;
}

export function ListItemPressable({
  accessibilityLabel,
  disabled,
  onPress,
  testID,
  styles,
  children,
}: ListItemPressableProps) {
  const theme = useTheme();
  const { focusProps, focusRingStyle } = useFocusRing();

  return (
    <TouchableOpacity
      {...focusProps}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={theme.opacity.inactive}
      hitSlop={styles.hitSlop}
      style={[
        { borderRadius: theme.components.listItem.radius },
        disabled && { opacity: theme.opacity.disabled },
        focusRingStyle,
      ]}
      accessibilityLabel={accessibilityLabel}
      {...accessibilityStateProps('button', { disabled })}
      testID={testID}
    >
      {children}
    </TouchableOpacity>
  );
}
