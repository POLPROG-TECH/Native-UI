import type React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { Text } from '../primitives/Text';
import { StatTileCaption, StatTileValue } from './statTile/StatTileParts';
import {
  STAT_TILE_ALIGN,
  STAT_TILE_SIZE,
  STAT_TILE_TONE,
  type StatTileAlign,
  type StatTileSize,
  type StatTileTone,
} from './statTile/types';
export type { StatTileTone, StatTileSize } from './statTile/types';

export interface StatTileProps {
  /** Uppercase label rendered above the value (e.g. "TIME", "SCORE"). */
  label: string;
  /** Primary value - typically a short numeric string ("01:24", "358"). */
  value: React.ReactNode;
  /** Optional subtitle rendered below the value (e.g. "best: 02:13"). */
  caption?: string;
  /**
   * Visual tone. Controls the value color.
   * @default 'neutral'
   */
  tone?: StatTileTone;
  /**
   * Size preset. Affects label/value typography.
   * @default 'md'
   */
  size?: StatTileSize;
  /**
   * Text alignment.
   * @default 'center'
   */
  align?: StatTileAlign;
  /** Whether the value uses tabular-nums (monospaced figures). @default true */
  mono?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * A value given as an element has no text to read, so its parts then stay
 * separate for screen readers.
 */
function useTileAccessibility({ label, value, caption }: StatTileProps) {
  const { labels } = useTheme();

  if (typeof value !== 'string' && typeof value !== 'number') {
    return {};
  }

  const phrase = labels.statValue(label, String(value));

  return {
    accessible: true,
    accessibilityRole: 'text' as const,
    accessibilityLabel: caption ? `${phrase}, ${caption}` : phrase,
  };
}

/**
 * Compact statistic tile - "LABEL" on top, bold value below, optional caption.
 *
 * Designed for score/result grids (Time · Moves · Score), dashboards, and
 * social-share cards. Stays visually consistent with `Card` content density.
 * Spacing comes from `theme.components.statTile`.
 *
 * The tile has `flex: 1`, so tiles placed side by side share the width. Inside
 * a box of a wrapping row it would grow to the height of all lines on iOS and
 * Android: pass `style={{ flex: 0 }}` there.
 *
 * @example
 * ```tsx
 * <StatTile label="TIME" value="01:24" />
 * <StatTile label="BEST" value="358" caption="new record" tone="success" />
 * ```
 */
export function StatTile({
  label,
  value,
  caption,
  tone = STAT_TILE_TONE.neutral,
  size = STAT_TILE_SIZE.md,
  align = STAT_TILE_ALIGN.center,
  mono = true,
  style,
  testID,
}: StatTileProps) {
  const accessibility = useTileAccessibility({ label, value, caption });
  const alignItems = align === STAT_TILE_ALIGN.center ? 'center' : 'flex-start';

  return (
    <View style={[styles.container, { alignItems }, style]} testID={testID} {...accessibility}>
      <Text variant="overline" color="textTertiary" style={styles.label}>
        {label}
      </Text>
      <StatTileValue value={value} tone={tone} size={size} mono={mono} />
      {caption ? <StatTileCaption caption={caption} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 0,
  },
  label: {
    maxWidth: '100%',
  },
});
