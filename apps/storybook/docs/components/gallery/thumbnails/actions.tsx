import { ActionTile, Button, HStack, IconButton, SystemIcon, VStack } from '@polprog/native-ui';
import { useDemoToggle, useDemoValue } from '../demoClock';
import { glyph } from './glyph';
import { useThumbnailCopy } from './thumbnailCopy';
import { ignore, type ThumbnailsOf } from './types';

function ButtonThumbnail() {
  const copy = useThumbnailCopy();
  const isLoading = useDemoToggle();

  return (
    <VStack gap="sm">
      <Button title={copy.pay} loading={isLoading} onPress={ignore} />
      <Button title={copy.details} variant="secondary" onPress={ignore} />
    </VStack>
  );
}

const ICON_BUTTONS = ['default', 'primary', 'danger'] as const;
const ICON_OF = { default: 'search', primary: 'plus', danger: 'close' } as const;

function IconButtonThumbnail() {
  const copy = useThumbnailCopy();
  const labels = { default: copy.search, primary: copy.add, danger: copy.delete };

  return (
    <HStack gap="md" justify="center">
      {ICON_BUTTONS.map((variant) => (
        <IconButton
          key={variant}
          variant={variant}
          size="lg"
          icon={<SystemIcon name={ICON_OF[variant]} />}
          accessibilityLabel={labels[variant]}
          onPress={ignore}
        />
      ))}
    </HStack>
  );
}

const TONES = ['primary', 'success', 'warning'] as const;

function ActionTileThumbnail() {
  const copy = useThumbnailCopy();
  const tone = useDemoValue(TONES);

  return (
    <HStack gap="sm">
      <ActionTile icon={glyph('plus')} label={copy.add} onPress={ignore} style={FILL} tone={tone} />
      <ActionTile icon={glyph('more')} label={copy.details} onPress={ignore} style={FILL} />
    </HStack>
  );
}

const FILL = { flex: 1 };

export const ACTIONS_THUMBNAILS: ThumbnailsOf<'actions'> = {
  Button: ButtonThumbnail,
  IconButton: IconButtonThumbnail,
  ActionTile: ActionTileThumbnail,
};
