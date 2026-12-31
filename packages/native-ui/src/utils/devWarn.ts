export function devWarn(message: string): void {
  if (!__DEV__) {
    return;
  }

  /* eslint-disable-next-line no-console */
  console.warn(`[native-ui] ${message}`);
}
