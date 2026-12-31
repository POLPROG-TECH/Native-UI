import type React from 'react';
import {
  StyleSheet,
  View,
  type GestureResponderHandlers,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { SheetTokensContext, resolveSheetDurations } from './sheetTokens';
import { useSheetDrag } from './useSheetDrag';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';

export interface SheetPanelProps {
  children: React.ReactNode;
  onClose: () => void;
  dismissable: boolean;
  swipeToDismiss: boolean;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

function buildPanelStyle(theme: Theme, bottomInset: number, backgroundColor?: string): ViewStyle {
  const tokens = theme.components.bottomSheet;

  return {
    width: '100%',
    maxWidth: tokens.maxWidth,
    alignSelf: 'center',
    maxHeight: tokens.maxHeight,
    backgroundColor: backgroundColor ?? tokens.backgroundColor ?? theme.colors.surface,
    borderTopLeftRadius: tokens.radius,
    borderTopRightRadius: tokens.radius,
    paddingBottom: Math.max(bottomInset, tokens.minBottomPadding),
  };
}

function SheetHandle({ panHandlers }: { panHandlers?: GestureResponderHandlers }) {
  const theme = useTheme();
  const tokens = theme.components.bottomSheet;

  return (
    <View
      style={[styles.handle, { paddingVertical: tokens.handlePaddingVertical }]}
      {...hiddenFromAccessibility}
      {...panHandlers}
    >
      <View
        style={{
          width: tokens.handleWidth,
          height: tokens.handleHeight,
          borderRadius: tokens.handleHeight / 2,
          backgroundColor: theme.colors.border,
        }}
      />
    </View>
  );
}

export function SheetPanel(props: SheetPanelProps) {
  const { dismissable, onClose } = props;
  const theme = useTheme();
  const tokens = theme.components.bottomSheet;
  const insets = useSafeAreaInsets();
  const { enterMs, exitMs } = resolveSheetDurations(theme);
  const drag = useSheetDrag({
    enabled: dismissable && props.swipeToDismiss,
    tokens,
    onDismiss: onClose,
    springBackMs: exitMs,
  });
  const panelStyle = buildPanelStyle(theme, insets.bottom, props.backgroundColor);

  return (
    <Animated.View
      testID={props.testID}
      entering={SlideInDown.duration(enterMs)}
      exiting={SlideOutDown.duration(exitMs)}
      style={[panelStyle, theme.elevation.xl, drag.animatedStyle, props.style]}
      accessibilityViewIsModal
      onAccessibilityEscape={dismissable ? onClose : undefined}
    >
      <SheetHandle panHandlers={drag.panHandlers} />
      <SheetTokensContext.Provider value={tokens}>{props.children}</SheetTokensContext.Provider>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  handle: {
    alignItems: 'center',
  },
});
