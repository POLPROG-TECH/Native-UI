import {
  createContext,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Modal, type ModalProps } from 'react-native';
import { useTheme } from '../../theme';
import { isWeb } from '../../utils/platform';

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

export interface NamedModalProps extends Pick<ModalProps, 'visible' | 'onShow'> {
  name: string | undefined;
  fade?: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function NamedModal({ name, fade = false, onClose, children, ...rest }: NamedModalProps) {
  const id = useId();
  const [hasHeader, setPresent] = useState(false);
  const header = useMemo(() => ({ id, setPresent }), [id]);
  const { reduceAnimations } = useTheme();

  return (
    <Modal
      {...rest}
      animationType={fade && !reduceAnimations ? 'fade' : 'none'}
      transparent
      onRequestClose={onClose}
      {...dialogNameProps(name, hasHeader ? id : undefined)}
    >
      <DialogHeaderContext.Provider value={header}>{children}</DialogHeaderContext.Provider>
    </Modal>
  );
}
