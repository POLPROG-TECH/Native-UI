import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { strokeOf } from './systemIcon/glyphGeometry';
import { GLYPH_RENDERERS, type SystemIconName } from './systemIcon/glyphs';
import { hiddenFromAccessibility } from '../utils/hiddenFromAccessibility';

export type { SystemIconName } from './systemIcon/glyphs';

export interface SystemIconProps {
  name: SystemIconName;
  /** Edge length of the square icon box. @default theme.iconSize.md */
  size?: number;
  /** Stroke color. @default theme.colors.textPrimary */
  color?: string;
  /** Stroke thickness as a fraction of `size`. @default 0.12 */
  strokeRatio?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Small set of interface glyphs drawn with plain Views. Unlike Unicode
 * characters (`✕`, `✓`, `▼`), they render identically on iOS and Android,
 * follow the theme color, scale with `size`, and never depend on the active
 * font. Decorative by default: hidden from screen readers, so the owning
 * control supplies the accessible name.
 */
export function SystemIcon(props: SystemIconProps) {
  const { name, strokeRatio } = props;
  const theme = useTheme();
  const box = props.size ?? theme.iconSize.md;
  const color = props.color ?? theme.colors.textPrimary;
  const stroke = strokeOf(box, strokeRatio);

  return (
    <View
      testID={props.testID}
      style={[styles.box, { width: box, height: box }, props.style]}
      {...hiddenFromAccessibility}
    >
      {GLYPH_RENDERERS[name]({ box, stroke, color })}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
