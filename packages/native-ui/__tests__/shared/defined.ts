export function defined<T>(value: T | null | undefined, what = 'value'): T {
  if (value == null) {
    throw new Error(`Expected ${what} to be defined.`);
  }

  return value;
}
