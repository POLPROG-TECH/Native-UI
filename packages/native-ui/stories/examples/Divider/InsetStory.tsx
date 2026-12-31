import { Fragment } from 'react';
import { Box, Divider, Text } from '@polprog/native-ui';

export function DividerInsetStory() {
  return (
    <Box bg="surface" radius="md" style={{ maxWidth: 400, overflow: 'hidden' }}>
      {['Profile', 'Settings', 'Notifications', 'Sign Out'].map((item, idx, arr) => (
        <Fragment key={item}>
          <Box px="md" py="md">
            <Text variant="body">{item}</Text>
          </Box>
          {idx < arr.length - 1 && <Divider inset={16} />}
        </Fragment>
      ))}
    </Box>
  );
}
