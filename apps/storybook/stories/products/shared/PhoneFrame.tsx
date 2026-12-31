import { Toast } from '@polprog/native-ui';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <View style={styles.phone}>
      {children}
      <Toast />
    </View>
  );
}

const styles = StyleSheet.create({
  phone: { alignSelf: 'center', height: 760, maxWidth: 420, width: '100%' },
});
