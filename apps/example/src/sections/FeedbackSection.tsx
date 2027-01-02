import { Banner, Button, Section, Tooltip, VStack, toast } from '@polprog/native-ui';
import { useState } from 'react';

const UPLOAD_MS = 1800;

/** Stands in for a request; nothing leaves the device. */
function pretendUpload(): Promise<{ name: string }> {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ name: 'report.pdf' }), UPLOAD_MS);
  });
}

function upload() {
  void toast.promise(pretendUpload(), {
    loading: 'Uploading the report',
    success: ({ name }) => `${name} is ready`,
    error: 'The upload failed',
  });
}

export function FeedbackSection() {
  const [offline, setOffline] = useState(true);

  return (
    <Section title="Feedback">
      <VStack gap="md">
        {offline ? (
          <Banner
            variant="warning"
            title="Offline"
            message="Changes will sync when you reconnect."
            action={{ label: 'Retry', onPress: () => toast.show({ message: 'Retrying' }) }}
            onDismiss={() => setOffline(false)}
            testID="offline-banner"
          />
        ) : (
          <Button
            title="Show the banner"
            variant="secondary"
            onPress={() => setOffline(true)}
            testID="show-banner"
          />
        )}
        <Tooltip content="Shows a toast" testID="toast-tooltip">
          <Button
            title="Show a toast"
            onPress={() => toast.show({ message: 'Saved', variant: 'success' })}
            testID="show-toast"
          />
        </Tooltip>
        <Button title="Upload a report" variant="outline" onPress={upload} testID="upload-report" />
      </VStack>
    </Section>
  );
}
