import { useState } from 'react';
import { PinInput, Text, VStack } from '@polprog/native-ui';

const CODE_LENGTH = 4;

export function PinInputSecure() {
  const [code, setCode] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  const handleChange = (nextCode: string) => {
    setCode(nextCode);

    if (nextCode.length < CODE_LENGTH) {
      setIsComplete(false);
    }
  };

  return (
    <VStack gap="sm">
      <PinInput
        accessibilityLabel="PIN"
        length={CODE_LENGTH}
        purpose="pin"
        secure
        value={code}
        onChangeText={handleChange}
        onComplete={() => setIsComplete(true)}
      />
      <Text variant="caption" color="textTertiary" accessibilityLiveRegion="polite">
        {isComplete ? 'PIN complete' : 'Enter your PIN'}
      </Text>
    </VStack>
  );
}
