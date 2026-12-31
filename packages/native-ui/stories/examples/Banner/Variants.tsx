import { Banner, VStack } from '@polprog/native-ui';

export function BannerVariants() {
  return (
    <VStack gap="sm">
      <Banner variant="info" message="A new version is available." />
      <Banner variant="success" title="Backup complete" message="All files are stored safely." />
      <Banner variant="warning" title="Offline" message="Changes will sync when you reconnect." />
      <Banner variant="error" title="Payment failed" message="The card was declined." />
    </VStack>
  );
}
