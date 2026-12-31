import { View } from 'react-native';
import { Spinner } from '@polprog/native-ui';

export function SpinnerDefault() {
  return (
    <View style={{ height: 200 }}>
      <Spinner />
    </View>
  );
}
