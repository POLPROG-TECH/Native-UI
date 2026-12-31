import { useState } from 'react';
import {
  Box,
  Divider,
  Heading,
  HStack,
  PressableScale,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';

const SectionLabel = ({ children }: { children: string }) => (
  <Text
    variant="caption"
    color="textSecondary"
    style={{
      fontSize: 11,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginTop: 24,
      marginBottom: 8,
    }}
  >
    {children}
  </Text>
);

export function WebCompatibilityAllPrimitives() {
  const [lastAction, setLastAction] = useState('');

  const theme = useTheme();

  return (
    <VStack spacing="md">
      <Heading level={2}>Primitives</Heading>

      <SectionLabel>Box</SectionLabel>
      <Box
        padding="md"
        borderRadius="md"
        style={{ backgroundColor: theme.colors.surfaceSecondary }}
      >
        <Text>Box with padding and border radius</Text>
      </Box>

      <SectionLabel>VStack & HStack</SectionLabel>
      <VStack spacing="sm">
        <HStack spacing="sm">
          <Box padding="sm" style={{ backgroundColor: theme.colors.primaryLight, flex: 1 }}>
            <Text>HStack 1</Text>
          </Box>
          <Box padding="sm" style={{ backgroundColor: theme.colors.primaryLight, flex: 1 }}>
            <Text>HStack 2</Text>
          </Box>
          <Box padding="sm" style={{ backgroundColor: theme.colors.primaryLight, flex: 1 }}>
            <Text>HStack 3</Text>
          </Box>
        </HStack>
      </VStack>

      <SectionLabel>Text</SectionLabel>
      <Text variant="body">Body text</Text>
      <Text variant="caption">Caption text</Text>

      <SectionLabel>Heading</SectionLabel>
      <Heading level={1}>Heading 1</Heading>
      <Heading level={2}>Heading 2</Heading>
      <Heading level={3}>Heading 3</Heading>

      <SectionLabel>Divider</SectionLabel>
      <Divider />

      <SectionLabel>PressableScale</SectionLabel>
      <PressableScale onPress={() => setLastAction('PressableScale')}>
        <Box padding="md" borderRadius="md" style={{ backgroundColor: theme.colors.primaryLight }}>
          <Text>Tap me (scales on press)</Text>
        </Box>
      </PressableScale>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}
