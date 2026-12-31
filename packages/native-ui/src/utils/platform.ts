import { Platform } from 'react-native';

const PLATFORM = { web: 'web', ios: 'ios', android: 'android' } as const;

/** Read on every call, not once at import: tests and web builds set it late. */
export function isWeb(): boolean {
  return Platform.OS === PLATFORM.web;
}

export function isIOS(): boolean {
  return Platform.OS === PLATFORM.ios;
}

export function isAndroid(): boolean {
  return Platform.OS === PLATFORM.android;
}
