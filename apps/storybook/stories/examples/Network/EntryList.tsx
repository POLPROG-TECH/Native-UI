import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  EmptyState,
  Heading,
  HStack,
  Skeleton,
  Text,
  VStack,
} from '@polprog/native-ui';

/** Your endpoint. It answers `GET` with a JSON array of entries. */
const ENTRIES_URL = 'https://api.example.com/entries';
const SKELETON_ROWS = [1, 2, 3, 4];
const LIST_STYLE = { maxWidth: 420 };

interface Entry {
  id: string;
  title: string;
  amount: number;
  date: string;
}

const LOAD_STATUS = { loading: 'loading', error: 'error', success: 'success' } as const;

type LoadState =
  | { status: typeof LOAD_STATUS.loading }
  | { status: typeof LOAD_STATUS.error; message: string }
  | { status: typeof LOAD_STATUS.success; entries: Entry[] };

const FIRST_ENTRY: Entry = { id: 'new', title: 'New entry', amount: 0, date: '2026-04-21' };

function isEntry(value: unknown): value is Entry {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'amount' in value &&
    typeof value.amount === 'number' &&
    'date' in value &&
    typeof value.date === 'string'
  );
}

async function loadEntries(signal: AbortSignal): Promise<Entry[]> {
  const response = await fetch(ENTRIES_URL, { signal });

  if (!response.ok) {
    throw new Error(`The server answered with status ${response.status}.`);
  }

  const body: unknown = await response.json();

  if (!Array.isArray(body) || !body.every(isEntry)) {
    throw new Error('The server sent an unexpected response.');
  }

  return body;
}

function EntriesSkeleton() {
  return (
    <VStack gap="md" style={LIST_STYLE}>
      <Heading level={3}>Recent entries</Heading>
      {SKELETON_ROWS.map((row) => (
        <HStack key={row} gap="md" align="center">
          <Skeleton width={40} height={40} borderRadius={10} />
          <VStack gap="xs" style={{ flex: 1 }}>
            <Skeleton width="60%" height={16} borderRadius={4} />
            <Skeleton width="30%" height={12} borderRadius={4} />
          </VStack>
          <Skeleton width={60} height={16} borderRadius={4} />
        </HStack>
      ))}
    </VStack>
  );
}

function EntryRows({ entries }: { entries: Entry[] }) {
  return (
    <VStack gap="sm" style={LIST_STYLE}>
      <Heading level={3}>Recent entries</Heading>
      {entries.map((entry) => (
        <Card key={entry.id}>
          <HStack gap="md" align="center">
            <VStack gap="xs" style={{ flex: 1 }}>
              <Text variant="body">{entry.title}</Text>
              <Text variant="caption" color="textSecondary">
                {entry.date}
              </Text>
            </VStack>
            <Text variant="body" style={{ fontVariant: ['tabular-nums'] }}>
              {entry.amount.toFixed(2)} zł
            </Text>
          </HStack>
        </Card>
      ))}
    </VStack>
  );
}

function useEntries() {
  const [state, setState] = useState<LoadState>({ status: LOAD_STATUS.loading });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    loadEntries(controller.signal)
      .then((entries) => setState({ status: LOAD_STATUS.success, entries }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        setState({
          status: LOAD_STATUS.error,
          message: error instanceof Error ? error.message : 'Unknown error',
        });
      });

    return () => controller.abort();
  }, [attempt]);

  const reload = () => {
    setState({ status: LOAD_STATUS.loading });
    setAttempt((count) => count + 1);
  };

  const add = (entry: Entry) => setState({ status: LOAD_STATUS.success, entries: [entry] });

  return { state, reload, add };
}

function EntriesContent({ state, reload, add }: ReturnType<typeof useEntries>) {
  if (state.status === LOAD_STATUS.loading) {
    return <EntriesSkeleton />;
  }

  if (state.status === LOAD_STATUS.error) {
    return (
      <Box style={LIST_STYLE}>
        <EmptyState
          icon="⚠️"
          title="Could not load entries"
          message={state.message}
          action={<Button title="Try again" onPress={reload} />}
        />
      </Box>
    );
  }

  if (state.entries.length === 0) {
    return (
      <Box style={LIST_STYLE}>
        <EmptyState
          icon="📭"
          title="No entries yet"
          message="Add your first one to see it here."
          action={<Button title="Add entry" onPress={() => add(FIRST_ENTRY)} />}
        />
      </Box>
    );
  }

  return <EntryRows entries={state.entries} />;
}

export function EntryList() {
  const entries = useEntries();

  return (
    <VStack gap="md">
      <HStack gap="sm" justify="flex-end">
        <Button title="Refresh" variant="ghost" size="sm" onPress={entries.reload} />
      </HStack>
      <EntriesContent {...entries} />
    </VStack>
  );
}
