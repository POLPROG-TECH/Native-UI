import { useState } from 'react';
import { TextArea, VStack } from '@polprog/native-ui';

function SizedTextArea({ lines }: { lines: number }) {
  const [text, setText] = useState('');

  return (
    <TextArea
      label={`${lines} lines`}
      placeholder={`TextArea with ${lines} visible lines`}
      lines={lines}
      value={text}
      onChangeText={setText}
    />
  );
}

export function TextAreaDifferentHeights() {
  return (
    <VStack gap="lg" style={{ maxWidth: 400 }}>
      {[2, 4, 6, 8].map((lines) => (
        <SizedTextArea key={lines} lines={lines} />
      ))}
    </VStack>
  );
}
