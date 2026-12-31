import { StatTile, type StatTileProps } from '@polprog/native-ui';

export function StatTilePlayground(props: Partial<StatTileProps>) {
  return (
    <StatTile
      label="TIME"
      value="01:24"
      caption="best: 02:13"
      tone="neutral"
      size="md"
      align="center"
      mono
      {...props}
    />
  );
}
