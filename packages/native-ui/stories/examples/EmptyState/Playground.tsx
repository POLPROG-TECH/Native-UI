import { EmptyState, type EmptyStateProps } from '@polprog/native-ui';

export function EmptyStatePlayground(props: Partial<EmptyStateProps>) {
  return (
    <EmptyState
      icon="📋"
      title="No entries yet"
      message="Add your first entry to get started."
      {...props}
    />
  );
}
