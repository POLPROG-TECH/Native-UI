import { useState } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { DragArea } from '../gestures/DragArea';
import { useTheme } from '../theme';
import type { HapticsInterface } from '../utils/haptics';
import { descriptionProps, type DescribedControlProps } from './field/fieldAccessibility';
import { Segment } from './segmentedControl/Segment';
import { buildThumbStyle, buildTrackStyle } from './segmentedControl/segmentedControlStyles';
import { useSegmentScrub } from './segmentedControl/useSegmentScrub';
import { useSegmentSelection } from './segmentedControl/useSegmentSelection';
import type { SegmentedControlOption } from './segmentedControl/types';
import { SlidingMark } from './selection/SlidingMark';
import { useSlidingSpan } from './selection/useSlidingSpan';

export type { SegmentedControlOption } from './segmentedControl/types';

export interface SegmentedControlProps<T extends string> extends DescribedControlProps {
  options: ReadonlyArray<SegmentedControlOption<T>>;
  /** Currently selected value. */
  value: T;
  onChange: (value: T) => void;
  /** Disables every segment. @default false */
  disabled?: boolean;
  /** Haptic played on change, or `false`. @default 'light' */
  haptic?: keyof HapticsInterface | false;
  /** Accessible name of the whole group (e.g. "Theme"). */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  segmentStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  testID?: string;
}

/**
 * Single-choice segmented control (iOS `UISegmentedControl` style): a track
 * with equally sized segments and a thumb that slides to the selected one. Exposed to
 * screen readers as a radio group. Dimensions and colors come from
 * `theme.components.segmentedControl`.
 *
 * @example
 * ```tsx
 * <SegmentedControl
 *   accessibilityLabel="Theme"
 *   options={[
 *     { value: 'light', label: 'Light' },
 *     { value: 'dark', label: 'Dark' },
 *     { value: 'system', label: 'System' },
 *   ]}
 *   value={mode}
 *   onChange={setMode}
 * />
 * ```
 */
export function SegmentedControl<T extends string>(props: SegmentedControlProps<T>) {
  const { disabled = false } = props;
  const theme = useTheme();
  const { plan, thumb, segment } = useSegments(props);

  return (
    <DragArea
      plan={plan}
      testID={props.testID}
      accessibilityRole="radiogroup"
      accessibilityLabel={props.accessibilityLabel}
      {...descriptionProps(props)}
      needsOffscreenAlphaCompositing={disabled}
      style={buildTrackStyle(theme, disabled, props.style)}
    >
      <SlidingMark {...thumb} style={buildThumbStyle(theme)} fillsItem />
      {props.options.map((option) => (
        <Segment
          {...segment}
          key={option.value}
          option={option}
          selected={option.value === props.value}
          controlDisabled={disabled}
          segmentStyle={props.segmentStyle}
          labelStyle={props.labelStyle}
        />
      ))}
    </DragArea>
  );
}

function useSegments<T extends string>(props: SegmentedControlProps<T>) {
  const { options, value, disabled = false, haptic = 'light' } = props;
  const tokens = useTheme().components.segmentedControl;
  const [isHeld, setHeld] = useState(false);
  const { press, reach, letGo } = useSegmentSelection(value, haptic, props.onChange);
  const values = options.map((option) => option.value);
  const span = useSlidingSpan({ selected: value, values }, tokens);
  const plan = useSegmentScrub({
    values,
    boxes: span.boxes,
    isEnabled: !disabled,
    onReach: (name) => {
      const option = options.find((candidate) => candidate.value === name);

      if (option && !option.disabled) {
        reach(option.value);
      }
    },
    onHold: setHeld,
    onLetGo: letGo,
  });

  return {
    plan,
    thumb: { span, scale: isHeld ? tokens.heldThumbScale : 1 },
    segment: { span, onSelect: press, onHold: setHeld },
  };
}
