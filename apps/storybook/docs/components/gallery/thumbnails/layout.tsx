import {
  Accordion,
  Box,
  Button,
  Card,
  KeyboardLiftedFooter,
  ScreenContainer,
  Section,
  Skeleton,
  Text,
  VStack,
} from '@polprog/native-ui';
import { useDemoToggle } from '../demoClock';
import { useThumbnailCopy } from './thumbnailCopy';
import { ignore, type ThumbnailsOf } from './types';

const FULL = '100%';
const LINE_HEIGHT = 10;
const KEYBOARD = { height: 56, marginHorizontal: -20, marginBottom: -20 };

function CardThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <Card>
      <Text variant="label">{copy.welcome}</Text>
      <Text variant="bodySmall" color="textSecondary">
        {copy.welcomeNote}
      </Text>
    </Card>
  );
}

function SectionThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <Section
      title={copy.spent}
      action={<Button title={copy.seeAll} variant="ghost" size="sm" onPress={ignore} />}
      style={NO_SPACE}
    >
      <Text color="textSecondary">{copy.spentNote}</Text>
    </Section>
  );
}

const NO_SPACE = { paddingHorizontal: 0, marginBottom: 0 };

function AccordionThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <Accordion title={copy.question} expanded={useDemoToggle(true)}>
      <Text color="textSecondary">{copy.answer}</Text>
    </Accordion>
  );
}

function ScreenContainerThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <Box bg="surface" radius="lg" flex={1}>
      <ScreenContainer>
        <VStack gap="sm" style={{ paddingTop: LINE_HEIGHT * 2 }}>
          <Text variant="label">{copy.welcome}</Text>
          <Skeleton width={FULL} height={LINE_HEIGHT} />
          <Skeleton width="70%" height={LINE_HEIGHT} />
        </VStack>
      </ScreenContainer>
    </Box>
  );
}

function FooterThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <VStack flex={1} justify="flex-end">
      <KeyboardLiftedFooter>
        <Box py="smPlus">
          <Button title={copy.save} onPress={ignore} />
        </Box>
      </KeyboardLiftedFooter>
      <Box bg="surfaceSecondary" style={KEYBOARD} />
    </VStack>
  );
}

export const LAYOUT_THUMBNAILS: ThumbnailsOf<'layout'> = {
  Card: CardThumbnail,
  Section: SectionThumbnail,
  Accordion: AccordionThumbnail,
  ScreenContainer: ScreenContainerThumbnail,
  KeyboardLiftedFooter: FooterThumbnail,
};
