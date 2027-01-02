import { Card, Divider, SettingsRow, useTheme, VStack } from '@polprog/native-ui';
import { CheckBadge } from '../shared/CheckBadge';
import type { Choices } from './onboarding';
import { PageWords } from './PageWords';

export function ReadyPage({ choices }: { choices: Choices }) {
  const { colors } = useTheme();

  return (
    <VStack gap="xl" justify="center" flex={1}>
      <CheckBadge fill={colors.primary} ink={colors.onPrimary} />
      <PageWords title="You are all set" text="Your first plan is one tap away." />
      <Card>
        <SettingsRow label="Interests" value={`${choices.interests.length}`} />
        <Divider />
        <SettingsRow label="Color" value={choices.brand.name} />
      </Card>
    </VStack>
  );
}
