import { ListHeader, VStack } from '@polprog/native-ui';

export function ListHeaderTransform() {
  return (
    <VStack gap="md">
      <ListHeader title="settings" transform="uppercase" />
      <ListHeader title="SETTINGS" transform="lowercase" />
      <ListHeader title="my account settings" transform="capitalize" />
      <ListHeader
        title="Settings"
        transform={(s) => `⚙ ${s} ⚙`}
        subtitle="Custom function transform"
      />
    </VStack>
  );
}
