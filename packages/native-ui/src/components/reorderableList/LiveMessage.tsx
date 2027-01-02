import { StyleSheet, Text } from 'react-native';

/** Read out by screen readers when it changes, and seen by nobody. */
export function LiveMessage({ children }: { children: string }) {
  return (
    <Text accessibilityLiveRegion="polite" style={styles.message}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  message: {
    position: 'absolute',
    width: 1,
    height: 1,
    overflow: 'hidden',
    color: 'transparent',
  },
});
