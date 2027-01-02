import {
  Card,
  Chip,
  HStack,
  IconButton,
  Input,
  SystemIcon,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { QUICK_REPLIES } from './chat';
import type { Chat } from './useChat';

function QuotedMessage({ text, onClear }: { text: string; onClear: () => void }) {
  return (
    <Card size="compact">
      <HStack gap="sm" align="center">
        <VStack style={styles.grows}>
          <Text variant="caption" color="primary">
            Reply to
          </Text>
          <Text variant="bodySmall" numberOfLines={1} testID="quoted">
            {text}
          </Text>
        </VStack>
        <IconButton
          icon={<SystemIcon name="close" size={14} />}
          size="sm"
          variant="ghost"
          accessibilityLabel="Do not reply to this message"
          onPress={onClear}
        />
      </HStack>
    </Card>
  );
}

function QuickReplies({ onSend }: { onSend: (text: string) => void }) {
  return (
    <HStack gap="sm" wrap>
      {QUICK_REPLIES.map((reply) => (
        <Chip key={reply} label={reply} size="sm" variant="outline" onPress={() => onSend(reply)} />
      ))}
    </HStack>
  );
}

export function Composer({ chat }: { chat: Chat }) {
  const { quoted, writtenCount, quote, send } = chat;
  const { colors } = useTheme();
  const [draft, setDraft] = useState('');
  const text = draft.trim();
  const submit = () => {
    if (text) {
      send(text);
      setDraft('');
    }
  };

  return (
    <VStack gap="sm">
      {quoted ? <QuotedMessage text={quoted.text} onClear={() => quote(null)} /> : null}
      {writtenCount === 0 && !quoted ? <QuickReplies onSend={send} /> : null}
      <HStack gap="sm" align="center">
        <Input
          accessibilityLabel="Message"
          placeholder="Write a message"
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={submit}
          submitBehavior="submit"
          returnKeyType="send"
          containerStyle={styles.field}
          testID="draft"
        />
        <IconButton
          icon={<SystemIcon name="chevronUp" color={text ? colors.primaryText : undefined} />}
          variant={text ? 'primary' : 'default'}
          accessibilityLabel="Send"
          disabled={!text}
          onPress={submit}
          testID="send"
        />
      </HStack>
    </VStack>
  );
}

const styles = StyleSheet.create({
  field: {
    flex: 1,
    marginBottom: 0,
  },
  grows: {
    flex: 1,
  },
});
