export const CHECKBOX_SIZE = { sm: 'sm', md: 'md' } as const;

export type CheckboxSize = (typeof CHECKBOX_SIZE)[keyof typeof CHECKBOX_SIZE];
