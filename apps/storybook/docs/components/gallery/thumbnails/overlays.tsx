import {
  Box,
  Button,
  Checkbox,
  HStack,
  IconButton,
  Input,
  ListItem,
  SystemIcon,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';
import { CardStill } from '../../stills/CardStill';
import { DialogStill } from '../../stills/DialogStill';
import { RowStill } from '../../stills/RowStill';
import { SheetStill } from '../../stills/SheetStill';
import { useDemoToggle } from '../demoClock';
import { useThumbnailCopy } from './thumbnailCopy';
import { ignore, type ThumbnailsOf } from './types';

const NO_MARGIN = { marginBottom: 0 };

function ModalThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <DialogStill
      title={copy.deleteQuestion}
      footer={
        <>
          <Button title={copy.cancel} variant="ghost" size="sm" onPress={ignore} />
          <Button title={copy.delete} variant="danger" size="sm" onPress={ignore} />
        </>
      }
    >
      <Text variant="bodySmall" color="textSecondary">
        {copy.deleteNote}
      </Text>
    </DialogStill>
  );
}

function BottomSheetThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <SheetStill>
      <ListItem title={copy.monthly} omitSpacing trailing={<SystemIcon name="check" />} />
      <ListItem title={copy.yearly} omitSpacing hideDivider />
    </SheetStill>
  );
}

function ActionSheetThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <SheetStill>
      <RowStill icon="plus" label={copy.duplicate} />
      <RowStill icon="close" label={copy.delete} isDestructive />
    </SheetStill>
  );
}

function MenuThumbnail() {
  const copy = useThumbnailCopy();
  const { menu } = useTheme().components;

  return (
    <CardStill padding={menu.padding}>
      <RowStill icon="chevronUp" label={copy.share} />
      <RowStill icon="plus" label={copy.duplicate} />
      <RowStill icon="close" label={copy.delete} isDestructive />
    </CardStill>
  );
}

function PopoverThumbnail() {
  const copy = useThumbnailCopy();
  const isIncome = useDemoToggle(true);
  const { popover } = useTheme().components;

  return (
    <CardStill padding={popover.padding}>
      <Checkbox label={copy.monthly} checked={isIncome} onChange={ignore} />
      <Checkbox label={copy.yearly} checked={!isIncome} onChange={ignore} />
    </CardStill>
  );
}

function TooltipThumbnail() {
  const copy = useThumbnailCopy();
  const { colors, components } = useTheme();
  const { tooltip } = components;

  return (
    <VStack align="center" style={{ gap: tooltip.offset }}>
      <Box
        style={{
          paddingHorizontal: tooltip.paddingHorizontal,
          paddingVertical: tooltip.paddingVertical,
          borderRadius: tooltip.radius,
          backgroundColor: colors.inverseSurface,
        }}
      >
        <Text variant={tooltip.textVariant} color="onInverseSurface">
          {copy.hint}
        </Text>
      </Box>
      <IconButton
        icon={<SystemIcon name="check" />}
        variant="primary"
        accessibilityLabel={copy.hint}
        onPress={ignore}
      />
    </VStack>
  );
}

function InputPromptThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <DialogStill
      title={copy.name}
      footer={
        <HStack gap="sm">
          <Button title={copy.cancel} variant="ghost" size="sm" onPress={ignore} />
          <Button title={copy.save} size="sm" onPress={ignore} />
        </HStack>
      }
    >
      <Input
        accessibilityLabel={copy.name}
        value={copy.nameValue}
        onChangeText={ignore}
        containerStyle={NO_MARGIN}
      />
    </DialogStill>
  );
}

export const OVERLAYS_THUMBNAILS: ThumbnailsOf<'overlays'> = {
  Modal: ModalThumbnail,
  BottomSheet: BottomSheetThumbnail,
  ActionSheet: ActionSheetThumbnail,
  Menu: MenuThumbnail,
  Popover: PopoverThumbnail,
  Tooltip: TooltipThumbnail,
  InputPrompt: InputPromptThumbnail,
};
