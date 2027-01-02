import type React from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type ColorValue,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  type AnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DragArea } from '../../gestures/DragArea';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../../hooks/usePlacedFocusRing';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import {
  SheetSurfaceContext,
  useSheetDragArea,
  type SheetResize,
  type SheetSurface,
} from './sheetSurface';
import { SheetTokensContext } from './sheetTokens';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';

export interface SheetPanelProps {
  children: React.ReactNode;
  /** The escape gesture of VoiceOver. */
  onEscape: (() => void) | undefined;
  surface: SheetSurface;
  /** Height with every snap point, `undefined` for a sheet as high as its content. */
  fullHeight: number | undefined;
  motionStyle: AnimatedStyle<ViewStyle>;
  onMeasure: (height: number) => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

function buildPanelStyle(theme: Theme, bottomInset: number, props: SheetPanelProps): ViewStyle {
  const tokens = theme.components.bottomSheet;
  const { fullHeight, surface } = props;

  return {
    width: '100%',
    maxWidth: tokens.maxWidth,
    alignSelf: 'center',
    height: fullHeight,
    maxHeight: fullHeight === undefined ? tokens.maxHeight : '100%',
    backgroundColor: surface.backgroundColor,
    borderTopLeftRadius: tokens.radius,
    borderTopRightRadius: tokens.radius,
    paddingBottom: Math.max(bottomInset, tokens.minBottomPadding),
  };
}

/** Grows and darkens in the hand, so the user feels that the sheet is held. */
function useHandleStyle(grip: SharedValue<number>) {
  const { colors, components } = useTheme();
  const { heldHandleScale } = components.bottomSheet;

  return useAnimatedStyle(
    () => ({
      transform: [{ scaleX: 1 + (heldHandleScale - 1) * grip.get() }],
      backgroundColor: interpolateColor(grip.get(), [0, 1], [colors.border, colors.controlBorder]),
    }),
    [grip, heldHandleScale, colors.border, colors.controlBorder],
  );
}

function SheetGrabber({ grip }: Pick<SheetSurface, 'grip'>) {
  const { colors, components } = useTheme();
  const { handleWidth, handleHeight } = components.bottomSheet;

  return (
    <Animated.View
      style={[
        {
          width: handleWidth,
          height: handleHeight,
          borderRadius: handleHeight / 2,
          backgroundColor: colors.border,
        },
        useHandleStyle(grip),
      ]}
    />
  );
}

/** For those who cannot drag: a press goes to the next snap point. */
function ResizeHandle({ grip, resize }: Pick<SheetSurface, 'grip'> & { resize: SheetResize }) {
  const { handlePaddingVertical, handleHitSlop } = useTheme().components.bottomSheet;
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.inset);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={resize.label}
      onPress={resize.onPress}
      hitSlop={{ top: handleHitSlop }}
      {...focusProps}
      style={[styles.handle, { paddingVertical: handlePaddingVertical }, focusRingStyle]}
    >
      <SheetGrabber grip={grip} />
    </Pressable>
  );
}

function PlainHandle({ grip }: Pick<SheetSurface, 'grip'>) {
  const { handlePaddingVertical } = useTheme().components.bottomSheet;

  return (
    <View
      style={[styles.handle, { paddingVertical: handlePaddingVertical }]}
      {...hiddenFromAccessibility}
    >
      <SheetGrabber grip={grip} />
    </View>
  );
}

function SheetHandle({ grip, snap }: Pick<SheetSurface, 'grip' | 'snap'>) {
  const resize = snap?.resize;
  const { plan, dragStyle } = useSheetDragArea();
  const { handleHitSlop } = useTheme().components.bottomSheet;

  return (
    <DragArea plan={plan} style={dragStyle} hitSlop={{ top: handleHitSlop }}>
      {resize ? <ResizeHandle grip={grip} resize={resize} /> : <PlainHandle grip={grip} />}
    </DragArea>
  );
}

/** Fills the gap that opens below a sheet when it is pulled up or bounces. */
function SheetUnderlay({ color }: { color: ColorValue | undefined }) {
  return (
    <View style={[styles.underlay, { backgroundColor: color }]} {...hiddenFromAccessibility} />
  );
}

export function SheetPanel(props: SheetPanelProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { surface } = props;
  const panelStyle = buildPanelStyle(theme, insets.bottom, props);
  const underlayColor =
    StyleSheet.flatten(props.style)?.backgroundColor ?? panelStyle.backgroundColor;

  return (
    <Animated.View
      testID={props.testID}
      style={[panelStyle, theme.elevation.xl, props.motionStyle, props.style]}
      onLayout={(event) => props.onMeasure(event.nativeEvent.layout.height)}
      accessibilityViewIsModal
      onAccessibilityEscape={props.onEscape}
    >
      <SheetSurfaceContext.Provider value={surface}>
        <SheetHandle grip={surface.grip} snap={surface.snap} />
        <SheetTokensContext.Provider value={theme.components.bottomSheet}>
          {props.children}
        </SheetTokensContext.Provider>
      </SheetSurfaceContext.Provider>
      <SheetUnderlay color={underlayColor} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  handle: {
    alignItems: 'center',
  },
  underlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '100%',
    height: '50%',
    /* Overlaps the panel, or a hairline shows between them at some heights. */
    marginTop: -1,
    pointerEvents: 'none',
  },
});
