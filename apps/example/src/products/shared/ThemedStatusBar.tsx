import { useTheme } from '@polprog/native-ui';
import { StatusBar } from 'react-native';

export function ThemedStatusBar() {
  const { isDark } = useTheme();

  return <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />;
}
