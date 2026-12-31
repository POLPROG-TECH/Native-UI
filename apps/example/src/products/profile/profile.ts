import { INVALID_NUMBER, type NumberInputValue, type SelectOption } from '@polprog/native-ui';

export interface Profile {
  name: string;
  handle: string;
  headline: string;
  hourlyRate: NumberInputValue;
  skills: string[];
  isAvailable: boolean;
}

export const FIRST_PROFILE: Profile = {
  name: 'Ada Nowak',
  handle: 'ada.nowak',
  headline: 'Mobile engineer for products with many small screens',
  hourlyRate: '85',
  skills: ['react-native', 'accessibility'],
  isAvailable: true,
};

export const TAKEN_HANDLES = ['grace', 'linus', 'katherine'];

export const MAX_SKILLS = 5;
export const MAX_HEADLINE_LENGTH = 80;

const HANDLE_RE = /^[a-z0-9.]{3,}$/;

export const SKILLS: SelectOption[] = [
  'Accessibility',
  'Android',
  'Animation',
  'API design',
  'Architecture',
  'Code review',
  'Data modeling',
  'Design systems',
  'Expo',
  'Figma',
  'GraphQL',
  'iOS',
  'Kotlin',
  'Localization',
  'Mentoring',
  'Performance',
  'Prototyping',
  'React',
  'React Native',
  'Release management',
  'Security review',
  'Storybook',
  'Swift',
  'Technical writing',
  'Test automation',
  'TypeScript',
].map((label) => ({ label, value: label.toLowerCase().replace(/\s/g, '-') }));

export function skillOptions(ids: string[]): SelectOption[] {
  return SKILLS.filter(({ value }) => ids.includes(value));
}

export function validateProfile({ name, handle, headline, hourlyRate, skills }: Profile) {
  const isHeadlineLong = headline.length > MAX_HEADLINE_LENGTH;

  return {
    fieldErrors: {
      name: name.trim() ? undefined : 'Enter your name',
      handle: HANDLE_RE.test(handle)
        ? undefined
        : 'Use at least 3 lowercase letters, digits or dots',
      headline: isHeadlineLong ? `Use at most ${MAX_HEADLINE_LENGTH} characters` : undefined,
      hourlyRate: hourlyRate === INVALID_NUMBER ? 'Check the rate' : undefined,
      skills: skills.length > 0 ? undefined : 'Choose at least one skill',
    },
  };
}
