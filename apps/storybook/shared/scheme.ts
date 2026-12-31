export const SCHEME = { light: 'light', dark: 'dark' } as const;

export type Scheme = (typeof SCHEME)[keyof typeof SCHEME];
