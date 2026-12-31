import { SectionLabel, type SectionLabelProps } from '@polprog/native-ui';

export function SectionLabelPlayground({
  children = 'Account',
  ...props
}: Partial<SectionLabelProps>) {
  return (
    <SectionLabel transform="uppercase" {...props}>
      {children}
    </SectionLabel>
  );
}
