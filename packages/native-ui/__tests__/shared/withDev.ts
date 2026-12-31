export function withDev(run: () => void): void {
  const previous: unknown = Reflect.get(globalThis, '__DEV__');
  Reflect.set(globalThis, '__DEV__', true);

  try {
    run();
  } finally {
    Reflect.set(globalThis, '__DEV__', previous);
  }
}

export async function withDevAsync(run: () => Promise<unknown>): Promise<void> {
  const previous: unknown = Reflect.get(globalThis, '__DEV__');

  Reflect.set(globalThis, '__DEV__', true);

  try {
    await run();
  } finally {
    Reflect.set(globalThis, '__DEV__', previous);
  }
}
