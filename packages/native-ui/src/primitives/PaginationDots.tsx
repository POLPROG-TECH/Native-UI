import { View, StyleSheet, type ViewStyle, type StyleProp } from 'react-native';
import { useTheme } from '../theme';
import { accessibilityValueProps } from '../utils/accessibilityValueProps';
import { PaginationDot, resolveDotAppearance } from './paginationDots/PaginationDot';
import { resolvePageRange, type PageRange } from './paginationDots/pageRange';

export interface PaginationDotsProps {
  /** Total number of dots (typically number of pages or steps). 0 renders nothing to announce. */
  count: number;
  /**
   * Zero-based index of the currently active dot. An index outside the pages
   * shows the nearest page, so a list that shrinks never loses its dot.
   */
  current: number;
  /** Width of inactive dots. @default theme.components.paginationDots.dotWidth (5) */
  dotWidth?: number;
  /** Width of the active (elongated) dot. @default theme.components.paginationDots.activeWidth (16) */
  activeWidth?: number;
  /** Height (and inactive radius) of each dot. @default theme.components.paginationDots.height (5) */
  height?: number;
  /** Gap between dots. @default theme.components.paginationDots.gap (6) */
  gap?: number;
  /** Inactive dot color. Defaults to `theme.colors.border`. */
  color?: string;
  /** Active dot color. Defaults to `theme.colors.primaryControl`. */
  activeColor?: string;
  /** Animate the dot width change when `current` moves. @default true */
  animated?: boolean;
  style?: StyleProp<ViewStyle>;
  /** Accessibility label for the whole dots group. @default labels.stepOf(current, total) */
  accessibilityLabel?: string;
  /** Test ID forwarded to the dots row. */
  testID?: string;
}

function progressProps({ total, active }: PageRange, label: string) {
  if (total === 0) {
    return {};
  }

  return {
    accessibilityRole: 'progressbar' as const,
    accessibilityLabel: label,
    ...accessibilityValueProps({ min: 0, max: total - 1, now: active }),
  };
}

/**
 * Row of dots indicating progress or current page in a paginated view.
 * The active dot expands horizontally and uses the accent color.
 *
 * Respects `theme.reduceAnimations` - animation is disabled automatically when
 * the user has reduce-motion enabled, or when `animated={false}`.
 *
 * @example
 * ```tsx
 * <PaginationDots count={pages.length} current={pageIndex} />
 * ```
 */
export function PaginationDots(props: PaginationDotsProps) {
  const theme = useTheme();
  const appearance = resolveDotAppearance(theme, props);
  const range = resolvePageRange(props.count, props.current);
  const label = props.accessibilityLabel ?? theme.labels.stepOf(range.active + 1, range.total);

  return (
    <View
      style={[styles.row, { gap: props.gap ?? theme.components.paginationDots.gap }, props.style]}
      testID={props.testID}
      {...progressProps(range, label)}
    >
      {Array.from({ length: range.total }, (_, index) => (
        <PaginationDot key={index} isActive={index === range.active} appearance={appearance} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
