import type React from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { FieldLabel } from '../FieldLabel';
import { FieldError } from '../FieldError';
import { FieldHint } from '../FieldHint';
import type { FieldIds } from './fieldAccessibility';

export interface FieldFrameProps {
  label?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  ids?: FieldIds;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  children: React.ReactNode;
  overlay?: React.ReactNode;
}

export function FieldFrame(props: FieldFrameProps) {
  const { label, required, hint, error, ids, style, testID, children } = props;

  return (
    <View testID={testID} style={style}>
      {label ? <FieldLabel label={label} required={required} nativeID={ids?.label} /> : null}
      {children}
      {hint ? <FieldHint hint={hint} nativeID={ids?.hint} /> : null}
      {error ? <FieldError error={error} nativeID={ids?.error} /> : null}
      {props.overlay}
    </View>
  );
}
