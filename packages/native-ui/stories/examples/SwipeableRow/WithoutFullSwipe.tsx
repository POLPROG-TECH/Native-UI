import { useState } from 'react';
import { Box, ListItem, Modal, Button, SwipeableRow } from '@polprog/native-ui';

/** A long swipe only opens the row, and the app asks before anything is lost. */
export function SwipeableRowWithoutFullSwipe() {
  const [isAsking, setAsking] = useState(false);
  const stopAsking = () => setAsking(false);

  return (
    <Box style={{ maxWidth: 400 }}>
      <SwipeableRow
        fullSwipe={false}
        trailingActions={[
          { id: 'delete', label: 'Delete', tone: 'danger', onPress: () => setAsking(true) },
        ]}
      >
        <ListItem title="Savings account" value="12 400.00" omitSpacing />
      </SwipeableRow>
      <Modal visible={isAsking} onClose={stopAsking}>
        <Modal.Header>Delete this account?</Modal.Header>
        <Modal.Footer>
          <Button title="Keep it" variant="ghost" onPress={stopAsking} />
          <Button title="Delete" variant="danger" onPress={stopAsking} />
        </Modal.Footer>
      </Modal>
    </Box>
  );
}
