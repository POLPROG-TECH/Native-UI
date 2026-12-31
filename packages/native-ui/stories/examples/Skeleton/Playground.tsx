import { Skeleton, type SkeletonProps } from '@polprog/native-ui';

export function SkeletonPlayground(props: Partial<SkeletonProps>) {
  return <Skeleton width={200} height={20} borderRadius={10} {...props} />;
}
