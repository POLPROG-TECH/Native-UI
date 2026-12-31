export const CHIP_VARIANT = { solid: 'solid', soft: 'soft', outline: 'outline' } as const;

export type ChipVariant = (typeof CHIP_VARIANT)[keyof typeof CHIP_VARIANT];

export const CHIP_SHAPE = { pill: 'pill', rounded: 'rounded', square: 'square' } as const;

export type ChipShape = (typeof CHIP_SHAPE)[keyof typeof CHIP_SHAPE];

export const CHIP_SIZE = { sm: 'sm', md: 'md' } as const;

export type ChipSize = (typeof CHIP_SIZE)[keyof typeof CHIP_SIZE];
