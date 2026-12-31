/** The two sizes that `ActivityIndicator` has on every platform. */
export const SPINNER_SIZE = { small: 'small', large: 'large' } as const;

export type SpinnerSize = (typeof SPINNER_SIZE)[keyof typeof SPINNER_SIZE];
