import { View } from 'react-native';
import { Spinner } from '@polprog/native-ui';

export function SpinnerWithLabel() {
  return (
    <View style={{ height: 200 }}>
      <Spinner label="Loading entries..." />
    </View>
  );
}
