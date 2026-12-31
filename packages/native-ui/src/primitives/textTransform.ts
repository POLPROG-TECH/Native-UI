/** Letter case of a title. `none` keeps it as written. */
export const TEXT_TRANSFORM = {
  uppercase: 'uppercase',
  lowercase: 'lowercase',
  capitalize: 'capitalize',
  none: 'none',
} as const;

export type TextTransform = (typeof TEXT_TRANSFORM)[keyof typeof TEXT_TRANSFORM];

export type NativeTextTransform = Exclude<TextTransform, typeof TEXT_TRANSFORM.none>;

export function nativeTextTransform(transform: TextTransform): NativeTextTransform | undefined {
  return transform === TEXT_TRANSFORM.none ? undefined : transform;
}
