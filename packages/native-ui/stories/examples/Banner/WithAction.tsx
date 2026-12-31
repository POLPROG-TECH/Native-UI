import { useState } from 'react';
import { Banner, Text, type BannerProps } from '@polprog/native-ui';

export function BannerWithAction(props: Partial<BannerProps>) {
  const [retries, setRetries] = useState(0);

  return (
    <>
      <Banner
        variant="warning"
        title="Offline"
        message="Changes will sync when you reconnect."
        action={{ label: 'Retry now', onPress: () => setRetries((count) => count + 1) }}
        {...props}
      />
      {retries > 0 && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Retries: {retries}
        </Text>
      )}
    </>
  );
}
