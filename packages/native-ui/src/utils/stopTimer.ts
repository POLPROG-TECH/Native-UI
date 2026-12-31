/** React Native 0.84 types `clearTimeout` for a started timer only. */
export function stopTimer(timer: ReturnType<typeof setTimeout> | null | undefined): void {
  if (timer != null) {
    clearTimeout(timer);
  }
}
