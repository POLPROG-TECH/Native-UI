/**
 * Style types are readonly since React Native 0.87, so a style built key by key
 * needs a mutable draft.
 */
export type Mutable<T> = { -readonly [K in keyof T]: T[K] };
