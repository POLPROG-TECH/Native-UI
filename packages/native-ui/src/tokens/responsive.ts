import { Dimensions } from 'react-native';
import { spacing, type Spacing } from './spacing';

const BREAKPOINT_NAME = {
  compact: 'compact',
  regular: 'regular',
  expanded: 'expanded',
} as const;

export type Breakpoint = (typeof BREAKPOINT_NAME)[keyof typeof BREAKPOINT_NAME];

/** Window width each breakpoint starts at. */
export const BREAKPOINTS = {
  compact: 0,
  regular: 600,
  expanded: 840,
} as const;

function windowWidth(): number {
  return Dimensions.get('window').width;
}

function breakpointOf(width: number): Breakpoint {
  if (width >= BREAKPOINTS.expanded) {
    return BREAKPOINT_NAME.expanded;
  }

  if (width >= BREAKPOINTS.regular) {
    return BREAKPOINT_NAME.regular;
  }

  return BREAKPOINT_NAME.compact;
}

export function getBreakpoint(): Breakpoint {
  return breakpointOf(windowWidth());
}

export interface ResponsiveSpacing {
  pageHorizontal: number;
  pageVertical: number;
  sectionGap: number;
  cardPadding: number;
}

const RESPONSIVE_MAP: Record<Breakpoint, Record<keyof ResponsiveSpacing, Spacing>> = {
  compact: {
    pageHorizontal: 'lg',
    pageVertical: 'xl',
    sectionGap: '2xl',
    cardPadding: 'lg',
  },
  regular: {
    pageHorizontal: 'xl',
    pageVertical: '2xl',
    sectionGap: '3xl',
    cardPadding: 'xl',
  },
  expanded: {
    pageHorizontal: '3xl',
    pageVertical: '3xl',
    sectionGap: '2xl',
    cardPadding: '2xl',
  },
};

export function responsiveSpacingOf(width: number): ResponsiveSpacing {
  const map = RESPONSIVE_MAP[breakpointOf(width)];

  return {
    pageHorizontal: spacing[map.pageHorizontal],
    pageVertical: spacing[map.pageVertical],
    sectionGap: spacing[map.sectionGap],
    cardPadding: spacing[map.cardPadding],
  };
}

export function getResponsiveSpacing(): ResponsiveSpacing {
  return responsiveSpacingOf(windowWidth());
}
