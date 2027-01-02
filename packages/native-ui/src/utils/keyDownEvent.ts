/** React Native has no type for `onKeyDown`, which a browser calls. */
export interface KeyDownEvent {
  nativeEvent: { key: string };
  preventDefault: () => void;
}
