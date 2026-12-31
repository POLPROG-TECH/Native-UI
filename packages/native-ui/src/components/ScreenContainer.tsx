import type React from 'react';
import {
  View,
  StyleSheet,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme';

const SCREEN_EDGE = { top: 'top', bottom: 'bottom' } as const;

type ScreenEdge = (typeof SCREEN_EDGE)[keyof typeof SCREEN_EDGE];

export interface ScreenContainerProps {
  children: React.ReactNode;
  /** Additional styles applied to the screen container. */
  style?: StyleProp<ViewStyle>;
  /** Test ID forwarded to the screen container. */
  testID?: string;
  /** Add default horizontal padding (default: true) */
  padded?: boolean;
  /** Safe area edges to respect */
  edges?: ScreenEdge[];
}

interface ScreenFrameOptions {
  edges: ReadonlyArray<ScreenEdge>;
  padded: boolean;
}

const CHILD_LAYOUT_PROPS = [
  'alignContent',
  'alignItems',
  'columnGap',
  'flexDirection',
  'flexWrap',
  'gap',
  'justifyContent',
  'rowGap',
] as const satisfies ReadonlyArray<keyof ViewStyle>;

/** On a tablet the children sit in a centered column, so the caller's layout has to apply there. */
function childLayoutOf(style: StyleProp<ViewStyle>): ViewStyle {
  const flat = StyleSheet.flatten(style) ?? {};
  const present = CHILD_LAYOUT_PROPS.filter((prop) => flat[prop] !== undefined);

  return Object.fromEntries(present.map((prop) => [prop, flat[prop]]));
}

function useScreenFrameStyle({ edges, padded }: ScreenFrameOptions) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { paddingHorizontal } = theme.components.screenContainer;

  return [
    styles.container,
    { backgroundColor: theme.colors.background },
    edges.includes(SCREEN_EDGE.top) && { paddingTop: insets.top },
    edges.includes(SCREEN_EDGE.bottom) && { paddingBottom: insets.bottom },
    padded && { paddingHorizontal },
  ];
}

/**
 * Full-screen container with safe area insets, background color,
 * and tablet-friendly max-width constraint. Padding and the content width cap
 * come from `theme.components.screenContainer`.
 *
 * The children keep their place in the tree on every width, so rotating a phone
 * or resizing a window never resets what the user typed or scrolled.
 */
export function ScreenContainer({
  children,
  style,
  padded = true,
  edges = [],
  testID,
}: ScreenContainerProps) {
  const { maxContentWidth } = useTheme().components.screenContainer;
  const isTablet = useWindowDimensions().width > maxContentWidth;
  const frameStyle = useScreenFrameStyle({ edges, padded });
  const columnStyle = [styles.column, { maxWidth: maxContentWidth }, childLayoutOf(style)];

  return (
    <View style={[...frameStyle, style, isTablet && styles.centered]} testID={testID}>
      <View style={isTablet ? columnStyle : styles.passThrough}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  column: {
    flex: 1,
    width: '100%',
  },
  passThrough: {
    display: 'contents',
  },
});
