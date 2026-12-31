import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme';
import { BottomSheet } from '../BottomSheet';
import { selectStyles } from './selectStyles';
import { HEADING_LEVEL, headingProps } from '../../utils/headingProps';

interface OptionSheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  headerAction?: ReactNode;
  closeAccessibilityLabel?: string;
  testID?: string;
  children: ReactNode;
  footer: ReactNode;
}

function SheetHeader({ title, headerAction }: Pick<OptionSheetProps, 'title' | 'headerAction'>) {
  const theme = useTheme();

  return (
    <BottomSheet.Header style={[styles.header, { gap: theme.spacing.smPlus }]}>
      {title ? (
        <Text
          style={[theme.typography.h3, styles.title, { color: theme.colors.textPrimary }]}
          {...headingProps(HEADING_LEVEL.section)}
        >
          {title}
        </Text>
      ) : (
        <View style={styles.title} />
      )}
      {headerAction}
    </BottomSheet.Header>
  );
}

export function OptionSheet(props: OptionSheetProps) {
  const { title, headerAction } = props;
  const { components, labels } = useTheme();
  const hasTitle = Boolean(title);
  const hasHeader = hasTitle || headerAction !== undefined;
  const radius = components.select.sheetRadius;

  return (
    <BottomSheet
      visible={props.visible}
      onClose={props.onClose}
      accessibilityLabel={hasTitle ? title : labels.selectPlaceholder}
      closeAccessibilityLabel={props.closeAccessibilityLabel}
      style={{ borderTopLeftRadius: radius, borderTopRightRadius: radius }}
      testID={props.testID}
    >
      {hasHeader && <SheetHeader title={title} headerAction={headerAction} />}
      <BottomSheet.Body style={selectStyles.flushBody}>{props.children}</BottomSheet.Body>
      {props.footer}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
  },
});
