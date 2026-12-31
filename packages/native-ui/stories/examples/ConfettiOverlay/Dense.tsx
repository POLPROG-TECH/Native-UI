import { useState } from 'react';
import { Box, Button, ConfettiOverlay, Text, VStack } from '@polprog/native-ui';

export function ConfettiOverlayDense() {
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
        particleCount={100}
        duration={4000}
        visible={visible}
        onComplete={() => setVisible(false)}
      />
    </Box>
  );
}
