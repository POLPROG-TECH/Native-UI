import { useState } from 'react';
import { Button, HStack, Popover, Text, VStack } from '@polprog/native-ui';

export function PopoverControlled() {
  const [isOpen, setOpen] = useState(false);

  return (
    <HStack gap="md">
      <Popover
        visible={isOpen}
        onVisibleChange={setOpen}
        trigger={(trigger) => <Button title="New report" {...trigger} />}
        showArrow
        style={{ width: 240 }}
        testID="tip"
      >
        <VStack gap="sm">
          <Text variant="bodySmall">Reports are here now. You can also open this from code.</Text>
          <Button title="Got it" size="sm" variant="secondary" onPress={() => setOpen(false)} />
        </VStack>
      </Popover>
      <Button title="Show the tip" variant="ghost" onPress={() => setOpen(true)} />
    </HStack>
  );
}
