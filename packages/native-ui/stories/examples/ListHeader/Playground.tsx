import { ListHeader, type ListHeaderProps } from '@polprog/native-ui';

export function ListHeaderPlayground(props: Partial<ListHeaderProps>) {
  return <ListHeader title="Settings" subtitle="Manage your preferences" {...props} />;
}
