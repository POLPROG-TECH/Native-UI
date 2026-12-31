import { Text } from 'react-native';
import { useTheme } from '../../theme';
import { HEADING_LEVEL, headingProps } from '../../utils/headingProps';

export function ListSectionTitle({ title }: { title: string }) {
  const theme = useTheme();
  const tokens = theme.components.listSection;

  return (
    <Text
      style={[
        theme.typography.overline,
        {
          color: theme.colors.textTertiary,
          marginTop: tokens.titleMarginTop,
          marginBottom: tokens.titleMarginBottom,
          textTransform: 'uppercase',
        },
      ]}
      {...headingProps(HEADING_LEVEL.section)}
    >
      {title}
    </Text>
  );
}

export function ListSectionFooter({ footer }: { footer: string }) {
  const theme = useTheme();

  return (
    <Text
      style={[
        theme.typography.caption,
        {
          color: theme.colors.textTertiary,
          marginTop: theme.components.listSection.footerMarginTop,
        },
      ]}
    >
      {footer}
    </Text>
  );
}
