import { Button, Popover, Text } from '@polprog/native-ui';

export function PopoverNearEdges() {
  return (
    <Popover
      placement="top"
      align="end"
      showArrow
      trigger={(trigger) => <Button title="Corner" variant="secondary" {...trigger} />}
      style={{ width: 240 }}
      testID="corner"
    >
      <Text variant="bodySmall">
        There is no room above the button or to the left of it, so the card goes below and slides to
        the right.
      </Text>
    </Popover>
  );
}
