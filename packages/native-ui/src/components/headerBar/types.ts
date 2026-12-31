/** Size of the title: `large` is for landing screens. */
export const HEADER_BAR_VARIANT = { regular: 'regular', large: 'large' } as const;

export type HeaderBarVariant = (typeof HEADER_BAR_VARIANT)[keyof typeof HEADER_BAR_VARIANT];
