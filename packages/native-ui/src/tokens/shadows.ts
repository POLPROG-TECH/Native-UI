import { Platform, type BoxShadowValue, type ViewStyle } from 'react-native';
import { withAlpha } from './colorUtils';

export interface ShadowSpec {
  color: string;
  y: number;
  radius: number;
  opacity: number;
  /** Android draws its own shadow, which also lifts the view above its neighbors. */
  androidElevation: number;
}

/** What iOS calls the radius of a shadow is half of the blur in CSS. */
const BLUR_PER_RADIUS = 2;

/** One shadow that looks the same on iOS and in a browser. */
export function platformShadow(spec: ShadowSpec): ViewStyle {
  const { color, y, radius, opacity, androidElevation } = spec;

  return Platform.select<ViewStyle>({
    ios: {
      shadowColor: color,
      shadowOffset: { width: 0, height: y },
      shadowOpacity: opacity,
      shadowRadius: radius,
    },
    android: { elevation: androidElevation },
    default: {
      boxShadow: [
        {
          offsetX: 0,
          offsetY: y,
          blurRadius: radius * BLUR_PER_RADIUS,
          color: withAlpha(color, opacity),
        },
      ],
    },
  });
}

export interface ShadowLayer {
  y: number;
  blur: number;
  /** Negative keeps a wide shadow from showing at the sides. */
  spread?: number;
  opacity: number;
  color?: string;
  /** Draws the layer inside the edge, like light that falls on it. */
  inset?: boolean;
}

/**
 * A close, sharp layer holds the element on the page and a wide, soft one lifts
 * it. One layer alone has to choose between the two.
 */
export function layeredShadow(color: string, layers: ReadonlyArray<ShadowLayer>): ViewStyle {
  const boxShadow = layers.map((layer): BoxShadowValue => ({
    offsetX: 0,
    offsetY: layer.y,
    blurRadius: layer.blur,
    spreadDistance: layer.spread ?? 0,
    color: withAlpha(layer.color ?? color, layer.opacity),
    inset: layer.inset ?? false,
  }));

  return { boxShadow };
}

/** The shadows of the library are always lists and never CSS text. */
function layersOf({ boxShadow }: ViewStyle): ReadonlyArray<BoxShadowValue> {
  return typeof boxShadow === 'object' ? boxShadow : [];
}

/** Draws both shadows, the upper one on top. In a plain style the last one would win. */
export function joinShadows(upper: ViewStyle, lower: ViewStyle): ViewStyle {
  return { ...upper, ...lower, boxShadow: [...layersOf(upper), ...layersOf(lower)] };
}
