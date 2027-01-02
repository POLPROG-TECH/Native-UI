import type React from 'react';
import {
  TextInput,
  TouchableOpacity,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useFocusRing } from '../../hooks/useFocusRing';
import { useTheme } from '../../theme';
import { SystemIcon } from '../../primitives/SystemIcon';

type TextInputRef = React.ComponentRef<typeof TextInput>;

interface SearchInputProps {
  inputRef: React.RefObject<TextInputRef | null>;
  value: string;
  onChangeText: (text: string) => void;
  style: StyleProp<TextStyle>;
  placeholder?: string;
  accessibilityLabel?: string;
  testID?: string;
}

export function SearchInput({ inputRef, accessibilityLabel, ...props }: SearchInputProps) {
  const theme = useTheme();

  return (
    <TextInput
      ref={inputRef}
      testID={props.testID}
      style={props.style}
      placeholder={props.placeholder}
      placeholderTextColor={theme.colors.textTertiary}
      value={props.value}
      onChangeText={props.onChangeText}
      returnKeyType="search"
      accessibilityLabel={accessibilityLabel ?? props.placeholder}
    />
  );
}

interface SearchClearButtonProps {
  style: ViewStyle[];
  onPress: () => void;
  accessibilityLabel?: string;
  testID?: string;
}

export function SearchClearButton({
  style,
  onPress,
  accessibilityLabel,
  testID,
}: SearchClearButtonProps) {
  const theme = useTheme();
  const tokens = theme.components.searchBar;
  const { focusProps, focusRingStyle } = useFocusRing();

  return (
    <TouchableOpacity
      testID={testID}
      style={[...style, focusRingStyle]}
      onPress={onPress}
      activeOpacity={theme.opacity.pressed}
      {...focusProps}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? theme.labels.clearSearch}
    >
      <SystemIcon
        name="close"
        size={tokens.clearIconSize}
        color={theme.colors.textTertiary}
        testID={testID ? `${testID}-icon` : undefined}
      />
    </TouchableOpacity>
  );
}
