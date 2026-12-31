import type { StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { AvatarImage, AvatarInitials } from './avatar/AvatarContent';
import { resolveInitials } from './avatar/initials';
import { AVATAR_SIZE, type AvatarSize } from './avatar/types';
import { useAvatarSource } from './avatar/useAvatarSource';

export type { AvatarSize } from './avatar/types';

export interface AvatarProps {
  /** Photo. Until there is one, or when it cannot be loaded, the initials show. */
  source?: { uri: string } | number;
  /** Initials to display when no image is available (1-2 characters) */
  initials?: string;
  /**
   * Full display name used to derive initials automatically when `initials`
   * is not supplied. Takes the first character of the first two words.
   */
  name?: string;
  /** Background color for initials avatar (defaults to primary) */
  color?: string;
  size?: AvatarSize;
  style?: StyleProp<ViewStyle>;
  /**
   * Accessible name. Set it when the avatar alone says who the person is; next
   * to a visible name it would only repeat the text.
   */
  accessibilityLabel?: string;
  testID?: string;
}

/**
 * Circular avatar showing an image or initials.
 */
export function Avatar({
  source,
  initials,
  name,
  color,
  size = AVATAR_SIZE.md,
  style,
  accessibilityLabel,
  testID,
}: AvatarProps) {
  const theme = useTheme();
  const { usable, onError } = useAvatarSource(source);
  const { size: dim, fontSize } = theme.components.avatar[size];
  const background = color ?? theme.colors.primary;
  const frame = { dim, background, style, accessibilityLabel, testID };

  if (usable !== undefined) {
    return <AvatarImage source={usable} onError={onError} {...frame} />;
  }

  return (
    <AvatarInitials initials={resolveInitials(initials, name)} fontSize={fontSize} {...frame} />
  );
}
