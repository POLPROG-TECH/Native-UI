import type { ComponentTokenContext } from './merge';
import { motionClock, SLIDE_DURATION_MS } from '../motion';
import type { TypographyVariant } from '../typography';
import type { Elevation } from '../spacing';

const MIN_TOUCH_TARGET = 44;

export interface TabsTokens {
  minHeight: number;
  paddingHorizontal: number;
  gap: number;
  indicatorHeight: number;
  indicatorRadius: number;
  /** Line under the whole tab row. */
  borderWidth: number;
  labelVariant: TypographyVariant;
  /** Selected label and indicator. @default colors.primaryText / colors.primary */
  activeColor: string | undefined;
  /** How long the line takes to reach another tab. */
  slideDurationMs: number;
  /** How much the line stretches on the way: 0 keeps its width, 0.5 doubles the pull. */
  slideStretch: number;
}

export interface AccordionTokens {
  headerMinHeight: number;
  headerPaddingVertical: number;
  paddingHorizontal: number;
  gap: number;
  contentPaddingBottom: number;
  chevronSize: number;
  titleVariant: TypographyVariant;
  subtitleVariant: TypographyVariant;
  /** Divider under each item. */
  borderWidth: number;
  /** How far above its place the content starts. */
  contentShift: number;
  expandDurationMs: number;
  collapseDurationMs: number;
}

export interface BannerTokens {
  padding: number;
  radius: number;
  gap: number;
  /** Width of the accent edge on the leading side; `0` leaves it out. */
  accentWidth: number;
  /** How much of the accent color the background takes. */
  tintOpacity: number;
  /** How much of the accent color the border takes. */
  borderTintOpacity: number;
  borderWidth: number;
  iconSize: number;
  dismissIconSize: number;
  dismissHitSlop: number;
  titleVariant: TypographyVariant;
  messageVariant: TypographyVariant;
  actionMarginTop: number;
}

export interface TooltipTokens {
  paddingHorizontal: number;
  paddingVertical: number;
  radius: number;
  offset: number;
  /** Space the bubble keeps from every window edge. */
  edgeInset: number;
  maxWidth: number;
  /** The arrow that points at the trigger; `0` leaves it out. */
  arrowSize: number;
  /** How long a finger has to rest before the bubble shows. */
  longPressDelayMs: number;
  /** How long a mouse has to rest before the bubble shows. Keyboard focus shows it at once. */
  hoverDelayMs: number;
  /** How long after one tooltip the next one shows at once and without a move. */
  groupWindowMs: number;
  /** How long the bubble stays after a long press before it hides itself. */
  visibleDurationMs: number;
  elevation: Elevation;
  textVariant: TypographyVariant;
  /** Size the bubble grows from while it fades in. */
  enterScale: number;
  enterDurationMs: number;
  exitDurationMs: number;
}

export interface ActionSheetTokens {
  itemMinHeight: number;
  itemPaddingHorizontal: number;
  itemGap: number;
  iconSize: number;
  titlePaddingVertical: number;
  cancelMarginTop: number;
  dividerWidth: number;
  labelVariant: TypographyVariant;
  titleVariant: TypographyVariant;
  /** How far below its place each action starts. */
  itemShift: number;
  /** How much later than the one above it each action comes in. */
  itemStaggerMs: number;
}

export interface PopoverTokens {
  radius: number;
  /** Fill of the card; `undefined` uses `colors.surfaceElevated`. */
  backgroundColor: string | undefined;
  /** Fill of the screen behind the card; `undefined` leaves the screen as it is. */
  backdropColor: string | undefined;
  /** Space around the content of `Popover`; `Menu` has its own. */
  padding: number;
  maxWidth: number;
  /** Line around the card, which keeps its shape on a background of the same color. */
  edgeWidth: number;
  /** Strength of that line, a tint of the text color. */
  edgeOpacity: number;
  elevation: Elevation;
  /** Space between the card, or the tip of its arrow, and the trigger. */
  offset: number;
  /** Space the card keeps from every edge of the window and of the safe area. */
  edgeInset: number;
  /** Side of the square that makes the arrow of `showArrow`. */
  arrowSize: number;
  /** Size the card grows from while it fades in. */
  enterScale: number;
  enterDurationMs: number;
  exitDurationMs: number;
}

export interface MenuTokens {
  minWidth: number;
  maxWidth: number;
  /** Space between the card and its rows. The rows take their corner radius from it. */
  padding: number;
  itemMinHeight: number;
  itemPaddingHorizontal: number;
  itemPaddingVertical: number;
  itemGap: number;
  /** Size of the icon of a row and of its check mark. */
  iconSize: number;
  labelVariant: TypographyVariant;
  hintVariant: TypographyVariant;
  /** Text above the whole menu and above a section. */
  titleVariant: TypographyVariant;
  /** Fill of the row under the finger, the mouse or the keyboard, a tint of its text color. */
  highlightOpacity: number;
  /** How long that fill takes to leave. It comes at once. */
  highlightFadeMs: number;
  dividerWidth: number;
  /** How far from its place each row starts. */
  itemShift: number;
  /** How much later than the row before it each row comes in. */
  itemStaggerMs: number;
  itemDurationMs: number;
  /** How long after a letter the next one still belongs to the same word. */
  searchResetMs: number;
}

export interface DisclosureTokens {
  tabs: TabsTokens;
  accordion: AccordionTokens;
  banner: BannerTokens;
  tooltip: TooltipTokens;
  actionSheet: ActionSheetTokens;
  popover: PopoverTokens;
  menu: MenuTokens;
}

const TOOLTIP_READING_FACTOR = 4;

export function buildDisclosureTokens({
  spacing,
  borderRadius,
  duration,
  motion,
}: ComponentTokenContext): DisclosureTokens {
  const time = motionClock(motion);

  return {
    tabs: {
      minHeight: MIN_TOUCH_TARGET,
      paddingHorizontal: spacing.md,
      gap: 6,
      indicatorHeight: 2,
      indicatorRadius: 1,
      borderWidth: 1,
      labelVariant: 'label',
      activeColor: undefined,
      slideDurationMs: time(SLIDE_DURATION_MS),
      slideStretch: 0.4,
    },
    accordion: {
      headerMinHeight: MIN_TOUCH_TARGET,
      headerPaddingVertical: spacing.smPlus,
      paddingHorizontal: spacing.md,
      gap: spacing.smPlus,
      contentPaddingBottom: spacing.md,
      chevronSize: spacing.md,
      titleVariant: 'bodyMedium',
      subtitleVariant: 'bodySmall',
      borderWidth: 1,
      contentShift: spacing.sm,
      expandDurationMs: time(340),
      collapseDurationMs: time(220),
    },
    banner: {
      padding: spacing.smPlus,
      radius: borderRadius.md,
      gap: spacing.smPlus,
      accentWidth: 0,
      tintOpacity: 0.08,
      borderTintOpacity: 0.3,
      borderWidth: 1,
      iconSize: spacing.mdPlus,
      dismissIconSize: 14,
      dismissHitSlop: spacing.smPlus,
      titleVariant: 'bodyMedium',
      messageVariant: 'bodySmall',
      actionMarginTop: spacing.sm,
    },
    tooltip: {
      paddingHorizontal: spacing.smPlus,
      paddingVertical: 6,
      radius: borderRadius.sm,
      offset: spacing.sm,
      arrowSize: spacing.sm,
      edgeInset: spacing.sm,
      maxWidth: 240,
      longPressDelayMs: duration.slow,
      hoverDelayMs: 300,
      groupWindowMs: 400,
      visibleDurationMs: duration.slow * TOOLTIP_READING_FACTOR,
      elevation: 'md',
      textVariant: 'caption',
      enterScale: 0.85,
      enterDurationMs: time(240),
      exitDurationMs: time(duration.instant),
    },
    actionSheet: {
      itemMinHeight: 52,
      itemPaddingHorizontal: spacing.md,
      itemGap: spacing.smPlus,
      iconSize: spacing.mdPlus,
      titlePaddingVertical: spacing.smPlus,
      cancelMarginTop: spacing.sm,
      dividerWidth: 1,
      labelVariant: 'body',
      titleVariant: 'caption',
      itemShift: spacing.smPlus,
      itemStaggerMs: time(30),
    },
    popover: {
      radius: borderRadius.lg,
      backgroundColor: undefined,
      backdropColor: undefined,
      padding: spacing.md,
      maxWidth: 320,
      edgeWidth: 1,
      edgeOpacity: 0.1,
      elevation: 'xl',
      offset: 6,
      edgeInset: spacing.sm,
      arrowSize: 14,
      enterScale: 0.88,
      enterDurationMs: time(280),
      exitDurationMs: time(120),
    },
    menu: {
      minWidth: 200,
      maxWidth: 300,
      padding: 6,
      itemMinHeight: MIN_TOUCH_TARGET,
      itemPaddingHorizontal: spacing.smPlus,
      itemPaddingVertical: spacing.sm,
      itemGap: spacing.smPlus,
      iconSize: 18,
      labelVariant: 'body',
      hintVariant: 'bodySmall',
      titleVariant: 'caption',
      highlightOpacity: 0.07,
      highlightFadeMs: time(duration.fast),
      dividerWidth: 1,
      itemShift: spacing.sm,
      itemStaggerMs: time(18),
      itemDurationMs: time(320),
      searchResetMs: 600,
    },
  };
}
