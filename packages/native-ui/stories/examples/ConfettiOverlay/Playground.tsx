import { useState } from 'react';
import {
  Box,
  Button,
  ConfettiOverlay,
  Text,
  VStack,
  type ConfettiOverlayProps,
} from '@polprog/native-ui';

export function ConfettiOverlayPlayground(props: Partial<ConfettiOverlayProps>) {
  const [visible, setVisible] = useState(false);

  return (
    <Box
      p="lg"
      bg="background"
      style={{ minHeight: 480, position: 'relative', overflow: 'hidden', borderRadius: 14 }}
    >
      <VStack gap="md" style={{ alignItems: 'center' }}>
        <Text variant="h2">🎉 You did it!</Text>
        <Text variant="body" color="textSecondary">
          Press the button to celebrate.
        </Text>
        <Button title="Trigger confetti" onPress={() => setVisible(true)} />
      </VStack>
      <ConfettiOverlay
        particleCount={40}
        duration={3000}
        {...props}
        visible={visible}
        onComplete={() => setVisible(false)}
      />
    </Box>
  );
}
