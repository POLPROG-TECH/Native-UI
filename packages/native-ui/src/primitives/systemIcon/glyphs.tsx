import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { leftToRightProps } from '../../utils/leftToRightProps';
import { isRightToLeft } from '../../utils/rightToLeft';
import { CHECK_STROKES, strokeStyle } from './checkStrokes';
import type { GlyphGeometry } from './glyphGeometry';

/**
 * Rotation of the L-shaped pair of strokes, and the direction that moves its
 * visual center to the middle of the box.
 */
const CHEVRON_GEOMETRY = {
  chevronDown: { rotate: '45deg', nudgeX: 0, nudgeY: -1 },
  chevronUp: { rotate: '-135deg', nudgeX: 0, nudgeY: 1 },
  chevronRight: { rotate: '-45deg', nudgeX: -1, nudgeY: 0 },
  chevronLeft: { rotate: '135deg', nudgeX: 1, nudgeY: 0 },
} as const;

type ChevronName = keyof typeof CHEVRON_GEOMETRY;

const MIRRORED_CHEVRON: Partial<Record<ChevronName, ChevronName>> = {
  chevronLeft: 'chevronRight',
  chevronRight: 'chevronLeft',
};

const CROSS_LENGTH = 0.9;
const CHEVRON_ARM = 0.5;
const CHEVRON_NUDGE = 0.125;
const BAR_LENGTH = 0.5;
const DOT_GAP = 0.12;
const PLUS_LENGTH = 0.8;
const LENS_DIAMETER = 0.62;
const LENS_SHIFT = -0.1;
const HANDLE_LENGTH = 0.4;
const HANDLE_SHIFT = 0.26;
const MORE_DOT = 0.18;
const MORE_GAP = 0.1;
const GRIP_GAP = 0.14;

function bar({ stroke, color }: GlyphGeometry, length: number, rotate: string): ViewStyle {
  return {
    position: 'absolute',
    width: length,
    height: stroke,
    borderRadius: stroke / 2,
    backgroundColor: color,
    transform: [{ rotate }],
  };
}

function renderCross(geometry: GlyphGeometry) {
  const length = geometry.box * CROSS_LENGTH;

  return (
    <>
      <View style={bar(geometry, length, '45deg')} />
      <View style={bar(geometry, length, '-45deg')} />
    </>
  );
}

/**
 * The strokes are rotated borders. React Native swaps left and right ones in a
 * right-to-left app, which would turn a chevron by 90 degrees.
 */
function renderCorner({ stroke, color }: GlyphGeometry, shape: ViewStyle) {
  return (
    <View
      {...leftToRightProps({
        borderColor: color,
        borderRightWidth: stroke,
        borderBottomWidth: stroke,
        ...shape,
      })}
    />
  );
}

function renderCheck(geometry: GlyphGeometry) {
  return (
    <View {...leftToRightProps(StyleSheet.absoluteFill)}>
      <View style={strokeStyle(CHECK_STROKES.short, geometry)} />
      <View style={strokeStyle(CHECK_STROKES.long, geometry)} />
    </View>
  );
}

function renderChevron(name: ChevronName, geometry: GlyphGeometry) {
  const arm = geometry.box * CHEVRON_ARM;
  const nudge = geometry.box * CHEVRON_NUDGE;
  const shown = isRightToLeft() ? (MIRRORED_CHEVRON[name] ?? name) : name;
  const { rotate, nudgeX, nudgeY } = CHEVRON_GEOMETRY[shown];

  return renderCorner(geometry, {
    width: arm,
    height: arm,
    transform: [{ translateX: nudgeX * nudge }, { translateY: nudgeY * nudge }, { rotate }],
  });
}

function dotStyle(stroke: number, color: string): ViewStyle {
  return { width: stroke, height: stroke, borderRadius: stroke / 2, backgroundColor: color };
}

function stemStyle({ box, stroke, color }: GlyphGeometry): ViewStyle {
  return { ...dotStyle(stroke, color), height: box * BAR_LENGTH };
}

function renderAlert(geometry: GlyphGeometry) {
  return (
    <View style={[styles.column, { gap: geometry.box * DOT_GAP }]}>
      <View style={stemStyle(geometry)} />
      <View style={dotStyle(geometry.stroke, geometry.color)} />
    </View>
  );
}

function renderInfo(geometry: GlyphGeometry) {
  return (
    <View style={[styles.column, { gap: geometry.box * DOT_GAP }]}>
      <View style={dotStyle(geometry.stroke, geometry.color)} />
      <View style={stemStyle(geometry)} />
    </View>
  );
}

function renderMinus(geometry: GlyphGeometry) {
  return <View style={bar(geometry, geometry.box * PLUS_LENGTH, '0deg')} />;
}

function renderPlus(geometry: GlyphGeometry) {
  return (
    <>
      {renderMinus(geometry)}
      <View style={bar(geometry, geometry.box * PLUS_LENGTH, '90deg')} />
    </>
  );
}

function lensStyle({ box, stroke, color }: GlyphGeometry): ViewStyle {
  const diameter = box * LENS_DIAMETER;
  const shift = box * LENS_SHIFT;

  return {
    position: 'absolute',
    width: diameter,
    height: diameter,
    borderRadius: diameter / 2,
    borderWidth: stroke,
    borderColor: color,
    transform: [{ translateX: shift }, { translateY: shift }],
  };
}

function renderSearch(geometry: GlyphGeometry) {
  const shift = geometry.box * HANDLE_SHIFT;
  const handle: ViewStyle = {
    ...bar(geometry, geometry.box * HANDLE_LENGTH, '45deg'),
    transform: [{ translateX: shift }, { translateY: shift }, { rotate: '45deg' }],
  };

  return (
    <>
      <View style={lensStyle(geometry)} />
      <View style={handle} />
    </>
  );
}

function renderMore({ box, color }: GlyphGeometry) {
  const dot = dotStyle(box * MORE_DOT, color);

  return (
    <View style={[styles.row, { gap: box * MORE_GAP }]}>
      <View style={dot} />
      <View style={dot} />
      <View style={dot} />
    </View>
  );
}

function renderGrip({ box, stroke, color }: GlyphGeometry) {
  const line = { ...dotStyle(stroke, color), width: box * PLUS_LENGTH };

  return (
    <View style={[styles.column, { gap: box * GRIP_GAP }]}>
      <View style={line} />
      <View style={line} />
      <View style={line} />
    </View>
  );
}

export const GLYPH_RENDERERS = {
  close: renderCross,
  check: renderCheck,
  alert: renderAlert,
  info: renderInfo,
  chevronDown: (geometry) => renderChevron('chevronDown', geometry),
  chevronUp: (geometry) => renderChevron('chevronUp', geometry),
  chevronLeft: (geometry) => renderChevron('chevronLeft', geometry),
  chevronRight: (geometry) => renderChevron('chevronRight', geometry),
  plus: renderPlus,
  minus: renderMinus,
  search: renderSearch,
  more: renderMore,
  grip: renderGrip,
} satisfies Record<string, (geometry: GlyphGeometry) => ReactNode>;

export type SystemIconName = keyof typeof GLYPH_RENDERERS;

const styles = StyleSheet.create({
  column: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
