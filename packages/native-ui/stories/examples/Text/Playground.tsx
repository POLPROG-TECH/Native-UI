import { View } from 'react-native';
import { Text, type TextProps } from '@polprog/native-ui';

export function TextPlayground({
  children = 'The quick brown fox jumps over the lazy dog',
  ...props
}: Partial<TextProps>) {
  return (
    <View style={{ width: '100%', maxWidth: 640 }}>
      <Text variant="body" color="textPrimary" align="left" {...props}>
        {children}
      </Text>
    </View>
  );
}
