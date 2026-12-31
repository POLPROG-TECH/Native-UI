import type React from 'react';
import { devWarn } from '../../utils/devWarn';

export type NativePickerComponent = React.ComponentType<Record<string, unknown>>;

function isComponent(value: unknown): value is NativePickerComponent {
  return typeof value === 'function' || (typeof value === 'object' && value !== null);
}

function loadNativePicker(): NativePickerComponent | null {
  try {
    const module: unknown = require('@react-native-community/datetimepicker');

    if (typeof module !== 'object' || module === null || !('default' in module)) {
      return null;
    }

    return isComponent(module.default) ? module.default : null;
  } catch {
    return null;
  }
}

function loadPickerVersion(): string {
  try {
    const manifest: unknown = require('@react-native-community/datetimepicker/package.json');

    if (typeof manifest !== 'object' || manifest === null || !('version' in manifest)) {
      return '';
    }

    return String(manifest.version);
  } catch {
    return '';
  }
}

/**
 * 9.0 knows only `onChange`; from 9.1 on the picker warns about it and gives
 * every outcome its own listener.
 */
const SINGLE_LISTENER_VERSION = '9.0.';

const nativePicker = loadNativePicker();
const hasOneListenerPerOutcome = !loadPickerVersion().startsWith(SINGLE_LISTENER_VERSION);

let wasPeerWarningEmitted = false;

export function emitPeerWarning(): void {
  if (!__DEV__ || nativePicker || wasPeerWarningEmitted) {
    return;
  }

  wasPeerWarningEmitted = true;

  devWarn(
    'DatePickerInput: @react-native-community/datetimepicker is not installed. ' +
      'The component will render a read-only text fallback. ' +
      'Install it with: npm install @react-native-community/datetimepicker ' +
      '(or `npx expo install @react-native-community/datetimepicker` in Expo apps).',
  );
}

export function getNativePicker(): NativePickerComponent | null {
  return nativePicker;
}

export function reportsEachOutcome(): boolean {
  return hasOneListenerPerOutcome;
}
