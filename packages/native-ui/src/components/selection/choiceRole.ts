export const CHOICE_ROLE = { radio: 'radio', checkbox: 'checkbox' } as const;

export type ChoiceRole = (typeof CHOICE_ROLE)[keyof typeof CHOICE_ROLE];
