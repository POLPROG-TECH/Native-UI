import {
  Avatar,
  Badge,
  Button,
  Card,
  Chip,
  formatDecimal,
  Heading,
  HStack,
  INVALID_NUMBER,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';
import { skillOptions, type Profile } from './profile';

export interface ProfileCardProps {
  profile: Profile;
  onEdit: () => void;
}

function RateText({ rate }: { rate: Profile['hourlyRate'] }) {
  const { locale } = useTheme();

  if (rate === null || rate === INVALID_NUMBER) {
    return <Text color="textSecondary">Rate on request</Text>;
  }

  return <Text testID="profile-rate">{formatDecimal(rate, { locale })} EUR per hour</Text>;
}

export function ProfileCard({ profile, onEdit }: ProfileCardProps) {
  return (
    <Card>
      <VStack gap="md">
        <HStack gap="md" style={{ alignItems: 'center' }}>
          <Avatar name={profile.name} size="lg" />
          <VStack gap="xs" style={{ flex: 1 }}>
            <Heading level={2}>{profile.name}</Heading>
            <Text color="textSecondary">@{profile.handle}</Text>
          </VStack>
        </HStack>
        {profile.isAvailable && (
          <Badge label="Available" variant="success" style={{ alignSelf: 'flex-start' }} />
        )}
        <Text>{profile.headline}</Text>
        <RateText rate={profile.hourlyRate} />
        <HStack gap="sm" style={{ flexWrap: 'wrap' }}>
          {skillOptions(profile.skills).map(({ value, label }) => (
            <Chip key={value} label={label} variant="outline" />
          ))}
        </HStack>
        <Button title="Edit profile" onPress={onEdit} testID="profile-edit" />
      </VStack>
    </Card>
  );
}
