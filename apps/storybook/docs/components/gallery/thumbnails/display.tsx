import { useState } from 'react';
import {
  Avatar,
  Badge,
  ChipGroup,
  Countdown,
  HStack,
  StatTile,
  Text,
  VStack,
} from '@polprog/native-ui';
import { useDemoValue } from '../demoClock';
import { useThumbnailCopy } from './thumbnailCopy';
import type { ThumbnailsOf } from './types';

const AVATAR_SIZES = ['md', 'lg', 'xl'] as const;

function AvatarThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <HStack gap="smPlus" justify="center">
      {copy.people.map((name, index) => (
        <Avatar key={name} name={name} size={AVATAR_SIZES[index]} />
      ))}
    </HStack>
  );
}

const UNREAD = [3, 12, 120] as const;

function BadgeThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <ChipGroup style={CENTERED}>
      <Badge count={useDemoValue<number>(UNREAD)} />
      <Badge label={copy.saved} variant="success" />
      <Badge label={copy.send} variant="info" />
    </ChipGroup>
  );
}

const CENTERED = { justifyContent: 'center', alignItems: 'center' } as const;

function StatTileThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <HStack>
      <StatTile label={copy.spent} value="1 240 zł" caption={copy.spentNote} tone="success" />
    </HStack>
  );
}

const TWO_HOURS_MS = 2 * 60 * 60 * 1000 + 15 * 60 * 1000;

function CountdownThumbnail() {
  const copy = useThumbnailCopy();
  const [deadline] = useState(() => Date.now() + TWO_HOURS_MS);

  return (
    <VStack align="center">
      <Text variant="bodySmall" color="textSecondary">
        {copy.deadline}
      </Text>
      <Countdown to={deadline} format="hms" variant="heading" />
    </VStack>
  );
}

export const DISPLAY_THUMBNAILS: ThumbnailsOf<'display'> = {
  Avatar: AvatarThumbnail,
  Badge: BadgeThumbnail,
  StatTile: StatTileThumbnail,
  Countdown: CountdownThumbnail,
};
