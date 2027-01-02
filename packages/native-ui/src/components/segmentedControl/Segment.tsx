import {
  Pressable,
  type LayoutChangeEvent,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useFocusRing } from '../../hooks/useFocusRing';
import { useTheme } from '../../theme';
import { ChoiceLabel } from '../selection/ChoiceLabel';
import { buildSegmentStyle } from './segmentedControlStyles';
import type { SlidingSpan } from '../selection/useSlidingSpan';
import type { SegmentedControlOption } from './types';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';

export interface SegmentProps<T extends string> {
  option: SegmentedControlOption<T>;
  selected: boolean;
  controlDisabled: boolean;
  /** Until the shared thumb knows its place, the segment draws one itself. */
  span: Pick<SlidingSpan, 'box' | 'onItemLayout'>;
  onSelect: (value: T) => void;
  /** A finger holds the selected segment, and with it the thumb. */
  onHold: (isHeld: boolean) => void;
  segmentStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

function segmentHandlers<T extends string>({ option, selected, span, ...props }: SegmentProps<T>) {
  return {
    onPress: () => props.onSelect(option.value),
    onPressIn: () => props.onHold(selected),
    onPressOut: () => props.onHold(false),
    onLayout: (event: LayoutChangeEvent) => span.onItemLayout(option.value, event),
  };
}

export function Segment<T extends string>(props: SegmentProps<T>) {
  const { option, selected, controlDisabled, span } = props;
  const disabled = controlDisabled || option.disabled === true;
  const dimmed = disabled && !controlDisabled;
  const theme = useTheme();
  const { labelVariant } = theme.components.segmentedControl;
  const { focusProps, focusRingStyle } = useFocusRing();
  const look = { raised: selected && !span.box, dimmed };

  return (
    <Pressable
      testID={option.testID}
      {...segmentHandlers(props)}
      {...focusProps}
      disabled={disabled}
      accessibilityLabel={option.accessibilityLabel ?? option.label}
      {...accessibilityStateProps('radio', { checked: selected, selected, disabled })}
      needsOffscreenAlphaCompositing={dimmed}
      style={[buildSegmentStyle(theme, look, props.segmentStyle), focusRingStyle]}
    >
      {option.leading}
      <ChoiceLabel
        isChosen={selected}
        chosenColor={theme.colors.textPrimary}
        style={[theme.typography[labelVariant], props.labelStyle]}
      >
        {option.label}
      </ChoiceLabel>
    </Pressable>
  );
}
