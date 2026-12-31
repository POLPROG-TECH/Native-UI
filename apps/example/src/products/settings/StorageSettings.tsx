import { BottomSheet, Button, Heading, ListSection, SettingsRow, Text } from '@polprog/native-ui';
import { useState } from 'react';
import { ConfirmDialog } from '../shared/ConfirmDialog';
import type { SettingsPartProps } from './settingsPartProps';

/** The dialog is rendered inside the sheet, so Back and Escape close the dialog first. */
export function StorageSettings({ settings, texts, onChange }: SettingsPartProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isAsking, setIsAsking] = useState(false);
  const hasFiles = settings.offlineMegabytes > 0;
  const size = hasFiles ? `${settings.offlineMegabytes} MB` : texts.noOfflineFiles;

  const deleteFiles = () => {
    setIsAsking(false);
    onChange({ offlineMegabytes: 0 });
  };

  return (
    <>
      <ListSection title={texts.storage} grouped>
        <SettingsRow
          label={texts.offlineFiles}
          value={size}
          onPress={() => setIsSheetOpen(true)}
          isLast
          testID="offline-files"
        />
      </ListSection>
      <BottomSheet visible={isSheetOpen} onClose={() => setIsSheetOpen(false)} testID="files-sheet">
        <BottomSheet.Header>
          <Heading level={3}>{texts.offlineFiles}</Heading>
        </BottomSheet.Header>
        <BottomSheet.Body>
          <Text>{texts.offlineExplanation}</Text>
          <Text color="textSecondary" testID="files-size">
            {size}
          </Text>
        </BottomSheet.Body>
        <BottomSheet.Footer>
          <Button
            title={texts.deleteFiles}
            variant="danger"
            disabled={!hasFiles}
            onPress={() => setIsAsking(true)}
            testID="delete-files"
          />
          <Button title={texts.done} onPress={() => setIsSheetOpen(false)} />
        </BottomSheet.Footer>
        <ConfirmDialog
          visible={isAsking}
          title={texts.deleteQuestion}
          message={texts.deleteExplanation}
          confirmLabel={texts.deleteFiles}
          cancelLabel={texts.keepFiles}
          onConfirm={deleteFiles}
          onCancel={() => setIsAsking(false)}
          testID="delete-dialog"
        />
      </BottomSheet>
    </>
  );
}
