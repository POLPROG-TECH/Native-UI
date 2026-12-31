import { Badge, Card, Divider, Heading, HStack, Text, VStack } from '@polprog/native-ui';

export function PlatformAwarePlatformPatterns() {
  return (
    <VStack spacing="md">
      <Heading level={2}>Platform Behavior Reference</Heading>
      <Text variant="caption">How each platform-aware component adapts its behavior.</Text>

      <Divider />

      {[
        {
          name: 'InputPrompt',
          ios: 'Uses native Alert.prompt for OS-level dialog',
          android: 'Renders a custom modal with TextInput',
          web: 'Renders a custom modal with TextInput',
        },
        {
          name: 'DatePickerInput',
          ios: 'Compact system picker',
          android: 'System dialogs, date first and then time',
          web: 'Read-only text, no native picker',
        },
        {
          name: 'PinInput',
          ios: 'Code from an SMS offered above the keyboard',
          android: 'SMS code autofill',
          web: 'One-time code autofill where the browser supports it',
        },
        {
          name: 'KeyboardLiftedFooter',
          ios: 'Stays in place unless enabled',
          android: 'Lifts above the keyboard',
          web: 'Normal page flow',
        },
        {
          name: 'Slider',
          ios: 'Drag and VoiceOver gestures',
          android: 'Drag and TalkBack gestures',
          web: 'Drag, arrow, Home and End keys',
        },
      ].map((item) => (
        <Card key={item.name}>
          <VStack spacing="xs">
            <Text variant="body" style={{ fontWeight: '700' }}>
              {item.name}
            </Text>
            <HStack spacing="xs" style={{ flexWrap: 'wrap' }}>
              <Badge label="iOS" variant="info" />
              <Text variant="caption" style={{ flexShrink: 1 }}>
                {item.ios}
              </Text>
            </HStack>
            <HStack spacing="xs" style={{ flexWrap: 'wrap' }}>
              <Badge label="Android" variant="success" />
              <Text variant="caption" style={{ flexShrink: 1 }}>
                {item.android}
              </Text>
            </HStack>
            <HStack spacing="xs" style={{ flexWrap: 'wrap' }}>
              <Badge label="Web" />
              <Text variant="caption" style={{ flexShrink: 1 }}>
                {item.web}
              </Text>
            </HStack>
          </VStack>
        </Card>
      ))}
    </VStack>
  );
}
