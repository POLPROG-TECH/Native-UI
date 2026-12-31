import { Text } from '@polprog/native-ui';
import { useTheme } from '@polprog/native-ui/theme';

/**
 * The provider comes from the package root and this hook from `/theme`: if they
 * ever resolved to two copies of the library, `useTheme` would throw.
 */
export function ThemeProbe() {
  const { isDark } = useTheme();

  return (
    <Text variant="caption" color="textSecondary" testID="theme-probe">
      {isDark ? 'Dark theme, read through the subpath' : 'Light theme, read through the subpath'}
    </Text>
  );
}
