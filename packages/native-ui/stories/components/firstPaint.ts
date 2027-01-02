export function nextFrame(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => resolve());
  });
}

/** A new component listens to fingers and keys only after it was painted for the first time. */
export async function firstPaint(): Promise<void> {
  await nextFrame();
  await nextFrame();
}
