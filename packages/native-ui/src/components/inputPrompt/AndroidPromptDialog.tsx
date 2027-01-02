import { useCallback, useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { ScrollView, StyleSheet, TextInput } from 'react-native';
import Animated from 'react-native-reanimated';
import { Box } from '../../primitives/Box';
import { HStack } from '../../primitives/Stack';
import { Text } from '../../primitives/Text';
import { Heading } from '../../primitives/Heading';
import { PressableScale } from '../../primitives/PressableScale';
import { useAdjustOnChange } from '../../hooks/useAdjustOnChange';
import { useDebouncedPress } from '../../hooks/useDebouncedPress';
import { useTheme } from '../../theme';
import type { Spacing } from '../../tokens/spacing';
import type { TextColorToken } from '../../tokens/textTokens';
import { KeyboardArea } from '../dialog/KeyboardArea';
import { NamedModal } from '../dialog/NamedModal';
import { useDialogScale } from '../dialog/useDialogScale';
import { isWeb } from '../../utils/platform';
import { useFocusWhenShown } from './useFocusWhenShown';
import type { IOSAlertPromptOptions } from './useIOSAlertPrompt';

export type AndroidPromptDialogProps = IOSAlertPromptOptions & { placeholder?: string };

function usePromptDraft({ visible, onSubmit, onCancel }: AndroidPromptDialogProps) {
  const [value, setValue] = useState('');

  useAdjustOnChange(visible, () => setValue(''));

  const handleSubmit = useCallback(() => {
    onSubmit(value);
    setValue('');
  }, [value, onSubmit]);

  const handleCancel = useCallback(() => {
    onCancel();
    setValue('');
  }, [onCancel]);

  return { value, setValue, handleSubmit, handleCancel };
}

const ACTION_PADDING: Spacing = 'md';

interface PromptActionProps {
  label: string;
  color: TextColorToken;
  onPress: () => void;
}

/** A second tap while the dialog closes must not submit again, now with an empty draft. */
function PromptAction({ label, color, onPress }: PromptActionProps) {
  const theme = useTheme();
  const handlePress = useDebouncedPress(onPress);

  return (
    <PressableScale
      onPress={handlePress}
      accessibilityRole="button"
      style={[
        styles.action,
        { paddingVertical: theme.spacing.sm, paddingHorizontal: theme.spacing[ACTION_PADDING] },
      ]}
    >
      <Text variant="label" color={color}>
        {label}
      </Text>
    </PressableScale>
  );
}

function PromptInput(props: ComponentPropsWithRef<typeof TextInput>) {
  const theme = useTheme();

  return (
    <TextInput
      style={{
        ...theme.typography.body,
        backgroundColor: theme.colors.surfaceSecondary,
        borderRadius: theme.borderRadius.lg,
        color: theme.colors.textPrimary,
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.sm,
        marginBottom: theme.spacing.lg,
        textAlignVertical: 'center',
      }}
      placeholderTextColor={theme.colors.textTertiary}
      autoFocus={isWeb()}
      {...props}
    />
  );
}

function PromptHeader({ title, message }: Pick<AndroidPromptDialogProps, 'title' | 'message'>) {
  const theme = useTheme();

  return (
    <>
      <Heading level={3} style={{ marginBottom: theme.spacing[message ? '2xs' : 'lg'] }}>
        {title}
      </Heading>
      {message ? (
        <Text variant="body" color="textSecondary" style={{ marginBottom: theme.spacing.lg }}>
          {message}
        </Text>
      ) : null}
    </>
  );
}

function PromptCard({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const scaleStyle = useDialogScale();

  return (
    <KeyboardArea style={[styles.area, { backgroundColor: theme.colors.overlay }]}>
      <Animated.View style={[styles.backdrop, { padding: theme.spacing['3xl'] }, scaleStyle]}>
        <Box bg="surface" radius="lg" style={styles.card}>
          <ScrollView
            alwaysBounceVertical={false}
            keyboardShouldPersistTaps="always"
            contentContainerStyle={{ padding: theme.spacing.xl }}
          >
            {children}
          </ScrollView>
        </Box>
      </Animated.View>
    </KeyboardArea>
  );
}

/**
 * The row starts one padding earlier, because the empty space before the first
 * label is no reason to wrap.
 */
function PromptActions({ children }: { children: ReactNode }) {
  const theme = useTheme();

  return (
    <HStack
      justify="flex-end"
      gap="lg"
      wrap
      style={{ marginStart: -theme.spacing[ACTION_PADDING] }}
    >
      {children}
    </HStack>
  );
}

export function AndroidPromptDialog(props: AndroidPromptDialogProps) {
  const { visible, title, message, cancelLabel, submitLabel } = props;
  const { value, setValue, handleSubmit, handleCancel } = usePromptDraft(props);
  const { inputRef, handleShow } = useFocusWhenShown();

  return (
    <NamedModal name={title} visible={visible} fade onShow={handleShow} onClose={handleCancel}>
      <PromptCard>
        <PromptHeader title={title} message={message} />
        <PromptInput
          ref={inputRef}
          value={value}
          onChangeText={setValue}
          keyboardType={props.keyboardType}
          placeholder={props.placeholder}
          accessibilityLabel={message ?? title}
        />
        <PromptActions>
          <PromptAction label={cancelLabel} color="textSecondary" onPress={handleCancel} />
          <PromptAction label={submitLabel} color="primary" onPress={handleSubmit} />
        </PromptActions>
      </PromptCard>
    </NamedModal>
  );
}

const styles = StyleSheet.create({
  area: {
    flex: 1,
  },
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxHeight: '100%',
    overflow: 'hidden',
  },
  action: {
    maxWidth: '100%',
  },
});
