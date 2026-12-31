import { Box, Countdown, Text, VStack } from '@polprog/native-ui';

export function CountdownDailyChallenge() {
  const nextMidnight = new Date();
  nextMidnight.setHours(24, 0, 0, 0);

  return (
    <Box p="lg" bg="surface" radius="lg" elevation="sm" style={{ maxWidth: 360 }}>
      <VStack gap="sm">
        <Text variant="h3">Today's challenge</Text>
        <Text variant="body" color="textSecondary">
          Solve the same shuffle as everyone else. One photo. One day.
        </Text>
        <Countdown
          to={nextMidnight}
          format="auto"
          variant="caption"
          color="textTertiary"
          renderLabel={(s) => `Ends in ${s}`}
        />
      </VStack>
    </Box>
  );
}
