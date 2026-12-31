export const STATUS_TAG = {
  new: 'new',
  beta: 'beta',
  stable: 'stable',
  deprecated: 'deprecated',
  nativeOnly: 'native-only',
} as const;

export type StatusTag = (typeof STATUS_TAG)[keyof typeof STATUS_TAG];
