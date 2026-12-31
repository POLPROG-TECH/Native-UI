const ANSWER_DELAY_MS = 600;

export function wait(delayMs = ANSWER_DELAY_MS): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, delayMs);
  });
}

export async function answer<T>(value: T, { isFailing = false } = {}): Promise<T> {
  await wait();

  if (isFailing) {
    throw new Error('Simulated failure');
  }

  return value;
}
