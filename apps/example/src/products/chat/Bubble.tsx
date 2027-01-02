import {
  HStack,
  Menu,
  MENU_ITEM_TONE,
  PressableScale,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { AUTHOR, type Message } from './chat';
import type { Chat } from './useChat';

const HOLD_SCALE = 0.97;
const QUOTE_LINE_WIDTH = 3;

type BubbleActions = Pick<Chat, 'like' | 'quote' | 'remove'>;

interface BubbleProps extends BubbleActions {
  message: Message;
}

function useBubbleLook(isMine: boolean): { bubble: ViewStyle; ink: string } {
  const { borderRadius, colors, spacing } = useTheme();
  const corner = isMine ? 'borderBottomEndRadius' : 'borderBottomStartRadius';

  return {
    ink: isMine ? colors.onPrimary : colors.textPrimary,
    bubble: {
      alignSelf: isMine ? 'flex-end' : 'flex-start',
      backgroundColor: isMine ? colors.primary : colors.surfaceSecondary,
      borderRadius: borderRadius.xl,
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      [corner]: borderRadius.sm,
    },
  };
}

function Quote({ text, ink }: { text: string; ink: string }) {
  const { spacing } = useTheme();

  return (
    <View
      style={{
        borderStartColor: ink,
        borderStartWidth: QUOTE_LINE_WIDTH,
        paddingStart: spacing.sm,
      }}
    >
      <Text variant="caption" style={{ color: ink }} numberOfLines={1}>
        {text}
      </Text>
    </View>
  );
}

function BubbleFoot({ message }: { message: Message }) {
  const isMine = message.author === AUTHOR.me;

  return (
    <HStack gap="xs" justify={isMine ? 'flex-end' : 'flex-start'}>
      {message.isLiked ? <Text variant="caption">❤️</Text> : null}
      <Text variant="caption" color="textSecondary">
        {message.time}
      </Text>
    </HStack>
  );
}

function menuItems({ message, like, quote, remove }: BubbleProps) {
  return [
    { id: 'reply', label: 'Reply', onPress: () => quote(message) },
    {
      id: 'like',
      label: 'Like',
      selected: Boolean(message.isLiked),
      onPress: () => like(message),
    },
    {
      id: 'delete',
      label: 'Delete',
      tone: MENU_ITEM_TONE.destructive,
      onPress: () => remove(message),
    },
  ];
}

export function Bubble(props: BubbleProps) {
  const { message } = props;
  const isMine = message.author === AUTHOR.me;
  const { bubble, ink } = useBubbleLook(isMine);

  return (
    <VStack gap="xs">
      <Menu
        openOn="longPress"
        align={isMine ? 'end' : 'start'}
        accessibilityLabel="Message"
        items={menuItems(props)}
        testID={`menu-${message.id}`}
        trigger={({ onLongPress }) => (
          <PressableScale
            onLongPress={onLongPress}
            scaleTo={HOLD_SCALE}
            accessibilityHint="Hold for more actions"
            style={[styles.bubble, bubble]}
            testID={message.id}
          >
            {message.quote ? <Quote text={message.quote} ink={ink} /> : null}
            <Text style={{ color: ink }}>{message.text}</Text>
          </PressableScale>
        )}
      />
      <BubbleFoot message={message} />
    </VStack>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '82%',
  },
});
