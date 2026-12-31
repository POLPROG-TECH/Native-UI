import type { NativeUILabels } from '../../theme/labels';

/** Unit suffixes appended to each Countdown segment. */
export type CountdownUnits = NativeUILabels['countdownUnits'];

/** Which units a Countdown shows; `auto` picks them by the time left. */
export const COUNTDOWN_FORMAT = { auto: 'auto', hm: 'hm', hms: 'hms', ms: 'ms' } as const;

export type CountdownFormat = (typeof COUNTDOWN_FORMAT)[keyof typeof COUNTDOWN_FORMAT];
