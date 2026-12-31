import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  Heading,
  NativeUIProvider,
  ScreenContainer,
  systemFontFamilies,
  Text,
  VStack,
} from '@polprog/native-ui';

export default function App() {
  const [taps, setTaps] = useState(0);

  return (
    <SafeAreaProvider>
      <NativeUIProvider config={{ fontFamilies: systemFontFamilies }}>
        <ScreenContainer edges={['top', 'bottom']}>
          <Card>
            <VStack gap="lg">
              <Heading level={1}>Welcome</Heading>
              <Text>Taps: {taps}</Text>
              <Button title="Tap me" onPress={() => setTaps(taps + 1)} />
            </VStack>
          </Card>
        </ScreenContainer>
      </NativeUIProvider>
    </SafeAreaProvider>
  );
}
