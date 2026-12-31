import { Image, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../../theme';
import { FONT_WEIGHT } from '../../tokens/fonts';
import { getContrastText } from '../../tokens/colors';
import type { AvatarSource } from './useAvatarSource';

interface AvatarFrameProps {
  dim: number;
  background: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  testID?: string;
}

function circleStyle(dim: number, background: string): ViewStyle {
  return {
    width: dim,
    height: dim,
    borderRadius: dim / 2,
    backgroundColor: background,
    overflow: 'hidden',
  };
}

interface AvatarImageProps extends AvatarFrameProps {
  source: AvatarSource;
  onError: () => void;
}

export function AvatarImage({
  source,
  onError,
  dim,
  background,
  style,
  accessibilityLabel,
  testID,
}: AvatarImageProps) {
  const theme = useTheme();

  return (
    <View testID={testID} style={[circleStyle(dim, background), style]}>
      <Image
        source={source}
        onError={onError}
        style={styles.image}
        accessible={accessibilityLabel !== undefined}
        accessibilityRole="image"
        accessibilityLabel={accessibilityLabel ?? theme.labels.avatar}
      />
    </View>
  );
}

interface AvatarInitialsProps extends AvatarFrameProps {
  initials: string;
  fontSize: number;
}

export function AvatarInitials({
  initials,
  fontSize,
  dim,
  background,
  style,
  accessibilityLabel,
  testID,
}: AvatarInitialsProps) {
  const { colors } = useTheme();
  const ink = background === colors.primary ? colors.onPrimary : getContrastText(background);

  return (
    <View
      testID={testID}
      style={[circleStyle(dim, background), styles.initialsContainer, style]}
      accessible={accessibilityLabel !== undefined}
      accessibilityLabel={accessibilityLabel ?? initials}
    >
      <Text style={{ color: ink, fontSize, fontWeight: FONT_WEIGHT.semiBold, lineHeight: dim }}>
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
  initialsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
