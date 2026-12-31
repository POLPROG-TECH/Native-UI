import { useCallback, useId, useMemo, useState } from 'react';
import type { TextInputProps, TextStyle } from 'react-native';
import {
  buildFieldIds,
  fieldAccessibleName,
  fieldHintProps,
  fieldValidityProps,
  type FieldIds,
} from './fieldAccessibility';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import type { TextFieldTokens } from '../../tokens/components';

export interface UseTextFieldOptions {
  label?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  editable?: boolean;
  tokens: TextFieldTokens;
  onFocus?: TextInputProps['onFocus'];
  onBlur?: TextInputProps['onBlur'];
}

export type TextFieldInputProps = Required<
  Pick<TextInputProps, 'placeholderTextColor' | 'accessibilityState' | 'onFocus' | 'onBlur'>
> &
  Pick<TextInputProps, 'accessibilityLabel' | 'accessibilityHint'>;

export interface UseTextFieldResult {
  isFocused: boolean;
  borderColor: string;
  /** Without `lineHeight`, which aligns the placeholder of a `TextInput` unevenly. */
  inputTypography: Omit<TextStyle, 'lineHeight'>;
  boxStyle: TextStyle;
  inputProps: TextFieldInputProps;
  ids: FieldIds;
}

function useFocusState(onFocus: TextInputProps['onFocus'], onBlur: TextInputProps['onBlur']) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = useCallback<NonNullable<TextInputProps['onFocus']>>(
    (e) => {
      setIsFocused(true);
      onFocus?.(e);
    },
    [onFocus],
  );

  const handleBlur = useCallback<NonNullable<TextInputProps['onBlur']>>(
    (e) => {
      setIsFocused(false);
      onBlur?.(e);
    },
    [onBlur],
  );

  return { isFocused, handleFocus, handleBlur };
}

function resolveBorderColor({ colors }: Theme, hasError: boolean, isFocused: boolean): string {
  if (hasError) {
    return colors.error;
  }

  return isFocused ? colors.primaryText : colors.controlBorder;
}

function buildBoxStyle(theme: Theme, tokens: TextFieldTokens, borderColor: string): TextStyle {
  return {
    borderWidth: tokens.borderWidth,
    paddingHorizontal: tokens.paddingHorizontal,
    paddingVertical: tokens.paddingVertical,
    backgroundColor: theme.colors.surfaceSecondary,
    borderColor,
    borderRadius: tokens.radius,
    color: theme.colors.textPrimary,
  };
}

export function useTextField(options: UseTextFieldOptions): UseTextFieldResult {
  const theme = useTheme();
  const baseId = useId();
  const ids = useMemo(() => buildFieldIds(baseId), [baseId]);
  const { isFocused, handleFocus, handleBlur } = useFocusState(options.onFocus, options.onBlur);
  const borderColor = resolveBorderColor(theme, Boolean(options.error), isFocused);
  const { lineHeight: _lineHeight, ...inputTypography } = theme.typography.body;

  return {
    isFocused,
    borderColor,
    inputTypography,
    boxStyle: buildBoxStyle(theme, options.tokens, borderColor),
    ids,
    inputProps: {
      placeholderTextColor: theme.colors.textTertiary,
      accessibilityLabel: fieldAccessibleName(options, theme.labels.required),
      ...fieldHintProps(options.hint, ids.hint),
      ...fieldValidityProps(options),
      accessibilityState: { disabled: options.editable === false },
      onFocus: handleFocus,
      onBlur: handleBlur,
    },
  };
}
