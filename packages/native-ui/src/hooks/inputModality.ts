import { isWeb } from '../utils/platform';
import { getWebDocument } from '../utils/webDocument';

let keyboardInput = false;
let installed = false;

/**
 * React Native Web styles cannot express `:focus-visible`, so the latest kind
 * of input is recorded here.
 */
export function trackInputModality(): void {
  const target = getWebDocument();

  if (installed || target === null) {
    return;
  }

  installed = true;
  target.addEventListener(
    'keydown',
    () => {
      keyboardInput = true;
    },
    true,
  );
  target.addEventListener(
    'pointerdown',
    () => {
      keyboardInput = false;
    },
    true,
  );
}

export function lastInputWasKeyboard(): boolean {
  return !isWeb() || keyboardInput;
}
