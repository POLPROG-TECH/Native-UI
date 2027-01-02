import { toast } from '@polprog/native-ui';
import { useEffect, useReducer } from 'react';
import type { Message } from './chat';
import { CHAT_EVENT, chatReducer, FIRST_CHAT } from './chatState';

const TYPING_MS = 1600;

export function useChat() {
  const [chat, dispatch] = useReducer(chatReducer, FIRST_CHAT);
  const { isTyping, writtenCount } = chat;

  /* A second message starts the time again: the other side reads it first. */
  useEffect(() => {
    if (!isTyping) {
      return undefined;
    }

    const timer = setTimeout(() => dispatch({ type: CHAT_EVENT.answered }), TYPING_MS);

    return () => clearTimeout(timer);
  }, [isTyping, writtenCount]);

  const remove = (message: Message) => {
    dispatch({ type: CHAT_EVENT.removed, id: message.id });
    toast.show({
      message: 'Message deleted',
      actionLabel: 'Undo',
      onAction: () => dispatch({ type: CHAT_EVENT.restored, message }),
    });
  };

  return {
    ...chat,
    send: (text: string) => dispatch({ type: CHAT_EVENT.sent, text }),
    quote: (message: Message | null) => dispatch({ type: CHAT_EVENT.quoted, message }),
    like: ({ id }: Message) => dispatch({ type: CHAT_EVENT.liked, id }),
    remove,
  };
}

export type Chat = ReturnType<typeof useChat>;
