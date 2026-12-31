import { ScreenContainer, Text, type ScreenContainerProps } from '@polprog/native-ui';

export function ScreenContainerPlayground(props: Partial<ScreenContainerProps>) {
  return (
    <ScreenContainer padded {...props}>
      <Text>Screen content goes here.</Text>
    </ScreenContainer>
  );
}
