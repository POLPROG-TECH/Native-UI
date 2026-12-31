import { SectionLabel, VStack } from '@polprog/native-ui';

export function SectionLabelTransforms() {
  return (
    <VStack gap="sm">
      <SectionLabel transform="uppercase">uppercase (default)</SectionLabel>
      <SectionLabel transform="capitalize">capitalize each word</SectionLabel>
      <SectionLabel transform="lowercase">LOWERCASE</SectionLabel>
      <SectionLabel transform="none">Leave As Written</SectionLabel>
    </VStack>
  );
}
