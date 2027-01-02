import {
  Avatar,
  Banner,
  BANNER_VARIANTS,
  Box,
  Button,
  Chip,
  HStack,
  Input,
  SegmentedControl,
  Text,
  VStack,
} from '@polprog/native-ui';
import { StyleSheet } from 'react-native';
import { ToastStill } from '../../stills/ToastStill';
import { ControlsCard } from './ControlsCard';
import { GoalCard } from './GoalCard';
import { PERIOD, TOPIC, usePreviewCopy } from './previewCopy';
import { sideBySide } from './sideBySide';
import type { PreviewState } from './usePreviewState';

const PERIODS = Object.values(PERIOD);
const TOPICS = Object.values(TOPIC);

function Greeting() {
  const copy = usePreviewCopy();

  return (
    <HStack justify="space-between" align="center">
      <VStack>
        <Text variant="bodySmall" color="textSecondary">
          {copy.greeting}
        </Text>
        <Text variant="heading">{copy.name}</Text>
      </VStack>
      <Avatar initials={copy.initials} />
    </HStack>
  );
}

function Filters({ state }: { state: PreviewState }) {
  const copy = usePreviewCopy();

  return (
    <VStack gap="smPlus">
      <SegmentedControl
        accessibilityLabel={copy.periodLabel}
        options={PERIODS.map((value) => ({ value, label: copy.periods[value] }))}
        value={state.period}
        onChange={state.setPeriod}
      />
      <HStack gap="sm" wrap>
        {TOPICS.map((topic) => (
          <Chip
            key={topic}
            label={copy.topics[topic]}
            selected={state.topic === topic}
            onPress={() => state.setTopic(topic)}
          />
        ))}
      </HStack>
    </VStack>
  );
}

function Decision() {
  const copy = usePreviewCopy();

  return (
    <HStack gap="sm" wrap>
      <Button
        title={copy.cancel}
        variant="outline"
        onPress={() => undefined}
        style={sideBySide.button}
      />
      <Button
        title={copy.remove}
        variant="danger"
        onPress={() => undefined}
        style={sideBySide.button}
      />
    </HStack>
  );
}

export function PreviewScreen({ state }: { state: PreviewState }) {
  const copy = usePreviewCopy();

  return (
    <Box bg="background" p="mdPlus" flex={1}>
      <VStack gap="lg">
        <Greeting />
        <GoalCard state={state} />
        <Filters state={state} />
        <Input
          label={copy.emailLabel}
          hint={copy.emailHint}
          value={state.email ?? copy.email}
          onChangeText={state.setEmail}
          inputMode="email"
          containerStyle={styles.field}
        />
        <ControlsCard state={state} />
        <Banner
          variant={BANNER_VARIANTS.warning}
          message={copy.notice}
          action={{ label: copy.noticeAction, onPress: () => undefined }}
        />
        <Decision />
        <ToastStill message={copy.toast} action={copy.toastAction} />
      </VStack>
    </Box>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 0 },
});
