import { SystemIcon, type IconRenderProps, type SystemIconName } from '@polprog/native-ui';

export function glyph(name: SystemIconName) {
  return function Glyph({ color, size }: IconRenderProps) {
    return <SystemIcon name={name} color={color} size={size} />;
  };
}
