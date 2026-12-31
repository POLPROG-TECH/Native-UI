/**
 * Only for closed records of this package: an object from outside may have more
 * keys than its type says.
 */
export function typedKeys<T extends object>(value: T): Extract<keyof T, string>[] {
  return Object.keys(value).filter((key): key is Extract<keyof T, string> => key in value);
}
