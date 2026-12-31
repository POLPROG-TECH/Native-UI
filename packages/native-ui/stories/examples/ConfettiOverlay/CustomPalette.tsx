import { useState } from 'react';
import { Box, Button, ConfettiOverlay, Text, VStack } from '@polprog/native-ui';

const PALETTE = ['#FF3366', '#FF9933', '#FFCC00', '#33CC66', '#3399FF', '#9933FF'];

export function ConfettiOverlayCustomPalette() {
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
        particleCount={60}
        duration={3500}
        colors={PALETTE}
        visible={visible}
        onComplete={() => setVisible(false)}
      />
    </Box>
  );
}
