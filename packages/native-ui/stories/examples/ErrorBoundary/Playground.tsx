import { ErrorBoundary, Text, type ErrorBoundaryProps } from '@polprog/native-ui';

export function ErrorBoundaryPlayground(props: Partial<ErrorBoundaryProps>) {
  return (
    <ErrorBoundary fallback={<Text>Something went wrong. Please try again.</Text>} {...props}>
      <Text>This content is protected by ErrorBoundary.</Text>
    </ErrorBoundary>
  );
}
