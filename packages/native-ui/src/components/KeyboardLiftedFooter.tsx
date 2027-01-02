import type React from 'react';
import { useRef } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { useKeyboardLift } from '../hooks/useKeyboardLift';
import type { ViewRef } from '../utils/measureView';
import { isAndroid } from '../utils/platform';

export interface KeyboardLiftedFooterProps {
  children: React.ReactNode;
  /**
   * Lift above the keyboard. Defaults to Android only: on iOS a surrounding
   * `KeyboardAvoidingView` already moves the screen.
   * @default Platform.OS === 'android'
   */
  enabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Bottom action bar for form screens, rendered in normal flow below a
 * ScrollView, that translates itself above the software keyboard where the
 * window does not resize for it (Android edge-to-edge). See
 * `useKeyboardLift` for the measuring strategy.
 *
 * @example
 * ```tsx
 * <ScrollView>{fields}</ScrollView>
 * <KeyboardLiftedFooter>
 *   <Button title="Save" fullWidth onPress={save} />
 * </KeyboardLiftedFooter>
 * ```
 */
export function KeyboardLiftedFooter({
  children,
  enabled = isAndroid(),
  style,
  testID,
}: KeyboardLiftedFooterProps) {
  const theme = useTheme();
  const ref = useRef<ViewRef>(null);
  const lift = useKeyboardLift(ref, enabled);
  const { liftedElevation } = theme.components.keyboardLiftedFooter;

  return (
    <View
      ref={ref}
      /* A flattened view gets a native parent when it lifts, and a field inside would lose the focus. */
      collapsable={false}
      testID={testID}
      style={[
        style,
        lift > 0 && {
          elevation: liftedElevation,
          zIndex: liftedElevation,
          transform: [{ translateY: -lift }],
        },
      ]}
    >
      {children}
    </View>
  );
}
