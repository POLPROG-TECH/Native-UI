export function isOneOf<T extends string>(
  values: Readonly<Record<string, T>>,
  value: string,
): value is T {
  return Object.values<string>(values).includes(value);
}
