import { useState } from 'react';
import { PinInput, Text, VStack } from '@polprog/native-ui';

export function PinInputDisabled() {
  const [code, setCode] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  const handleChange = (nextCode: string) => {
    setCode(nextCode);
    setIsComplete(false);
  };

  return (
    <VStack gap="sm">
      <PinInput
        accessibilityLabel="Verification code"
        length={4}
        disabled
        value={code}
        onChangeText={handleChange}
        onComplete={() => setIsComplete(true)}
      />
      <Text variant="caption" color="textTertiary" accessibilityLiveRegion="polite">
        {isComplete ? 'Code complete' : 'Enter the code from the message'}
      </Text>
    </VStack>
  );
}
