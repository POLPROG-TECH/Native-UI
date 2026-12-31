import { Input, Text, VStack } from '@polprog/native-ui';

export function InputDisabled() {
  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Input label="Username" value="johndoe" editable={false} />
      <Text variant="caption" color="textTertiary">
        Disabled inputs have reduced opacity and cannot be edited
      </Text>
    </VStack>
  );
}
