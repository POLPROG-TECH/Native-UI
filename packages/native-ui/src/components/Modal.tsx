import type React from 'react';
import type { FunctionComponent } from 'react';
import { StyleSheet, View, type ViewStyle, type StyleProp } from 'react-native';
import Animated from 'react-native-reanimated';
import { useTheme } from '../theme';
import { KeyboardArea } from './dialog/KeyboardArea';
import { NamedModal, useDialogHeaderID } from './dialog/NamedModal';
import { useDialogScale } from './dialog/useDialogScale';
import { ModalBackdrop, ModalTitle, buildDialogStyle } from './modal/ModalDialogParts';

export interface ModalHeaderProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface ModalBodyProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface ModalFooterProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface ModalProps {
  /** Controls whether the modal is displayed. */
  visible: boolean;
  /** Callback fired when the modal requests to close (backdrop tap or back button). */
  onClose: () => void;
  /** Optional title rendered at the top of the dialog. */
  title?: string;
  /** Content rendered inside the modal body. */
  children: React.ReactNode;
  /** Footer element (e.g. action buttons) rendered below the body with right-aligned layout. */
  footer?: React.ReactNode;
  /**
   * Whether a tap on the backdrop and the VoiceOver escape gesture call `onClose`.
   * The Back button on Android and Escape on web always call it. Ignore the call
   * in `onClose` when only a button may close the dialog.
   * @default true
   */
  dismissable?: boolean;
  /**
   * Accessible name of the dismissing backdrop.
   * @default labels.close from `NativeUIConfig.labels`
   */
  closeAccessibilityLabel?: string;
  /**
   * Lift the dialog above the software keyboard.
   * @default true
   */
  avoidKeyboard?: boolean;
  /** Dialog fill. @default theme.components.modal.backgroundColor ?? colors.surface */
  backgroundColor?: string;
  /** Additional styles applied to the modal content container. */
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Centered dialog modal with a translucent backdrop, optional title, and footer.
 * Stays above the software keyboard while it is open.
 *
 * Supports both the monolithic API and a compound component pattern:
 *
 * @example Monolithic
 * ```tsx
 * <Modal visible={show} onClose={close} title="Delete item?">
 *   <Text>This action cannot be undone.</Text>
 * </Modal>
 * ```
 *
 * @example Compound
 * ```tsx
 * <Modal visible={show} onClose={close}>
 *   <Modal.Header><Heading level={2}>Delete?</Heading></Modal.Header>
 *   <Modal.Body><Text>Cannot be undone.</Text></Modal.Body>
 *   <Modal.Footer><Button title="Delete" onPress={del} /></Modal.Footer>
 * </Modal>
 * ```
 */
function ModalComponent(props: ModalProps) {
  return (
    <NamedModal name={props.title} visible={props.visible} fade onClose={props.onClose}>
      <ModalFrame {...props} />
    </NamedModal>
  );
}

function ModalFrame(props: ModalProps) {
  const { onClose, title, footer, dismissable = true, avoidKeyboard = true } = props;
  const theme = useTheme();
  const scaleStyle = useDialogScale();
  const dialogStyle = buildDialogStyle(theme, props.backgroundColor);

  return (
    <KeyboardArea enabled={avoidKeyboard} style={styles.wrapper}>
      <ModalBackdrop
        onDismiss={dismissable ? onClose : undefined}
        accessibilityLabel={props.closeAccessibilityLabel ?? theme.labels.close}
      />
      <Animated.View
        testID={props.testID}
        style={[dialogStyle, theme.elevation.xl, scaleStyle, props.style]}
        accessibilityViewIsModal={true}
        onAccessibilityEscape={dismissable ? onClose : undefined}
      >
        {title ? <ModalTitle title={title} /> : null}
        {props.children}
        {footer ? <ModalFooter>{footer}</ModalFooter> : null}
      </Animated.View>
    </KeyboardArea>
  );
}

function ModalHeader({ children, style, testID }: ModalHeaderProps) {
  const { modal } = useTheme().components;
  const headerID = useDialogHeaderID();

  return (
    <View
      testID={testID}
      nativeID={headerID}
      style={[{ marginBottom: modal.headerMarginBottom }, style]}
    >
      {children}
    </View>
  );
}

ModalHeader.displayName = 'Modal.Header';

function ModalBody({ children, style, testID }: ModalBodyProps) {
  const { modal } = useTheme().components;

  return (
    <View testID={testID} style={[{ marginVertical: modal.bodyMarginVertical }, style]}>
      {children}
    </View>
  );
}

ModalBody.displayName = 'Modal.Body';

function ModalFooter({ children, style, testID }: ModalFooterProps) {
  const { modal } = useTheme().components;

  return (
    <View
      testID={testID}
      style={[styles.footer, { gap: modal.footerGap, marginTop: modal.footerMarginTop }, style]}
    >
      {children}
    </View>
  );
}

ModalFooter.displayName = 'Modal.Footer';

const parts: {
  Header: FunctionComponent<ModalHeaderProps>;
  Body: FunctionComponent<ModalBodyProps>;
  Footer: FunctionComponent<ModalFooterProps>;
} = { Header: ModalHeader, Body: ModalBody, Footer: ModalFooter };

export const Modal = Object.assign(ModalComponent, parts);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
  },
});
