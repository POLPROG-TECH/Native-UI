export interface PageRange {
  total: number;
  active: number;
}

/**
 * The list can shrink before the app updates `current`, and a page computed
 * from a scroll offset can be fractional or out of range for a moment.
 */
export function resolvePageRange(count: number, current: number): PageRange {
  const total = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  const lastPage = Math.max(0, total - 1);
  const page = Number.isNaN(current) ? 0 : Math.round(current);

  return { total, active: Math.min(Math.max(page, 0), lastPage) };
}
