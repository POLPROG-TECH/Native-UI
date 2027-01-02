import { AnimatedList, Avatar, HStack, Text, useTheme, VStack } from '@polprog/native-ui';
import { useRef, type ComponentRef } from 'react';
import { ScrollView } from 'react-native';
import { FlowFrame } from '../shared/FlowFrame';
import type { ProductProps } from '../shared/productProps';
import { Bubble } from './Bubble';
import { PERSON, type Message } from './chat';
import { Composer } from './Composer';
import { TypingBubble } from './TypingBubble';
import { useChat, type Chat } from './useChat';

const TYPING = 'typing';

type Row = Message | typeof TYPING;

const keyOf = (row: Row) => (row === TYPING ? TYPING : row.id);

function PersonTitle({ isTyping }: { isTyping: boolean }) {
  return (
    <HStack gap="sm" align="center">
      <Avatar initials={PERSON.initials} name={PERSON.name} size="sm" />
      <VStack>
        <Text variant="label">{PERSON.name}</Text>
        <Text variant="caption" color={isTyping ? 'primary' : 'textSecondary'}>
          {isTyping ? 'Typing' : 'Online'}
        </Text>
      </VStack>
    </HStack>
  );
}

function Conversation({ chat }: { chat: Chat }) {
  const { messages, isTyping, like, quote, remove } = chat;
  const { spacing } = useTheme();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const goToLast = () => scroll.current?.scrollToEnd({ animated: true });
  const rows: Row[] = isTyping ? [...messages, TYPING] : [...messages];

  return (
    <ScrollView
      ref={scroll}
      onContentSizeChange={goToLast}
      onLayout={goToLast}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: spacing.lg }}
    >
      <AnimatedList
        data={rows}
        keyExtractor={keyOf}
        gap={spacing.md}
        renderItem={(row) =>
          row === TYPING ? (
            <TypingBubble name={PERSON.name} />
          ) : (
            <Bubble message={row} like={like} quote={quote} remove={remove} />
          )
        }
      />
    </ScrollView>
  );
}

/** Nothing is sent anywhere: the answers are written on the device. */
export function ChatProduct({ onBack }: ProductProps) {
  const chat = useChat();

  return (
    <FlowFrame
      renderTitle={() => <PersonTitle isTyping={chat.isTyping} />}
      onBack={onBack}
      footer={<Composer chat={chat} />}
    >
      <Conversation chat={chat} />
    </FlowFrame>
  );
}
