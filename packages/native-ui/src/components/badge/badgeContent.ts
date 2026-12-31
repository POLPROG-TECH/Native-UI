export const BADGE_CONTENT = { hidden: 'hidden', dot: 'dot', text: 'text' } as const;

export type BadgeContent =
  | { kind: typeof BADGE_CONTENT.hidden }
  | { kind: typeof BADGE_CONTENT.dot }
  | { kind: typeof BADGE_CONTENT.text; text: string };

export interface BadgeContentInput {
  count?: number;
  label?: string;
  max: number;
  hideZero: boolean;
}

export function resolveBadgeContent(
  { count, label, max, hideZero }: BadgeContentInput,
  countOverflow: (max: number) => string,
): BadgeContent {
  if (label !== undefined) {
    return { kind: BADGE_CONTENT.text, text: label };
  }

  if (count === undefined) {
    return { kind: BADGE_CONTENT.dot };
  }

  if (count <= 0 && hideZero) {
    return { kind: BADGE_CONTENT.hidden };
  }

  return { kind: BADGE_CONTENT.text, text: count > max ? countOverflow(max) : String(count) };
}
