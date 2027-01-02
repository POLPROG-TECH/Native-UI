import { StyleSheet, View } from 'react-native';

/**
 * Takes the touches for the views under it. TalkBack finds nothing where the
 * finger meets a view with `pointerEvents: 'none'`, not even the control around it.
 */
export function TouchLayer() {
  return <View collapsable={false} style={StyleSheet.absoluteFill} />;
}
