import { Chip, HStack, Text, VStack } from '@polprog/native-ui';
import { INTERESTS, LEAST_INTERESTS, type ChoicesProps } from './onboarding';
import { PageWords } from './PageWords';

function toggled(interests: ReadonlyArray<string>, interest: string): ReadonlyArray<string> {
  return interests.includes(interest)
    ? interests.filter((item) => item !== interest)
    : [...interests, interest];
}

export function InterestsPage({ choices, onChange }: ChoicesProps) {
  const { interests } = choices;
  const missingCount = Math.max(0, LEAST_INTERESTS - interests.length);

  return (
    <VStack gap="2xl" justify="center" flex={1}>
      <PageWords
        title="What do you like?"
        text={`Choose at least ${LEAST_INTERESTS}. You can change them later.`}
      />
      <HStack gap="sm" wrap justify="center">
        {INTERESTS.map((interest) => (
          <Chip
            key={interest}
            label={interest}
            selected={interests.includes(interest)}
            onPress={() => onChange({ interests: toggled(interests, interest) })}
          />
        ))}
      </HStack>
      <Text
        variant="bodySmall"
        color="textSecondary"
        accessibilityLiveRegion="polite"
        style={{ textAlign: 'center' }}
        testID="interests-left"
      >
        {missingCount > 0 ? `${missingCount} to go` : `${interests.length} chosen`}
      </Text>
    </VStack>
  );
}
