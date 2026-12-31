export const AVATAR_SIZE = { sm: 'sm', md: 'md', lg: 'lg', xl: 'xl' } as const;

export type AvatarSize = (typeof AVATAR_SIZE)[keyof typeof AVATAR_SIZE];
