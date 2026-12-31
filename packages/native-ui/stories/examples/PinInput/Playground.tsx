import { useState } from 'react';
import { PinInput, Text, VStack } from '@polprog/native-ui';

const CODE_LENGTH = 4;

export function PinInputPlayground() {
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
        accessibilityLabel="Verification code"
        length={CODE_LENGTH}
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
