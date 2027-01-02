import {
  Banner,
  Button,
  ConfettiOverlay,
  EmptyState,
  ProgressBar,
  SkeletonCard,
  Spinner,
  SystemIcon,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';
import { ToastStill } from '../../stills/ToastStill';
import { useDemoToggle, useDemoValue } from '../demoClock';
import { glyph } from './glyph';
import { useThumbnailCopy } from './thumbnailCopy';
import { ignore, type ThumbnailsOf } from './types';

function ToastThumbnail() {
  const copy = useThumbnailCopy();

  return <ToastStill message={copy.saved} action={copy.undo} />;
}

function BannerThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <Banner
      variant="warning"
      message={copy.attention}
      action={{ label: copy.details, onPress: ignore }}
    />
  );
}

const PERCENT = 100;
const SHARES = [35, 70, 100] as const;

function ProgressBarThumbnail() {
  const copy = useThumbnailCopy();
  const share = useDemoValue(SHARES);

  return (
    <VStack gap="sm">
      <Text variant="label">
        {copy.spent}: {share}%
      </Text>
      <ProgressBar value={share / PERCENT} accessibilityLabel={copy.spent} />
    </VStack>
  );
}

function SpinnerThumbnail() {
  return <Spinner label={useThumbnailCopy().loading} />;
}

function SkeletonThumbnail() {
  return <SkeletonCard withAvatar lines={2} />;
}

function EmptyStateThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <EmptyState
      size="sm"
      fill={false}
      icon={glyph('search')}
      title={copy.emptyTitle}
      message={copy.emptyMessage}
    />
  );
}

/** A real failure would be written to the console, so only the look of the fallback is shown. */
function ErrorBoundaryThumbnail() {
  const copy = useThumbnailCopy();
  const { colors, components } = useTheme();

  return (
    <VStack gap="sm" align="center">
      <SystemIcon name="alert" color={colors.errorText} size={components.errorBoundary.iconSize} />
      <Text color="textSecondary">{copy.unexpected}</Text>
      <Button title={copy.retry} variant="secondary" size="sm" onPress={ignore} />
    </VStack>
  );
}

function ConfettiThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <>
      <VStack align="center">
        <Text variant="heading">{copy.goal}</Text>
      </VStack>
      <ConfettiOverlay visible={useDemoToggle()} />
    </>
  );
}

export const FEEDBACK_THUMBNAILS: ThumbnailsOf<'feedback'> = {
  Toast: ToastThumbnail,
  Banner: BannerThumbnail,
  ProgressBar: ProgressBarThumbnail,
  Spinner: SpinnerThumbnail,
  Skeleton: SkeletonThumbnail,
  EmptyState: EmptyStateThumbnail,
  ErrorBoundary: ErrorBoundaryThumbnail,
  ConfettiOverlay: ConfettiThumbnail,
};
