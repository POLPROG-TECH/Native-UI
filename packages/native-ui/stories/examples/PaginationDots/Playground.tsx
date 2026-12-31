import { PaginationDots, type PaginationDotsProps } from '@polprog/native-ui';

export function PaginationDotsPlayground(props: Partial<PaginationDotsProps>) {
  return (
    <PaginationDots
      count={5}
      current={1}
      dotWidth={5}
      activeWidth={16}
      height={5}
      gap={6}
      animated
      {...props}
    />
  );
}
