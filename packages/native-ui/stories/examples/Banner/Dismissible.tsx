import { useState } from 'react';
import { Banner, Button } from '@polprog/native-ui';

export function BannerDismissible() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return (
      <Button title="Show the banner again" variant="secondary" onPress={() => setVisible(true)} />
    );
  }

  return (
    <Banner
      variant="success"
      message="Your profile was updated."
      onDismiss={() => setVisible(false)}
      testID="profile-banner"
    />
  );
}
