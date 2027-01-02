import {
  Avatar,
  Badge,
  Card,
  HStack,
  ProgressBar,
  SystemIcon,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';
import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAllowedMotion } from '../shared/useAllowedMotion';
import { PageWords } from './PageWords';

const STAGGER_MS = 110;
const GOAL_PROGRESS = 0.68;

interface FloatingProps {
  order: number;
  style: ViewStyle;
  children: ReactNode;
}

function Floating({ order, style, children }: FloatingProps) {
  const entering = useAllowedMotion(FadeInDown.springify().delay(order * STAGGER_MS));

  return (
    <Animated.View entering={entering}>
      <View style={style}>{children}</View>
    </Animated.View>
  );
}

function GoalCard() {
  return (
    <Card elevation="lg">
      <VStack gap="sm">
        <HStack justify="space-between" align="center">
          <Text variant="label">Trip to Lisbon</Text>
          <Badge label="On track" variant="success" />
        </HStack>
        <ProgressBar progress={GOAL_PROGRESS} accessibilityLabel="Trip to Lisbon" />
      </VStack>
    </Card>
  );
}

function FriendCard() {
  return (
    <Card elevation="lg">
      <HStack gap="sm" align="center">
        <Avatar initials="MN" name="Maya Nowak" size="sm" />
        <Text variant="bodySmall">Maya joined your trip</Text>
      </HStack>
    </Card>
  );
}

function DoneCard() {
  const { colors, iconSize } = useTheme();

  return (
    <Card elevation="lg">
      <HStack gap="sm" align="center">
        <SystemIcon name="check" size={iconSize.sm} color={colors.successText} />
        <Text variant="bodySmall">Flights booked</Text>
      </HStack>
    </Card>
  );
}

/** The picture is made of real components, so it follows the theme and stays sharp. */
export function WelcomePage() {
  const { spacing } = useTheme();

  return (
    <VStack gap="2xl" justify="center" flex={1}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        aria-hidden
        style={{ gap: spacing.md }}
      >
        <Floating order={1} style={styles.left}>
          <FriendCard />
        </Floating>
        <Floating order={0} style={styles.middle}>
          <GoalCard />
        </Floating>
        <Floating order={2} style={styles.right}>
          <DoneCard />
        </Floating>
      </View>
      <PageWords
        title="Plans that happen"
        text="Save together, book together and see at once who is in."
      />
    </VStack>
  );
}

const styles = StyleSheet.create({
  left: {
    alignSelf: 'flex-start',
    transform: [{ rotate: '-3deg' }],
  },
  middle: {
    transform: [{ rotate: '1deg' }],
  },
  right: {
    alignSelf: 'flex-end',
    transform: [{ rotate: '4deg' }],
  },
});
