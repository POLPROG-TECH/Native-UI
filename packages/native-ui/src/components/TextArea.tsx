import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';
import {
  TextInput,
  useWindowDimensions,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../theme';
import type { Theme } from '../theme/types';
import { useTextField } from './field/useTextField';
import { FieldFrame } from './field/FieldFrame';
import type { TypographyStyle } from '../tokens/typography';

type TextInputRef = ComponentRef<typeof TextInput>;

export interface TextAreaProps extends Omit<TextInputProps, 'multiline'> {
  label?: string;
  /** Help text below the field; screen readers read it as the hint. */
  hint?: string;
  error?: string;
  required?: boolean;
  /**
   * Lines of body text the field has room for. With more it grows, or scrolls on web.
   * @default theme.components.textArea.defaultLines (4)
   */
  lines?: number;
  containerStyle?: StyleProp<ViewStyle>;
}

type TextAreaType = ForwardRefExoticComponent<TextAreaProps & RefAttributes<TextInputRef>>;

function textScaleOf(props: TextInputProps, systemScale: number): number {
  const { allowFontScaling = true, maxFontSizeMultiplier: limit } = props;

  if (!allowFontScaling) {
    return 1;
  }

  /* React Native reads 0 as "no limit". */
  return limit ? Math.min(systemScale, limit) : systemScale;
}

function minHeightForLines(theme: Theme, lines: number | undefined, textScale: number): number {
  const tokens = theme.components.textArea;
  /* A typography object built in plain JS may leave the body line height out. */
  const body: Partial<TypographyStyle> = theme.typography.body;
  const lineHeight = (body.lineHeight ?? tokens.fallbackLineHeight) * textScale;
  const edges = 2 * (tokens.paddingVertical + tokens.borderWidth);

  return (lines ?? tokens.defaultLines) * lineHeight + edges;
}

/**
 * Multiline text input (textarea equivalent) with label and error support.
 * The `ref` is forwarded to the underlying `TextInput` so consumers can call
 * `.focus()` / `.blur()` imperatively.
 */
export const TextArea: TextAreaType = forwardRef<TextInputRef, TextAreaProps>(function TextArea(
  { label, hint, error, required, lines, containerStyle, style, onFocus, onBlur, testID, ...props },
  ref,
) {
  const theme = useTheme();
  const tokens = theme.components.textArea;
  const texts = { label, hint, required, error };
  const field = useTextField({ ...texts, editable: props.editable, tokens, onFocus, onBlur });
  const { fontScale } = useWindowDimensions();
  const minHeight = minHeightForLines(theme, lines, textScaleOf(props, fontScale));

  return (
    <FieldFrame
      {...texts}
      ids={field.ids}
      style={[{ marginBottom: tokens.containerMarginBottom }, containerStyle]}
      testID={testID ? `${testID}-container` : undefined}
    >
      <TextInput
        ref={ref}
        testID={testID}
        multiline
        textAlignVertical="top"
        style={[field.inputTypography, { ...field.boxStyle, minHeight }, style]}
        {...field.inputProps}
        {...props}
      />
    </FieldFrame>
  );
});
