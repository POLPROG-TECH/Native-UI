import { EmptyState, SystemIcon } from '@polprog/native-ui';

export function EmptyStateNoSearchResults() {
  return (
    <EmptyState
      icon={({ color, size }) => <SystemIcon name="search" color={color} size={size} />}
      title="No results found"
      message="Try adjusting your search or filters."
    />
  );
}
