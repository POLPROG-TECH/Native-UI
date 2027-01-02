import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useTheme, withAlpha } from '@polprog/native-ui';

interface CardStillProps {
  padding: number;
  children: ReactNode;
}

/** The card of `Menu` and `Popover`, which live opens above the whole page. */
export function CardStill({ padding, children }: CardStillProps) {
  const { colors, components, elevation } = useTheme();
  const { popover } = components;

  return (
    <View
      style={[
        elevation[popover.elevation],
        {
          padding,
          borderWidth: popover.edgeWidth,
          borderColor: withAlpha(colors.textPrimary, popover.edgeOpacity),
          borderRadius: popover.radius,
          backgroundColor: popover.backgroundColor ?? colors.surfaceElevated,
        },
      ]}
    >
      {children}
    </View>
  );
}
