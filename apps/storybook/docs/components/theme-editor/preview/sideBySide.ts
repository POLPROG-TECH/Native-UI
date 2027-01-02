import { StyleSheet } from 'react-native';

const LEAST_BUTTON_WIDTH = 128;

/** Two buttons share a row, and stand one under the other where their text would be cut. */
export const sideBySide = StyleSheet.create({
  button: { flexGrow: 1, flexBasis: LEAST_BUTTON_WIDTH },
});
