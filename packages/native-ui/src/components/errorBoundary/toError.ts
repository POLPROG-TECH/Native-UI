/**
 * JavaScript can throw anything, while the fallback and the crash reporter are
 * promised an `Error`.
 */
export function toError(thrown: Error): Error {
  const value: unknown = thrown;

  return typeof value === 'object' && value !== null ? thrown : new Error(String(value));
}
