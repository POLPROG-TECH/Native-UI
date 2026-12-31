import { StyleSheet, View } from 'react-native';
import { SystemIcon } from '../../primitives/SystemIcon';
import { useTheme } from '../../theme';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import type { CheckboxSize } from './types';

export interface CheckboxBoxProps {
  checked: boolean;
  size: CheckboxSize;
  testID?: string;
}

export function CheckboxBox({ checked, size, testID }: CheckboxBoxProps) {
  const theme = useTheme();
  const tokens = theme.components.checkbox;
  const sizeTokens = tokens[size];

  return (
    <View
      testID={testID ? `${testID}-box` : undefined}
      {...hiddenFromAccessibility}
      style={[
        styles.box,
        {
          width: sizeTokens.size,
          height: sizeTokens.size,
          borderRadius: sizeTokens.radius,
          borderColor: checked ? theme.colors.primary : theme.colors.controlBorder,
          backgroundColor: checked ? theme.colors.primary : 'transparent',
          borderWidth: checked ? 0 : tokens.borderWidth,
        },
      ]}
    >
      {checked && <CheckMark size={sizeTokens.iconSize} testID={testID} />}
    </View>
  );
}

function CheckMark({ size, testID }: { size: number; testID?: string }) {
  const theme = useTheme();

  return (
    <SystemIcon
      name="check"
      size={size}
      color={theme.colors.onPrimary}
      testID={testID ? `${testID}-check` : undefined}
    />
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
