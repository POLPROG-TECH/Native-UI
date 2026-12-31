import { isWeb } from './platform';

/** Levels of a heading inside the page, like `h1` to `h3` in HTML. */
export const HEADING_LEVEL = {
  /** Title of a whole screen. */
  screen: 1,
  /** Title of a part of a screen, a dialog or a list. */
  section: 2,
  /** Title of a part of a section. */
  subsection: 3,
} as const;

export type HeadingLevel = (typeof HEADING_LEVEL)[keyof typeof HEADING_LEVEL];

/** Without a level React Native Web renders every heading as `h1`. */
export function headingProps(level: HeadingLevel) {
  const role = { accessibilityRole: 'header' } as const;

  return isWeb() ? { ...role, 'aria-level': level } : role;
}
