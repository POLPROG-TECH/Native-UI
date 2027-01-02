import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Toast, useToast, VStack } from '@polprog/native-ui';

const UPLOAD_MS = 1800;

/** Stands in for a request; nothing leaves the page. */
function pretendUpload(fails: boolean): Promise<{ name: string }> {
  return new Promise((resolve, reject) => {
    setTimeout(
      () => (fails ? reject(new Error('No connection')) : resolve({ name: 'report.pdf' })),
      UPLOAD_MS,
    );
  });
}

/** Bounded area for the demo. In an app, render `<Toast />` once near the root. */
function ToastStage({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        position: 'relative',
        minHeight: 320,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(127,127,127,0.2)',
        overflow: 'hidden',
      }}
    >
      {children}
      <Toast offset={16} />
    </View>
  );
}

export function ToastPromiseResult() {
  const { promise } = useToast();
  const upload = (fails: boolean) =>
    void promise(pretendUpload(fails), {
      loading: 'Uploading the report',
      success: ({ name }) => `${name} is ready`,
      error: 'The upload failed. Try again.',
    });

  return (
    <ToastStage>
      <VStack gap="sm">
        <Button title="Upload" onPress={() => upload(false)} />
        <Button
          title="Upload without a connection"
          variant="outline"
          onPress={() => upload(true)}
        />
      </VStack>
    </ToastStage>
  );
}
