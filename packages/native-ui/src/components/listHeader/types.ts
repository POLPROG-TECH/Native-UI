import type { TextTransform } from '../../primitives/textTransform';

export type ListHeaderTransform = TextTransform | ((input: string) => string);

export const LIST_HEADER_SIZE = { lg: 'lg', md: 'md', sm: 'sm', xs: 'xs' } as const;

export type ListHeaderSize = (typeof LIST_HEADER_SIZE)[keyof typeof LIST_HEADER_SIZE];
