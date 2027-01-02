import type { DimensionValue } from 'react-native';
import type { ComponentTokenContext } from './merge';
import { motionClock } from '../motion';

/** How BottomSheet.Footer lays out its actions. */
export const SHEET_FOOTER_LAYOUT = { row: 'row', fill: 'fill', stacked: 'stacked' } as const;

export type SheetFooterLayout = (typeof SHEET_FOOTER_LAYOUT)[keyof typeof SHEET_FOOTER_LAYOUT];

export interface BottomSheetTokens {
  /** Top corner radius. */
  radius: number;
  /** Sheet fill; `undefined` uses `colors.surface`. */
  backgroundColor: string | undefined;
  /** Upper bound of the sheet height (percent string or points). */
  maxHeight: DimensionValue;
  /**
   * Widest the sheet grows (points). On tablets and web the sheet is centered
   * at this width instead of spanning the screen; phones are narrower, so
   * they keep the full-width sheet.
   */
  maxWidth: number;
  /** Horizontal padding of Header / Body / Footer. */
  paddingHorizontal: number;
  /** Bottom padding used when the safe-area inset is smaller. */
  minBottomPadding: number;
  handleWidth: number;
  handleHeight: number;
  handlePaddingVertical: number;
  /** How far above the sheet a finger still takes the handle. */
  handleHitSlop: number;
  /** How much wider the handle gets while a finger holds the sheet. */
  heldHandleScale: number;
  headerPaddingTop: number;
  headerPaddingBottom: number;
  bodyPaddingVertical: number;
  footerGap: number;
  footerPaddingTop: number;
  footerPaddingBottom: number;
  /** Default footer layout; `BottomSheet.Footer` can override it per instance. */
  footerLayout: SheetFooterLayout;
  enterDurationMs: number;
  exitDurationMs: number;
  /** Drag distance (points) past which releasing the handle dismisses the sheet. */
  dismissDistance: number;
  /** Downward release velocity (points/ms) that dismisses regardless of distance. */
  dismissVelocity: number;
  /** How far the sheet follows a drag upwards at most. */
  dragResistance: number;
}

export interface ModalTokens {
  /** Dialog width relative to the window. */
  width: DimensionValue;
  maxWidth: number;
  padding: number;
  radius: number;
  /** Dialog fill; `undefined` uses `colors.surface`. */
  backgroundColor: string | undefined;
  titleMarginBottom: number;
  headerMarginBottom: number;
  bodyMarginVertical: number;
  footerGap: number;
  footerMarginTop: number;
  /** Size the dialog grows from while it fades in. */
  enterScale: number;
  /** How far below its place the dialog starts. */
  enterShift: number;
  enterDurationMs: number;
  exitDurationMs: number;
}

export interface SelectTokens {
  containerMarginBottom: number;
  triggerPaddingHorizontal: number;
  triggerPaddingVertical: number;
  triggerMinHeight: number;
  triggerGap: number;
  triggerRadius: number;
  /** Size of the trailing disclosure chevron. */
  chevronSize: number;
  /** Top corner radius of the option sheet (a BottomSheet). */
  sheetRadius: number;
  /** Option list height as a fraction of the window height. */
  listMaxHeightRatio: number;
  optionPaddingHorizontal: number;
  optionPaddingVertical: number;
  optionGap: number;
  optionMinHeight: number;
  /** Size of an option's leading icon and of the selected checkmark. */
  optionIconSize: number;
  /** Space between the search field and the list. */
  searchPaddingBottom: number;
  /** Space around the loading, empty and error messages of the list. */
  messagePaddingVertical: number;
}

export interface ToastTokens {
  /** Distance from the screen edge, added on top of the safe-area inset. */
  offset: number;
  /** Minimum gap to the screen edge when the safe-area inset is smaller. */
  minEdgeInset: number;
  /** Horizontal margin between the toast and the screen sides. */
  marginHorizontal: number;
  paddingHorizontal: number;
  paddingVertical: number;
  gap: number;
  radius: number;
  /** A bar in the accent color along the start edge; `0` leaves it out. */
  accentBorderWidth: number;
  /** Line around the card, which keeps the cards of a stack apart. */
  edgeWidth: number;
  /** Strength of that line, a tint of the text color. */
  edgeOpacity: number;
  /** Auto-dismiss delay used when `show()` passes no `duration`. */
  durationMs: number;
  /**
   * Multiplier applied to the auto-dismiss delay while a screen reader is
   * running, so the announcement can finish before the toast disappears.
   */
  screenReaderDurationMultiplier: number;
  /**
   * Keep toasts that carry an action on screen until dismissed while a screen
   * reader is running (a timed action is unreachable by swipe navigation).
   */
  stickyActionsWithScreenReader: boolean;
  /** Also how long the stack takes to rearrange itself. */
  enterDurationMs: number;
  exitDurationMs: number;
  /** Toasts shown at the same time; older ones wait out of sight and come back if they have time left. */
  maxVisible: number;
  /** How far each older toast sticks out from behind the newest one. */
  stackPeek: number;
  /** How much smaller each older toast is than the one in front of it. */
  stackScaleStep: number;
  /** Space between toasts while the stack is open. */
  stackGap: number;
  /** How long a tap keeps the stack open. */
  expandedDurationMs: number;
  /** Swipe distance (points) past which releasing the toast dismisses it. */
  dismissDistance: number;
  /** Average speed (points per ms) at which a shorter swipe dismisses it as well. */
  dismissVelocity: number;
  /** How far the toast follows a drag away from the edge at most. */
  dragResistance: number;
  messageMaxLines: number;
  descriptionMaxLines: number;
  /** Strength of the description, a tint of the text color. */
  descriptionOpacity: number;
  iconSize: number;
  /** The round tint behind the icon; `0` leaves the icon alone. */
  iconBadgeSize: number;
  /** Strength of that tint in the accent color. */
  iconBadgeOpacity: number;
  actionHitSlop: number;
  actionPaddingHorizontal: number;
  actionPaddingVertical: number;
  /** Strength of the fill of the action, a tint of the text color. */
  actionFillOpacity: number;
  zIndex: number;
  /**
   * `inverse` draws the toast in the opposite tone (dark in light mode) so it
   * stands out from the content behind it; `surface` uses the elevated card.
   */
  appearance: ToastAppearance;
}

export const TOAST_APPEARANCE = { inverse: 'inverse', surface: 'surface' } as const;

export type ToastAppearance = (typeof TOAST_APPEARANCE)[keyof typeof TOAST_APPEARANCE];

export interface OverlayTokens {
  bottomSheet: BottomSheetTokens;
  modal: ModalTokens;
  select: SelectTokens;
  toast: ToastTokens;
}

const DEFAULT_TOAST_DURATION_MS = 3000;
const SCREEN_READER_DURATION_MULTIPLIER = 2;

export function buildOverlayTokens({
  spacing,
  borderRadius,
  duration,
  motion,
}: ComponentTokenContext): OverlayTokens {
  const time = motionClock(motion);

  return {
    bottomSheet: {
      radius: borderRadius.xl,
      backgroundColor: undefined,
      maxHeight: '80%',
      maxWidth: 640,
      paddingHorizontal: spacing.mdPlus,
      minBottomPadding: spacing.md,
      handleWidth: 36,
      handleHeight: spacing.xs,
      handlePaddingVertical: 10,
      handleHitSlop: spacing.smPlus,
      heldHandleScale: 1.3,
      headerPaddingTop: spacing.xs,
      headerPaddingBottom: spacing.sm,
      bodyPaddingVertical: spacing.sm,
      footerGap: spacing.smPlus,
      footerPaddingTop: spacing.smPlus,
      footerPaddingBottom: spacing.sm,
      footerLayout: SHEET_FOOTER_LAYOUT.row,
      enterDurationMs: time(400),
      exitDurationMs: time(250),
      dismissDistance: 80,
      dismissVelocity: 0.5,
      dragResistance: spacing.lg,
    },
    modal: {
      width: '85%',
      maxWidth: 400,
      padding: spacing.lg,
      radius: borderRadius.xl,
      backgroundColor: undefined,
      titleMarginBottom: spacing.smPlus,
      headerMarginBottom: spacing.smPlus,
      bodyMarginVertical: spacing.xs,
      footerGap: spacing.smPlus,
      footerMarginTop: spacing.mdPlus,
      enterScale: 0.94,
      enterShift: spacing.smPlus,
      enterDurationMs: time(320),
      exitDurationMs: time(150),
    },
    select: {
      containerMarginBottom: spacing.md,
      triggerPaddingHorizontal: spacing.md,
      triggerPaddingVertical: spacing.smPlus,
      triggerMinHeight: 44,
      triggerGap: spacing.sm,
      triggerRadius: borderRadius.lg,
      chevronSize: spacing.smPlus,
      sheetRadius: borderRadius.xl,
      listMaxHeightRatio: 0.4,
      optionPaddingHorizontal: spacing.mdPlus,
      optionPaddingVertical: 14,
      optionGap: 10,
      optionMinHeight: 48,
      optionIconSize: spacing.md,
      searchPaddingBottom: spacing.smPlus,
      messagePaddingVertical: spacing.mdPlus,
    },
    toast: {
      offset: 80,
      minEdgeInset: spacing.md,
      marginHorizontal: spacing.md,
      paddingHorizontal: 14,
      paddingVertical: spacing.smPlus,
      gap: spacing.smPlus,
      radius: borderRadius.lg,
      accentBorderWidth: 0,
      edgeWidth: 1,
      edgeOpacity: 0.12,
      durationMs: DEFAULT_TOAST_DURATION_MS,
      screenReaderDurationMultiplier: SCREEN_READER_DURATION_MULTIPLIER,
      stickyActionsWithScreenReader: true,
      enterDurationMs: time(400),
      exitDurationMs: time(duration.fast),
      maxVisible: 3,
      stackPeek: 14,
      stackScaleStep: 0.05,
      stackGap: spacing.smPlus,
      expandedDurationMs: 4000,
      dismissDistance: 45,
      dismissVelocity: 0.11,
      dragResistance: spacing.lg,
      messageMaxLines: 2,
      descriptionMaxLines: 3,
      descriptionOpacity: 0.75,
      iconSize: spacing.md,
      iconBadgeSize: 28,
      iconBadgeOpacity: 0.18,
      actionHitSlop: spacing.sm,
      actionPaddingHorizontal: spacing.smPlus,
      actionPaddingVertical: 6,
      actionFillOpacity: 0.12,
      zIndex: 9999,
      appearance: TOAST_APPEARANCE.inverse,
    },
  };
}
