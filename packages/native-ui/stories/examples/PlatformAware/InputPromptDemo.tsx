import { useState } from 'react';
import { Platform } from 'react-native';
import {
  Badge,
  Button,
  Card,
  Divider,
  Heading,
  HStack,
  InputPrompt,
  Text,
  VStack,
} from '@polprog/native-ui';

export function PlatformAwareInputPromptDemo() {
  const [visible, setVisible] = useState(false);
  const [lastValue, setLastValue] = useState<string | null>(null);

  return (
    <VStack spacing="md">
      <Heading level={2}>InputPrompt</Heading>
      <Text variant="caption">
        On iOS this delegates to the native Alert.prompt API. On Android and web it renders a custom
        modal dialog.
      </Text>

      <Divider />

      <HStack spacing="sm">
        <Badge
          label={`Current: ${Platform.OS}`}
          variant={Platform.select({ web: 'info', default: 'success' })}
        />
        <Badge label={Platform.select({ ios: 'Native Alert', default: 'Modal Dialog' })} />
      </HStack>

      <Button title="Open InputPrompt" onPress={() => setVisible(true)} />

      {lastValue !== null && (
        <Card>
          <Text>
            Last submitted value: <Text style={{ fontWeight: '600' }}>{lastValue}</Text>
          </Text>
        </Card>
      )}

      <InputPrompt
        visible={visible}
        title="Rename Item"
        message="Enter a new name for this item."
        placeholder="New name..."
        onSubmit={(value) => {
          setLastValue(value);
          setVisible(false);
        }}
        onCancel={() => setVisible(false)}
      />
    </VStack>
  );
}
