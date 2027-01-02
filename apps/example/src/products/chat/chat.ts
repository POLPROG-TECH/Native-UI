export const AUTHOR = { me: 'me', them: 'them' } as const;

export type Author = (typeof AUTHOR)[keyof typeof AUTHOR];

export interface Message {
  id: string;
  /** Place in the conversation. A deleted message comes back to it. */
  order: number;
  author: Author;
  text: string;
  time: string;
  isLiked?: boolean;
  /** The words this message answers. */
  quote?: string;
}

export const PERSON = { name: 'Maya Nowak', initials: 'MN' } as const;

export const FIRST_MESSAGES: ReadonlyArray<Message> = [
  { id: 'm1', order: 0, author: AUTHOR.them, text: 'The new flat has a balcony!', time: '9:38' },
  { id: 'm2', order: 1, author: AUTHOR.me, text: 'With a view?', time: '9:39', isLiked: true },
  {
    id: 'm3',
    order: 2,
    author: AUTHOR.them,
    text: 'Of the river, and of one very proud cat.',
    time: '9:39',
  },
  { id: 'm4', order: 3, author: AUTHOR.them, text: 'Dinner there on Friday?', time: '9:40' },
];

export const QUICK_REPLIES: ReadonlyArray<string> = ['Count me in', 'What can I bring?', 'Maybe'];

const ANSWERS: ReadonlyArray<string> = [
  'Perfect. Seven o’clock, third floor.',
  'Just yourself. The cat takes care of the rest.',
  'I will send you the address later today.',
];

const MINUTES_PER_HOUR = 60;
const FIRST_MINUTE = 9 * MINUTES_PER_HOUR + 41;

/** The answers come in turn and the clock starts at the same minute, so every run looks alike. */
export function answerAt(index: number): string {
  return ANSWERS[index % ANSWERS.length] ?? '';
}

export function timeAt(index: number): string {
  const minutes = FIRST_MINUTE + index;
  const hour = Math.floor(minutes / MINUTES_PER_HOUR);
  const minute = String(minutes % MINUTES_PER_HOUR).padStart(2, '0');

  return `${hour}:${minute}`;
}
