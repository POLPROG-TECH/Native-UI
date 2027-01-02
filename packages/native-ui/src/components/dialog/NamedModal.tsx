import {
  createContext,
  memo,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Modal, type ModalProps } from 'react-native';
import { useTheme } from '../../theme';
import { usePresence } from '../../hooks/usePresence';
import { isIOS, isWeb } from '../../utils/platform';
import { DialogWindow } from './DialogWindow';
import { DialogOpenContext } from './useDialogOpen';

interface DialogHeader {
  id: string;
  setPresent: (isPresent: boolean) => void;
}

const DialogHeaderContext = createContext<DialogHeader | undefined>(undefined);

/**
 * Tells the dialog that it has a header: a name taken from a missing element is
 * worse than none.
 */
export function useDialogHeaderID(): string | undefined {
  const { id, setPresent } = useContext(DialogHeaderContext) ?? {};

  useLayoutEffect(() => {
    if (!setPresent || !isWeb()) {
      return undefined;
    }

    setPresent(true);

    return () => setPresent(false);
  }, [setPresent]);

  return id;
}

/** VoiceOver and TalkBack have no names for dialogs; they move to the first element inside. */
function dialogNameProps(name: string | undefined, headerID: string | undefined) {
  if (!isWeb()) {
    return {};
  }

  return name ? { 'aria-label': name } : { 'aria-labelledby': headerID };
}

/**
 * iOS shows one native dialog at a time and never retries, so one that is still
 * on its way out would swallow the next. There a dialog closes at once.
 */
function useDialogPresence(visible: boolean, exitMs: number): boolean {
  return usePresence(visible, isIOS() ? 0 : exitMs);
}

interface HeldContentProps {
  isOpen: boolean;
  children: ReactNode;
}

/** Apps often clear the content together with `visible`, which must not show on the way out. */
const HeldContent = memo(
  ({ children }: HeldContentProps) => children,
  (_previous, { isOpen }) => !isOpen,
);

HeldContent.displayName = 'HeldContent';

export interface NamedModalProps extends Pick<ModalProps, 'visible' | 'onShow'> {
  name: string | undefined;
  /** `nativeID` of the element that names the dialog when it has neither a name nor a header. */
  labelledBy?: string;
  fade?: boolean;
  /** How long the content needs to leave the screen by itself. @default 0 */
  exitMs?: number;
  onClose: () => void;
  children: ReactNode;
}

/** On iOS the window brings its fade along; elsewhere the content fades by itself. */
function useDialogWindow({ visible = true, fade = false, exitMs = 0 }: NamedModalProps) {
  const { reduceAnimations, components } = useTheme();
  const fadesItself = fade && !isIOS();
  const hasNativeFade = fade && !fadesItself && !reduceAnimations;
  const isMounted = useDialogPresence(
    visible,
    fadesItself ? components.modal.exitDurationMs : exitMs,
  );

  return { isMounted, fadesItself, animationType: hasNativeFade ? 'fade' : 'none' } as const;
}

export function NamedModal(props: NamedModalProps) {
  const { visible = true, onClose, children } = props;
  const id = useId();
  const [hasHeader, setPresent] = useState(false);
  const header = useMemo(() => ({ id, setPresent }), [id]);
  const { isMounted, fadesItself, animationType } = useDialogWindow(props);

  return (
    <Modal
      visible={isMounted}
      onShow={props.onShow}
      animationType={animationType}
      transparent
      onRequestClose={visible ? onClose : undefined}
      {...dialogNameProps(props.name, hasHeader ? id : props.labelledBy)}
    >
      <DialogOpenContext.Provider value={visible}>
        <DialogHeaderContext.Provider value={header}>
          <HeldContent isOpen={visible}>
            <DialogWindow fades={fadesItself}>{children}</DialogWindow>
          </HeldContent>
        </DialogHeaderContext.Provider>
      </DialogOpenContext.Provider>
    </Modal>
  );
}
