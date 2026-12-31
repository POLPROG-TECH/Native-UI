import { Heading, type HeadingProps } from '@polprog/native-ui';

export function HeadingPlayground({ children = 'Page Heading', ...props }: Partial<HeadingProps>) {
  return (
    <Heading level={1} {...props}>
      {children}
    </Heading>
  );
}
