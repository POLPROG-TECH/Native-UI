import { Switch } from 'react-native';
import { useTheme } from '../../theme';
import { switchControlSemantics } from '../switch/switchSemantics';

interface ListRowSwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  accessibilityLabel: string;
}

/** iOS paints the off state from `ios_backgroundColor`, not from `trackColor.false`. */
export function ListRowSwitch(props: ListRowSwitchProps) {
  const theme = useTheme();
  const { value, disabled = false, accessibilityLabel: name } = props;

  return (
    <Switch
      value={value}
      onValueChange={props.onValueChange}
      disabled={disabled}
      {...switchControlSemantics({ name, value, disabled })}
      trackColor={{
        false: theme.colors.controlTrack,
        true: theme.colors.primaryControl,
      }}
      thumbColor={theme.colors.controlThumb}
      ios_backgroundColor={theme.colors.controlTrack}
    />
  );
}
