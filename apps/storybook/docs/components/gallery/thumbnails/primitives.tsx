import {
  Box,
  Divider,
  Heading,
  HStack,
  MarqueeText,
  PaginationDots,
  PressableScale,
  SectionLabel,
  SystemIcon,
  Text,
  useTheme,
  VStack,
  type SystemIconName,
} from '@polprog/native-ui';
import { useDemoValue } from '../demoClock';
import { useThumbnailCopy } from './thumbnailCopy';
import { ignore, type ThumbnailsOf } from './types';

const TILE_SIZE = 44;
const TILES = ['success', 'warning', 'error'] as const;
const SIGNS: ReadonlyArray<SystemIconName> = ['check', 'plus', 'search', 'info', 'more'];
const PAGES = [0, 1, 2, 3] as const;

function TextThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <VStack gap="xs">
      <Text variant="bodyLarge">{copy.welcome}</Text>
      <Text>{copy.welcomeNote}</Text>
      <Text variant="caption" color="textSecondary">
        {copy.spentNote}
      </Text>
    </VStack>
  );
}

function HeadingThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <VStack>
      <Heading>{copy.welcome}</Heading>
      <Heading level={3}>{copy.settings}</Heading>
    </VStack>
  );
}

function SectionLabelThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <VStack>
      <SectionLabel>{copy.notifications}</SectionLabel>
      <Text>{copy.notificationsNote}</Text>
    </VStack>
  );
}

function MarqueeTextThumbnail() {
  return (
    <MarqueeText text={useThumbnailCopy().longTitle} style={useTheme().typography.bodyLarge} />
  );
}

function BoxThumbnail() {
  return (
    <Box bg="primaryLight" p="lg" radius="lg">
      <Box bg="surface" p="md" radius="md" elevation="sm">
        <Text variant="label">{useThumbnailCopy().welcome}</Text>
      </Box>
    </Box>
  );
}

const TILE = { width: TILE_SIZE, height: TILE_SIZE };

function StackThumbnail() {
  return (
    <HStack gap="md" justify="center">
      <VStack gap="sm">
        <Box bg="primary" radius="md" style={TILE} />
        <Box bg="primaryLight" radius="md" style={TILE} />
      </VStack>
      {TILES.map((color) => (
        <Box key={color} bg={color} radius="md" style={TILE} />
      ))}
    </HStack>
  );
}

function DividerThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <VStack gap="smPlus">
      <Text>{copy.monthly}</Text>
      <Divider />
      <Text>{copy.yearly}</Text>
    </VStack>
  );
}

function SystemIconThumbnail() {
  const { colors, iconSize } = useTheme();

  return (
    <HStack gap="md" justify="center">
      {SIGNS.map((name) => (
        <SystemIcon key={name} name={name} color={colors.textPrimary} size={iconSize.lg} />
      ))}
    </HStack>
  );
}

function PaginationDotsThumbnail() {
  return (
    <HStack justify="center">
      <PaginationDots count={PAGES.length} current={useDemoValue<number>(PAGES)} />
    </HStack>
  );
}

function PressableScaleThumbnail() {
  return (
    <PressableScale onPress={ignore}>
      <Box bg="primaryLight" p="lg" radius="lg">
        <Text variant="label" color="primaryText" align="center">
          {useThumbnailCopy().start}
        </Text>
      </Box>
    </PressableScale>
  );
}

export const PRIMITIVES_THUMBNAILS: ThumbnailsOf<'primitives'> = {
  Text: TextThumbnail,
  Heading: HeadingThumbnail,
  SectionLabel: SectionLabelThumbnail,
  MarqueeText: MarqueeTextThumbnail,
  Box: BoxThumbnail,
  Stack: StackThumbnail,
  Divider: DividerThumbnail,
  SystemIcon: SystemIconThumbnail,
  PaginationDots: PaginationDotsThumbnail,
  PressableScale: PressableScaleThumbnail,
};
