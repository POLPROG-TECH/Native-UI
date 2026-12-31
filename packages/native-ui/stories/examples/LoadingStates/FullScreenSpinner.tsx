import { View } from 'react-native';
import { Spinner } from '@polprog/native-ui';

export function LoadingStatesFullScreenSpinner() {
  return (
    <View
      style={{
        height: 300,
        borderWidth: 1,
        borderColor: 'rgba(127,127,127,0.2)',
        borderRadius: 14,
        overflow: 'hidden',
      }}
    >
      <Spinner label="Loading your data..." />
    </View>
  );
}
