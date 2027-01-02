import {
  AnimatedList,
  Badge,
  ListHeader,
  ListItem,
  ListSection,
  ListSwitchItem,
  ReorderableList,
  SettingsRow,
  SwipeableRow,
} from '@polprog/native-ui';
import { useDemoStep, useDemoToggle } from '../demoClock';
import { glyph } from './glyph';
import { useThumbnailCopy } from './thumbnailCopy';
import { ignore, type ThumbnailsOf } from './types';

const ROWS = 2;
const same = (text: string) => text;

function ListItemThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <ListItem
      title={copy.people[0] ?? ''}
      subtitle={copy.emailValue}
      trailing={<Badge label={copy.send} variant="info" />}
      hideDivider
    />
  );
}

function ListSectionThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <ListSection grouped title={copy.settings} style={NO_MARGIN}>
      <ListItem title={copy.notifications} onPress={ignore} />
      <ListItem title={copy.privacy} onPress={ignore} />
    </ListSection>
  );
}

const NO_MARGIN = { marginBottom: 0 };

function ListHeaderThumbnail() {
  const copy = useThumbnailCopy();

  return <ListHeader title={copy.settings} subtitle={copy.notificationsNote} size="sm" />;
}

function ListSwitchItemThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <ListSwitchItem
      label={copy.notifications}
      subtitle={copy.notificationsNote}
      value={useDemoToggle(true)}
      onValueChange={ignore}
      hideDivider
    />
  );
}

function SettingsRowThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <SettingsRow
      icon={glyph('info')}
      label={copy.privacy}
      subtitle={copy.privacyNote}
      onPress={ignore}
      isLast
    />
  );
}

function SwipeableRowThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <SwipeableRow
      trailingActions={[
        { id: 'delete', label: copy.delete, tone: 'danger', icon: glyph('close'), onPress: ignore },
      ]}
    >
      <ListItem title={copy.people[0] ?? ''} subtitle={copy.archive} omitSpacing hideDivider />
    </SwipeableRow>
  );
}

function ReorderableListThumbnail() {
  const copy = useThumbnailCopy();

  return (
    <ReorderableList
      data={copy.tasks.slice(0, ROWS)}
      keyExtractor={same}
      itemLabel={same}
      renderItem={(task, { handle }) => <ListItem title={task} trailing={handle} omitSpacing />}
      onReorder={ignore}
    />
  );
}

function AnimatedListThumbnail() {
  const copy = useThumbnailCopy();
  const step = useDemoStep();
  const first = step % copy.tasks.length;
  const turned = [...copy.tasks.slice(first), ...copy.tasks.slice(0, first)];

  return (
    <AnimatedList
      data={turned.slice(0, ROWS)}
      keyExtractor={same}
      renderItem={(task) => <ListItem title={task} omitSpacing />}
    />
  );
}

export const LISTS_THUMBNAILS: ThumbnailsOf<'lists'> = {
  ListItem: ListItemThumbnail,
  ListSection: ListSectionThumbnail,
  ListHeader: ListHeaderThumbnail,
  ListSwitchItem: ListSwitchItemThumbnail,
  SettingsRow: SettingsRowThumbnail,
  SwipeableRow: SwipeableRowThumbnail,
  ReorderableList: ReorderableListThumbnail,
  AnimatedList: AnimatedListThumbnail,
};
