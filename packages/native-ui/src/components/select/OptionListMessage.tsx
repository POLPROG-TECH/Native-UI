import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme';
import { announceOnIOS } from '../../utils/announce';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { Button } from '../Button';
import { SELECT_STATUS, type SelectStatus } from './types';

interface OptionListMessageProps {
  status: SelectStatus;
  isEmpty: boolean;
  onRetry?: () => void;
}

function useMessagePadding() {
  const tokens = useTheme().components.select;

  return {
    paddingHorizontal: tokens.optionPaddingHorizontal,
    paddingVertical: tokens.messagePaddingVertical,
  };
}

function LoadingMessage() {
  const theme = useTheme();

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={theme.labels.loadingIndicator}
      accessibilityLiveRegion="polite"
      style={[styles.message, useMessagePadding()]}
    >
      <ActivityIndicator {...hiddenFromAccessibility} color={theme.colors.primaryText} />
    </View>
  );
}

function TextMessage({ text, onRetry }: { text: string; onRetry?: () => void }) {
  const theme = useTheme();

  useEffect(() => announceOnIOS(text), [text]);

  return (
    <View style={[styles.message, { gap: theme.spacing.smPlus }, useMessagePadding()]}>
      <Text
        accessibilityLiveRegion="polite"
        style={[theme.typography.body, styles.text, { color: theme.colors.textSecondary }]}
      >
        {text}
      </Text>
      {onRetry && (
        <Button title={theme.labels.errorRetry} variant="secondary" size="sm" onPress={onRetry} />
      )}
    </View>
  );
}

export function OptionListMessage({ status, isEmpty, onRetry }: OptionListMessageProps) {
  const { labels } = useTheme();

  if (status === SELECT_STATUS.loading) {
    return <LoadingMessage />;
  }

  if (status === SELECT_STATUS.failed) {
    return <TextMessage text={labels.errorMessage} onRetry={onRetry} />;
  }

  return isEmpty ? <TextMessage text={labels.noResults} /> : null;
}

const styles = StyleSheet.create({
  message: {
    alignItems: 'center',
  },
  text: {
    textAlign: 'center',
  },
});
