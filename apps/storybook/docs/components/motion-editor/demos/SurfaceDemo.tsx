import { useState } from 'react';
import { BottomSheet, Button, Modal, Text, Toast, toast, VStack } from '@polprog/native-ui';
import { useMotionCopy } from '../motionCopy';

const SURFACE = { sheet: 'sheet', dialog: 'dialog' } as const;

type Surface = (typeof SURFACE)[keyof typeof SURFACE];

/** These cover the page, so they open only when they are asked to. */
export function SurfaceDemo() {
  const { demo } = useMotionCopy();
  const [open, setOpen] = useState<Surface | null>(null);
  const close = () => setOpen(null);

  return (
    <VStack gap="sm" style={STAGE}>
      <Button title={demo.openSheet} variant="secondary" onPress={() => setOpen(SURFACE.sheet)} />
      <Button title={demo.openDialog} variant="secondary" onPress={() => setOpen(SURFACE.dialog)} />
      <Button
        title={demo.showToast}
        variant="secondary"
        onPress={() => toast.success(demo.toastText)}
      />
      <BottomSheet
        visible={open === SURFACE.sheet}
        onClose={close}
        accessibilityLabel={demo.surfaceTitle}
      >
        <VStack gap="md" style={SHEET}>
          <Text variant="heading">{demo.surfaceTitle}</Text>
          <Text color="textSecondary">{demo.surfaceText}</Text>
          <Button title={demo.close} onPress={close} />
        </VStack>
      </BottomSheet>
      <Modal
        visible={open === SURFACE.dialog}
        onClose={close}
        title={demo.surfaceTitle}
        footer={<Button title={demo.close} onPress={close} />}
      >
        <Text color="textSecondary">{demo.surfaceText}</Text>
      </Modal>
      <Toast offset={0} />
    </VStack>
  );
}

const SHEET = { padding: 16 };

/** The toast needs room below the buttons. */
const STAGE = { flex: 1, minHeight: 236 };
