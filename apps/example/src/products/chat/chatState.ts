import { answerAt, AUTHOR, FIRST_MESSAGES, timeAt, type Message } from './chat';

export const CHAT_EVENT = {
  sent: 'sent',
  answered: 'answered',
  quoted: 'quoted',
  liked: 'liked',
  removed: 'removed',
  restored: 'restored',
} as const;

export interface ChatState {
  messages: ReadonlyArray<Message>;
  /** Written since the start, also those that are gone: ids and times count on. */
  writtenCount: number;
  answerCount: number;
  /** The other side is about to answer. */
  isTyping: boolean;
  quoted: Message | null;
}

export type ChatEvent =
  | { type: typeof CHAT_EVENT.sent; text: string }
  | { type: typeof CHAT_EVENT.answered }
  | { type: typeof CHAT_EVENT.quoted; message: Message | null }
  | { type: typeof CHAT_EVENT.liked; id: string }
  | { type: typeof CHAT_EVENT.removed; id: string }
  | { type: typeof CHAT_EVENT.restored; message: Message };

export const FIRST_CHAT: ChatState = {
  messages: FIRST_MESSAGES,
  writtenCount: 0,
  answerCount: 0,
  isTyping: false,
  quoted: null,
};

function write(state: ChatState, message: Omit<Message, 'id' | 'order' | 'time'>): ChatState {
  const { messages, writtenCount } = state;
  const written = {
    ...message,
    id: `new-${writtenCount}`,
    order: FIRST_MESSAGES.length + writtenCount,
    time: timeAt(writtenCount),
  };

  return { ...state, messages: [...messages, written], writtenCount: writtenCount + 1 };
}

export function chatReducer(state: ChatState, event: ChatEvent): ChatState {
  const { messages, answerCount, quoted } = state;

  switch (event.type) {
    case CHAT_EVENT.sent:
      return {
        ...write(state, { author: AUTHOR.me, text: event.text, quote: quoted?.text }),
        isTyping: true,
        quoted: null,
      };
    case CHAT_EVENT.answered:
      return {
        ...write(state, { author: AUTHOR.them, text: answerAt(answerCount) }),
        isTyping: false,
        answerCount: answerCount + 1,
      };
    case CHAT_EVENT.quoted:
      return { ...state, quoted: event.message };
    case CHAT_EVENT.liked:
      return {
        ...state,
        messages: messages.map((message) =>
          message.id === event.id ? { ...message, isLiked: !message.isLiked } : message,
        ),
      };
    case CHAT_EVENT.removed:
      return { ...state, messages: messages.filter(({ id }) => id !== event.id) };
    case CHAT_EVENT.restored:
      return {
        ...state,
        messages: [...messages, event.message].sort((a, b) => a.order - b.order),
      };
  }
}
