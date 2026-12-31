import { useState } from 'react';
import { PinInput, Text, VStack } from '@polprog/native-ui';

const CODE_LENGTH = 4;
const EXPECTED_CODE = '4821';

export function PinInputInvalid() {
  const [code, setCode] = useState('1234');
  const isWrong = code.length === CODE_LENGTH && code !== EXPECTED_CODE;
  const hint = code === EXPECTED_CODE ? 'The code is correct.' : `Try ${EXPECTED_CODE}.`;

  return (
    <VStack gap="xs">
      <PinInput
        accessibilityLabel={
          isWrong ? 'Verification code, the code is incorrect' : 'Verification code'
        }
        value={code}
        onChangeText={setCode}
        length={CODE_LENGTH}
        invalid={isWrong}
      />
      <Text
        variant="caption"
        color={isWrong ? 'error' : 'textTertiary'}
        accessibilityLiveRegion="polite"
      >
        {isWrong ? 'The code is incorrect.' : hint}
      </Text>
    </VStack>
  );
}
