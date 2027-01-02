import React, { type FunctionComponent } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DragArea } from '../gestures/DragArea';
import { useTheme } from '../theme';
import { SHEET_FOOTER_LAYOUT, type SheetFooterLayout } from '../tokens/components/overlays';
import { SheetBackdrop } from './bottomSheet/SheetBackdrop';
import { SheetPanel } from './bottomSheet/SheetPanel';
import { SheetScrollView, type BottomSheetScrollViewProps } from './bottomSheet/SheetScrollView';
import { useSheetColor, useSheetDragArea, useSheetSnapSurface } from './bottomSheet/sheetSurface';
import { resolveSheetDurations, useSheetTokens } from './bottomSheet/sheetTokens';
import type { SheetSnapPoint } from './bottomSheet/snapPoints';
import { useSheetMotion } from './bottomSheet/useSheetMotion';
import type { HapticsInterface } from '../utils/haptics';
import { KeyboardArea } from './dialog/KeyboardArea';
import { NamedModal, useDialogHeaderID } from './dialog/NamedModal';

export interface BottomSheetHeaderProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface BottomSheetBodyProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface BottomSheetFooterProps {
  children: React.ReactNode;
  /**
   * `row`: actions right-aligned in a row; `fill`: each action takes an equal
   * share of the width; `stacked`: full-width actions in a column.
   * @default theme.components.bottomSheet.footerLayout ('row')
   */
  layout?: SheetFooterLayout;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export type { BottomSheetScrollViewProps, SheetFooterLayout, SheetSnapPoint };

export interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /**
   * Whether a tap on the backdrop, a swipe on the handle or header and the
   * VoiceOver escape gesture call `onClose`. The Back button on Android and Escape on web
   * always call it.
   * @default true
   */
  dismissable?: boolean;
  /**
   * Whether a finger can move the sheet by its handle, by `BottomSheet.Header` and, with
   * `configureGestures`, by `BottomSheet.ScrollView`. Without `dismissable` it can only go
   * from one snap point to another.
   * @default true
   */
  swipeToDismiss?: boolean;
  /**
   * Heights at which the sheet stops, from the lowest to the highest: points, or a share of
   * the screen such as `'50%'`. Without them the sheet is as high as its content.
   */
  snapPoints?: ReadonlyArray<SheetSnapPoint>;
  /** The snap point the sheet stands at, counted from 0. Leave it out to let the sheet decide. */
  snapIndex?: number;
  /** The snap point the sheet opens at. @default 0 */
  defaultSnapIndex?: number;
  /** Called when a drag or a press on the handle chooses another snap point. */
  onSnapChange?: (index: number) => void;
  /** Played where letting go starts to close the sheet, or `false`. @default 'selection' */
  haptic?: keyof HapticsInterface | false;
  /**
   * Lift the sheet above the software keyboard.
   * @default true
   */
  avoidKeyboard?: boolean;
  /**
   * Name of the sheet for screen readers in a browser, where a dialog needs one.
   * @default the text of `BottomSheet.Header`
   */
  accessibilityLabel?: string;
  /**
   * Accessible name of the dismissing backdrop.
   * @default labels.close from `NativeUIConfig.labels`
   */
  closeAccessibilityLabel?: string;
  /** Sheet fill. @default theme.components.bottomSheet.backgroundColor ?? colors.surface */
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Bottom sheet that slides up from the bottom of the screen, built on React
 * Native `Modal` + Reanimated. Every dimension and duration comes from
 * `theme.components.bottomSheet`, overridable via `NativeUIConfig.components`.
 *
 * Supports both the monolithic API and a compound component pattern:
 *
 * @example Monolithic
 * ```tsx
 * <BottomSheet visible={show} onClose={close}>
 *   <Text>Sheet content</Text>
 * </BottomSheet>
 * ```
 *
 * @example Compound
 * ```tsx
 * <BottomSheet visible={show} onClose={close}>
 *   <BottomSheet.Header><Heading level={3}>Options</Heading></BottomSheet.Header>
 *   <BottomSheet.Body><Text>Content here</Text></BottomSheet.Body>
 *   <BottomSheet.Footer layout="fill"><Button title="Done" onPress={close} /></BottomSheet.Footer>
 * </BottomSheet>
 * ```
 */
function BottomSheetComponent(props: BottomSheetProps) {
  const { exitMs } = resolveSheetDurations(useTheme());

  return (
    <NamedModal
      name={props.accessibilityLabel}
      visible={props.visible}
      exitMs={exitMs}
      onClose={props.onClose}
    >
      <SheetFrame {...props} />
    </NamedModal>
  );
}

function useFrameMotion(props: BottomSheetProps) {
  const { dismissable = true, swipeToDismiss = true, haptic = 'selection' } = props;
  const { colors, components } = useTheme();

  return useSheetMotion({
    ...props,
    haptic,
    isDismissable: dismissable,
    isSwipeable: swipeToDismiss,
    backgroundColor:
      props.backgroundColor ?? components.bottomSheet.backgroundColor ?? colors.surface,
    onDismiss: props.onClose,
  });
}

/** Inside the dialog, so every opening starts below the screen. */
function SheetFrame(props: BottomSheetProps) {
  const dismiss = (props.dismissable ?? true) ? props.onClose : undefined;
  const { close } = useTheme().labels;
  const { top } = useSafeAreaInsets();
  const motion = useFrameMotion(props);
  const { fullHeight } = motion;

  return (
    <KeyboardArea
      enabled={props.avoidKeyboard}
      style={[styles.wrapper, { paddingTop: fullHeight === undefined ? 0 : top }]}
    >
      <SheetBackdrop
        onDismiss={dismiss}
        accessibilityLabel={props.closeAccessibilityLabel ?? close}
        motionStyle={motion.backdropStyle}
      />
      <SheetPanel
        testID={props.testID}
        onEscape={dismiss}
        surface={motion.surface}
        fullHeight={fullHeight}
        motionStyle={motion.panelStyle}
        onMeasure={motion.measure}
        style={props.style}
      >
        {props.children}
      </SheetPanel>
    </KeyboardArea>
  );
}

function BottomSheetHeader({ children, style, testID }: BottomSheetHeaderProps) {
  const tokens = useSheetTokens();
  const headerID = useDialogHeaderID();
  const { plan, dragStyle } = useSheetDragArea();

  return (
    <DragArea
      plan={plan}
      testID={testID}
      nativeID={headerID}
      style={[
        {
          paddingHorizontal: tokens.paddingHorizontal,
          paddingTop: tokens.headerPaddingTop,
          paddingBottom: tokens.headerPaddingBottom,
        },
        dragStyle,
        style,
      ]}
    >
      {children}
    </DragArea>
  );
}

BottomSheetHeader.displayName = 'BottomSheet.Header';

function BottomSheetBody({ children, style, testID }: BottomSheetBodyProps) {
  const tokens = useSheetTokens();
  const fillsSheet = useSheetSnapSurface() !== undefined;

  return (
    <View
      testID={testID}
      style={[
        fillsSheet ? styles.fillItem : styles.body,
        {
          paddingHorizontal: tokens.paddingHorizontal,
          paddingVertical: tokens.bodyPaddingVertical,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

BottomSheetBody.displayName = 'BottomSheet.Body';

const FOOTER_LAYOUT_STYLE: Record<SheetFooterLayout, ViewStyle> = {
  row: { flexDirection: 'row', justifyContent: 'flex-end' },
  fill: { flexDirection: 'row' },
  stacked: { flexDirection: 'column', alignItems: 'stretch' },
};

function useFooterStyle(): StyleProp<ViewStyle> {
  const tokens = useSheetTokens();

  return {
    gap: tokens.footerGap,
    paddingHorizontal: tokens.paddingHorizontal,
    paddingTop: tokens.footerPaddingTop,
    paddingBottom: tokens.footerPaddingBottom,
  };
}

function BottomSheetFooter({ children, layout, style, testID }: BottomSheetFooterProps) {
  const { footerLayout } = useSheetTokens();
  const snap = useSheetSnapSurface();
  const backgroundColor = useSheetColor();
  const resolvedLayout = layout ?? footerLayout;
  const content =
    resolvedLayout === SHEET_FOOTER_LAYOUT.fill
      ? React.Children.map(children, (child) =>
          child == null ? null : <View style={styles.fillItem}>{child}</View>,
        )
      : children;

  return (
    <Animated.View
      testID={testID}
      style={[
        FOOTER_LAYOUT_STYLE[resolvedLayout],
        useFooterStyle(),
        snap && [{ backgroundColor }, snap.footerStyle],
        style,
      ]}
    >
      {content}
    </Animated.View>
  );
}

BottomSheetFooter.displayName = 'BottomSheet.Footer';

const parts: {
  Header: FunctionComponent<BottomSheetHeaderProps>;
  Body: FunctionComponent<BottomSheetBodyProps>;
  Footer: FunctionComponent<BottomSheetFooterProps>;
  ScrollView: FunctionComponent<BottomSheetScrollViewProps>;
} = {
  Header: BottomSheetHeader,
  Body: BottomSheetBody,
  Footer: BottomSheetFooter,
  ScrollView: SheetScrollView,
};

export const BottomSheet = Object.assign(BottomSheetComponent, parts);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  body: {
    flexShrink: 1,
  },
  fillItem: {
    flex: 1,
  },
});
