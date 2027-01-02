import { useState } from 'react';
import {
  Box,
  ListItem,
  SwipeableRow,
  SystemIcon,
  Text,
  VStack,
  type SwipeableRowProps,
} from '@polprog/native-ui';

export function SwipeableRowPlayground(options: Pick<SwipeableRowProps, 'fullSwipe' | 'disabled'>) {
  const [isRead, setRead] = useState(false);
  const [result, setResult] = useState('Swipe the row to either side.');

  return (
    <Box style={{ maxWidth: 400 }}>
      <VStack gap="md">
        <SwipeableRow
          {...options}
          leadingActions={[
            {
              id: 'read',
              label: isRead ? 'Unread' : 'Read',
              tone: 'primary',
              icon: (props) => <SystemIcon name="check" {...props} />,
              onPress: () => {
                setRead(!isRead);
                setResult(isRead ? 'Marked as unread' : 'Marked as read');
              },
            },
          ]}
          trailingActions={[
            {
              id: 'more',
              label: 'More',
              icon: (props) => <SystemIcon name="more" {...props} />,
              onPress: () => setResult('More was pressed'),
            },
            {
              id: 'delete',
              label: 'Delete',
              tone: 'danger',
              icon: (props) => <SystemIcon name="close" {...props} />,
              onPress: () => setResult('Delete was pressed'),
            },
          ]}
        >
          <ListItem title="Invoice 2026/12" subtitle="Due in 3 days" omitSpacing />
        </SwipeableRow>
        <Text color="textSecondary" accessibilityLiveRegion="polite">
          {result}
        </Text>
      </VStack>
    </Box>
  );
}
