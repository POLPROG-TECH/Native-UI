import React, { type FunctionComponent } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { SHEET_FOOTER_LAYOUT, type SheetFooterLayout } from '../tokens/components/overlays';
import { SheetBackdrop } from './bottomSheet/SheetBackdrop';
import { SheetPanel } from './bottomSheet/SheetPanel';
import { useSheetTokens } from './bottomSheet/sheetTokens';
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

export type { SheetFooterLayout };

export interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /**
   * Whether a tap on the backdrop, a swipe on the handle and the VoiceOver
   * escape gesture call `onClose`. The Back button on Android and Escape on web
   * always call it.
   * @default true
   */
  dismissable?: boolean;
  /**
   * Dismiss by dragging the handle down. Ignored when `dismissable` is false.
   * @default true
   */
  swipeToDismiss?: boolean;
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
  const { visible, onClose, dismissable = true, swipeToDismiss = true } = props;
  const { avoidKeyboard = true } = props;
  const theme = useTheme();

  return (
    <NamedModal name={props.accessibilityLabel} visible={visible} onClose={onClose}>
      <KeyboardArea enabled={avoidKeyboard} style={styles.wrapper}>
        <SheetBackdrop
          onDismiss={dismissable ? onClose : undefined}
          accessibilityLabel={props.closeAccessibilityLabel ?? theme.labels.close}
        />
        <SheetPanel
          testID={props.testID}
          onClose={onClose}
          dismissable={dismissable}
          swipeToDismiss={swipeToDismiss}
          backgroundColor={props.backgroundColor}
          style={props.style}
        >
          {props.children}
        </SheetPanel>
      </KeyboardArea>
    </NamedModal>
  );
}

function BottomSheetHeader({ children, style, testID }: BottomSheetHeaderProps) {
  const tokens = useSheetTokens();
  const headerID = useDialogHeaderID();

  return (
    <View
      testID={testID}
      nativeID={headerID}
      style={[
        {
          paddingHorizontal: tokens.paddingHorizontal,
          paddingTop: tokens.headerPaddingTop,
          paddingBottom: tokens.headerPaddingBottom,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

BottomSheetHeader.displayName = 'BottomSheet.Header';

function BottomSheetBody({ children, style, testID }: BottomSheetBodyProps) {
  const tokens = useSheetTokens();

  return (
    <View
      testID={testID}
      style={[
        styles.body,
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

function BottomSheetFooter({ children, layout, style, testID }: BottomSheetFooterProps) {
  const tokens = useSheetTokens();
  const resolvedLayout = layout ?? tokens.footerLayout;
  const content =
    resolvedLayout === SHEET_FOOTER_LAYOUT.fill
      ? React.Children.map(children, (child) =>
          child == null ? null : <View style={styles.fillItem}>{child}</View>,
        )
      : children;

  return (
    <View
      testID={testID}
      style={[
        FOOTER_LAYOUT_STYLE[resolvedLayout],
        {
          gap: tokens.footerGap,
          paddingHorizontal: tokens.paddingHorizontal,
          paddingTop: tokens.footerPaddingTop,
          paddingBottom: tokens.footerPaddingBottom,
        },
        style,
      ]}
    >
      {content}
    </View>
  );
}

BottomSheetFooter.displayName = 'BottomSheet.Footer';

const parts: {
  Header: FunctionComponent<BottomSheetHeaderProps>;
  Body: FunctionComponent<BottomSheetBodyProps>;
  Footer: FunctionComponent<BottomSheetFooterProps>;
} = { Header: BottomSheetHeader, Body: BottomSheetBody, Footer: BottomSheetFooter };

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
