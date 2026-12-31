import { Pressable, Text, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { useFocusRing } from '../../hooks/useFocusRing';
import { useTheme } from '../../theme';
import { buildSegmentLabelStyle, buildSegmentStyle } from './segmentedControlStyles';
import type { SegmentedControlOption } from './types';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';

export interface SegmentProps<T extends string> {
  option: SegmentedControlOption<T>;
  selected: boolean;
  controlDisabled: boolean;
  onSelect: (value: T) => void;
  segmentStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

export function Segment<T extends string>(props: SegmentProps<T>) {
  const { option, selected, controlDisabled } = props;
  const disabled = controlDisabled || option.disabled === true;
  const dimmed = disabled && !controlDisabled;
  const theme = useTheme();
  const { focusProps, focusRingStyle } = useFocusRing();

  return (
    <Pressable
      testID={option.testID}
      onPress={() => props.onSelect(option.value)}
      {...focusProps}
      disabled={disabled}
      accessibilityLabel={option.accessibilityLabel ?? option.label}
      {...accessibilityStateProps('radio', { checked: selected, selected, disabled })}
      needsOffscreenAlphaCompositing={dimmed}
      style={[buildSegmentStyle(theme, { selected, dimmed }, props.segmentStyle), focusRingStyle]}
    >
      {option.leading}
      <Text numberOfLines={1} style={buildSegmentLabelStyle(theme, selected, props.labelStyle)}>
        {option.label}
      </Text>
    </Pressable>
  );
}
