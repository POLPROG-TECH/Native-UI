import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import type { Theme } from '../../theme/types';
import { isWeb } from '../../utils/platform';
import { isRightToLeft } from '../../utils/rightToLeft';
import { trackColorOf } from '../track/TrackEnd';

const PERCENT = 100;

export function buildRowStyle(
  theme: Theme,
  disabled: boolean,
  style: StyleProp<ViewStyle>,
): StyleProp<ViewStyle> {
  return [
    styles.row,
    { minHeight: theme.components.slider.minHeight },
    disabled && { opacity: theme.opacity.disabled },
    style,
  ];
}

export function buildTrackStyle(theme: Theme): ViewStyle {
  const tokens = theme.components.slider;

  return {
    height: tokens.trackHeight,
    borderRadius: theme.borderRadius.full,
    marginHorizontal: tokens.thumbSize / 2,
    backgroundColor: trackColorOf(theme, tokens.track),
  };
}

export function sliderFillColor({ colors, components }: Theme, color: string | undefined): string {
  return color ?? components.slider.fillColor ?? colors.primaryControl;
}

export function buildFillStyle(theme: Theme, fraction: number, color: string): ViewStyle {
  return {
    width: `${fraction * PERCENT}%`,
    borderRadius: theme.borderRadius.full,
    backgroundColor: color,
  };
}

type ThumbSides = readonly ['start', 'marginStart'] | WebThumbSides;
type WebThumbSides = readonly ['left', 'marginLeft'] | readonly ['right', 'marginRight'];

/** In a browser `start` ignores the direction of the page, which the drag and the fill follow. */
export function thumbSides(): ThumbSides {
  if (!isWeb()) {
    return ['start', 'marginStart'];
  }

  return isRightToLeft() ? ['right', 'marginRight'] : ['left', 'marginLeft'];
}

/**
 * The negative margin pulls the thumb back by the same share of its own width,
 * which gives `fraction * (rowWidth - thumbSize)` without measuring the row.
 */
export function placeFromStart(fraction: number, thumbSize: number): ViewStyle {
  const [side, margin] = thumbSides();

  return { [side]: `${fraction * PERCENT}%`, [margin]: -fraction * thumbSize };
}

export function buildThumbStyle(theme: Theme): StyleProp<ViewStyle> {
  const tokens = theme.components.slider;

  return [
    theme.elevation[tokens.thumbElevation],
    {
      width: tokens.thumbSize,
      height: tokens.thumbSize,
      borderRadius: tokens.thumbSize / 2,
      borderWidth: tokens.thumbBorderWidth,
      borderColor: theme.colors.controlBorder,
      backgroundColor: theme.colors.controlThumb,
    },
  ];
}

export function buildValueStyle(theme: Theme): StyleProp<ViewStyle> {
  const { paddingHorizontal, paddingVertical, radius, elevation } = theme.components.tooltip;

  return [
    theme.elevation[elevation],
    {
      paddingHorizontal,
      paddingVertical,
      borderRadius: radius,
      marginBottom: theme.components.slider.valueOffset,
      backgroundColor: theme.colors.inverseSurface,
    },
  ];
}

export const styles = StyleSheet.create({
  visual: {
    justifyContent: 'center',
  },
  row: {
    justifyContent: 'center',
  },
  fill: {
    height: '100%',
  },
  thumbBox: {
    position: 'absolute',
  },
});
