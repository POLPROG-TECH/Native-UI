import { Divider, Text, VStack, type DividerProps } from '@polprog/native-ui';

export function DividerPlayground(props: Partial<DividerProps>) {
  return (
    <VStack gap="md" style={{ maxWidth: 400 }}>
      <Text variant="body">Content above divider</Text>
      <Divider inset={0} {...props} />
      <Text variant="body">Content below divider</Text>
    </VStack>
  );
}
