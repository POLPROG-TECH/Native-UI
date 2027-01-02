import { useState } from 'react';
import {
  AnimatedList,
  Box,
  Button,
  ListItem,
  SwipeableRow,
  SystemIcon,
  VStack,
} from '@polprog/native-ui';

const MESSAGES = [
  { id: 'studio', from: 'Studio North', subject: 'The logo in three versions' },
  { id: 'bank', from: 'Bank', subject: 'Your statement for December' },
  { id: 'anna', from: 'Anna', subject: 'Are we still on for Friday?' },
  { id: 'post', from: 'Post office', subject: 'The parcel is waiting for you' },
];

/** The rows under a removed one move up, because they live in an AnimatedList. */
export function SwipeableRowInbox() {
  const [messages, setMessages] = useState(MESSAGES);
  const remove = (gone: string) => setMessages(messages.filter(({ id }) => id !== gone));

  return (
    <Box style={{ maxWidth: 400 }}>
      <VStack gap="md">
        <AnimatedList
          data={messages}
          keyExtractor={({ id }) => id}
          renderItem={({ id, from, subject }) => (
            <SwipeableRow
              trailingActions={[
                {
                  id: 'archive',
                  label: 'Archive',
                  tone: 'success',
                  icon: (props) => <SystemIcon name="check" {...props} />,
                  onPress: () => remove(id),
                },
                {
                  id: 'delete',
                  label: 'Delete',
                  tone: 'danger',
                  icon: (props) => <SystemIcon name="close" {...props} />,
                  onPress: () => remove(id),
                },
              ]}
            >
              <ListItem title={from} subtitle={subject} omitSpacing />
            </SwipeableRow>
          )}
        />
        <Button
          title="Bring the messages back"
          variant="outline"
          disabled={messages.length === MESSAGES.length}
          onPress={() => setMessages(MESSAGES)}
        />
      </VStack>
    </Box>
  );
}
