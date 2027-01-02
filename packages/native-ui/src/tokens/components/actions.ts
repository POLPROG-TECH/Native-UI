import type { ComponentTokenContext } from './merge';
import { motionClock, SLIDE_DURATION_MS } from '../motion';
import type { TypographyVariant } from '../typography';
import type { Elevation } from '../spacing';

export interface ButtonSizeTokens {
  paddingVertical: number;
  paddingHorizontal: number;
  minHeight: number;
}

export interface ButtonTokens {
  sm: ButtonSizeTokens;
  md: ButtonSizeTokens;
  lg: ButtonSizeTokens;
  /** Gap between icon slots and the label. */
  gap: number;
  outlineBorderWidth: number;
  /** Press scale; `1` disables the scale feedback. */
  pressScale: number;
  /** Light on the upper edge of a filled button, which makes it look solid; `0` keeps it flat. */
  sheenOpacity: number;
  /** Size the label shrinks to while the spinner is shown. */
  loadingContentScale: number;
  /** Window in which repeated presses are ignored (double-tap guard). */
  debounceMs: number;
  /** Lines the label may wrap to before truncating. */
  maxLabelLines: number;
}

export const HEADER_TITLE_ALIGN = { center: 'center', left: 'left' } as const;

export type HeaderTitleAlign = (typeof HEADER_TITLE_ALIGN)[keyof typeof HEADER_TITLE_ALIGN];

export interface HeaderBarTokens {
  /** Edge of the back button and of the placeholder that balances it. */
  backButtonSize: number;
  backIconSize: number;
  /** Horizontal gap between the title and the side slots. */
  titleGap: number;
  marginBottom: number;
  titleAlign: HeaderTitleAlign;
  regularTitleVariant: TypographyVariant;
  largeTitleVariant: TypographyVariant;
}

export const EMPTY_STATE_SIZE = { sm: 'sm', md: 'md', lg: 'lg' } as const;

export type EmptyStateSize = (typeof EMPTY_STATE_SIZE)[keyof typeof EMPTY_STATE_SIZE];

export interface EmptyStateSizeTokens {
  iconSize: number;
  titleVariant: TypographyVariant;
  messageVariant: TypographyVariant;
  paddingHorizontal: number;
  paddingVertical: number;
  iconMarginBottom: number;
  messageMarginTop: number;
  actionMarginTop: number;
}

export interface EmptyStateTokens {
  sm: EmptyStateSizeTokens;
  md: EmptyStateSizeTokens;
  lg: EmptyStateSizeTokens;
  /** Size used when the `size` prop is omitted. */
  defaultSize: EmptyStateSize;
}

export interface SegmentedControlTokens {
  /** Inset between the track edge and the segments. */
  trackPadding: number;
  trackRadius: number;
  thumbRadius: number;
  segmentPaddingVertical: number;
  segmentPaddingHorizontal: number;
  segmentMinHeight: number;
  /** Gap between a segment's leading node and its label. */
  segmentGap: number;
  labelVariant: TypographyVariant;
  /** Shadow preset of the selected segment. */
  thumbElevation: Elevation;
  /** Track fill; `undefined` uses `colors.surfaceSecondary`. */
  trackColor: string | undefined;
  /** Selected segment fill; `undefined` uses `colors.surfaceSelected`. */
  thumbColor: string | undefined;
  /** How long the thumb takes to reach another segment. */
  slideDurationMs: number;
  /** How much the thumb stretches on the way: 0 keeps its width, 0.5 doubles the pull. */
  slideStretch: number;
  /** Size of the thumb while a finger holds it. */
  heldThumbScale: number;
}

export interface KeyboardLiftedFooterTokens {
  /**
   * Elevation / zIndex applied while lifted. Android z-orders siblings by
   * elevation, so without it elevated content scrolling behind would draw
   * over the footer.
   */
  liftedElevation: number;
}

export interface FocusRingTokens {
  /** Outline thickness of the keyboard focus indicator. */
  width: number;
  /** Gap between the control edge and the outline. */
  offset: number;
  /** Outline color; `undefined` uses `colors.primaryText`. */
  color: string | undefined;
}

export interface ActionTokens {
  focusRing: FocusRingTokens;
  button: ButtonTokens;
  headerBar: HeaderBarTokens;
  emptyState: EmptyStateTokens;
  segmentedControl: SegmentedControlTokens;
  keyboardLiftedFooter: KeyboardLiftedFooterTokens;
}

export function buildActionTokens({
  spacing,
  borderRadius,
  motion,
}: ComponentTokenContext): ActionTokens {
  const time = motionClock(motion);

  return {
    focusRing: {
      width: 2,
      offset: 2,
      color: undefined,
    },
    button: {
      sm: { paddingVertical: 7, paddingHorizontal: 14, minHeight: 36 },
      md: { paddingVertical: 13, paddingHorizontal: spacing.mdPlus, minHeight: 48 },
      lg: { paddingVertical: 15, paddingHorizontal: spacing.lg, minHeight: 56 },
      gap: spacing.sm,
      outlineBorderWidth: 1.5,
      pressScale: 0.97,
      sheenOpacity: 0,
      loadingContentScale: 0.9,
      debounceMs: 400,
      maxLabelLines: 1,
    },
    headerBar: {
      backButtonSize: 36,
      backIconSize: spacing.mdPlus,
      titleGap: spacing.sm,
      marginBottom: spacing.sm,
      titleAlign: HEADER_TITLE_ALIGN.center,
      regularTitleVariant: 'title',
      largeTitleVariant: 'heading',
    },
    emptyState: {
      sm: {
        iconSize: spacing.xl,
        titleVariant: 'title',
        messageVariant: 'bodySmall',
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.lg,
        iconMarginBottom: spacing.smPlus,
        messageMarginTop: spacing.xs,
        actionMarginTop: spacing.md,
      },
      md: {
        iconSize: 48,
        titleVariant: 'h3',
        messageVariant: 'body',
        paddingHorizontal: spacing.xl,
        paddingVertical: 48,
        iconMarginBottom: spacing.md,
        messageMarginTop: spacing.sm,
        actionMarginTop: spacing.mdPlus,
      },
      lg: {
        iconSize: 64,
        titleVariant: 'h2',
        messageVariant: 'bodyLarge',
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing['3xl'],
        iconMarginBottom: spacing.mdPlus,
        messageMarginTop: spacing.smPlus,
        actionMarginTop: spacing.lg,
      },
      defaultSize: EMPTY_STATE_SIZE.md,
    },
    segmentedControl: {
      trackPadding: 3,
      trackRadius: borderRadius.md,
      thumbRadius: borderRadius.sm,
      segmentPaddingVertical: 9,
      segmentPaddingHorizontal: spacing.sm,
      segmentMinHeight: 36,
      segmentGap: 6,
      labelVariant: 'label',
      thumbElevation: 'sm',
      trackColor: undefined,
      thumbColor: undefined,
      slideDurationMs: time(SLIDE_DURATION_MS),
      slideStretch: 0.2,
      heldThumbScale: 0.95,
    },
    keyboardLiftedFooter: {
      liftedElevation: 12,
    },
  };
}
