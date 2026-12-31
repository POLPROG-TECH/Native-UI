import type React from 'react';
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { SystemIcon } from '../../primitives/SystemIcon';
import { useTheme } from '../../theme';
import { HEADER_TITLE_ALIGN, type HeaderTitleAlign } from '../../tokens/components/actions';
import { IconButton } from '../IconButton';
import { HEADING_LEVEL, headingProps } from '../../utils/headingProps';
import { HEADER_BAR_VARIANT, type HeaderBarVariant } from './types';

export function HeaderSlotPlaceholder() {
  const { backButtonSize } = useTheme().components.headerBar;

  return <View style={{ width: backButtonSize, height: backButtonSize }} />;
}

export interface HeaderBackSlotProps {
  onBack?: () => void;
  accessibilityLabel?: string;
  testID?: string;
  renderIcon?: (props: { size: number; color: string }) => React.ReactNode;
  style?: StyleProp<ViewStyle>;
  reserveSpace: boolean;
}

export function HeaderBackSlot(props: HeaderBackSlotProps) {
  const { onBack, renderIcon, testID } = props;
  const theme = useTheme();
  const { backIconSize } = theme.components.headerBar;
  const color = theme.colors.textPrimary;

  if (!onBack) {
    return props.reserveSpace ? <HeaderSlotPlaceholder /> : null;
  }

  return (
    <IconButton
      icon={
        renderIcon ? (
          renderIcon({ size: backIconSize, color })
        ) : (
          <SystemIcon name="chevronLeft" size={backIconSize} color={color} />
        )
      }
      onPress={onBack}
      accessibilityLabel={props.accessibilityLabel ?? theme.labels.goBack}
      size="md"
      style={props.style}
      testID={testID}
    />
  );
}

export interface HeaderTitleProps {
  title?: string;
  renderTitle?: () => React.ReactNode;
  variant: HeaderBarVariant;
  align: HeaderTitleAlign;
  titleStyle?: StyleProp<TextStyle>;
}

interface CustomHeaderTitleProps {
  render: () => React.ReactNode;
  accessibilityLabel?: string;
  layout: TextStyle;
  align: HeaderTitleAlign;
}

function CustomHeaderTitle({ render, accessibilityLabel, layout, align }: CustomHeaderTitleProps) {
  return (
    <View
      style={[styles.title, layout, align === HEADER_TITLE_ALIGN.left && styles.leftAligned]}
      {...headingProps(HEADING_LEVEL.screen)}
      accessibilityLabel={accessibilityLabel}
    >
      {render()}
    </View>
  );
}

interface TextHeaderTitleProps {
  title: string;
  variant: HeaderBarVariant;
  layout: TextStyle;
  titleStyle?: StyleProp<TextStyle>;
}

function TextHeaderTitle({ title, variant, layout, titleStyle }: TextHeaderTitleProps) {
  const theme = useTheme();
  const tokens = theme.components.headerBar;
  const typographyVariant =
    variant === HEADER_BAR_VARIANT.large ? tokens.largeTitleVariant : tokens.regularTitleVariant;

  return (
    <Text
      numberOfLines={1}
      style={[
        theme.typography[typographyVariant],
        styles.title,
        layout,
        { color: theme.colors.textPrimary },
        titleStyle,
      ]}
      {...headingProps(HEADING_LEVEL.screen)}
    >
      {title}
    </Text>
  );
}

/**
 * The frame of a custom title is not one accessible element: that would hide a
 * button inside it from VoiceOver.
 */
export function HeaderTitle({ title, renderTitle, variant, align, titleStyle }: HeaderTitleProps) {
  const { titleGap } = useTheme().components.headerBar;
  const layout: TextStyle = { textAlign: align, marginHorizontal: titleGap };

  if (renderTitle) {
    return (
      <CustomHeaderTitle
        render={renderTitle}
        accessibilityLabel={title}
        layout={layout}
        align={align}
      />
    );
  }

  if (!title) {
    return <View style={styles.title} />;
  }

  return (
    <TextHeaderTitle title={title} variant={variant} layout={layout} titleStyle={titleStyle} />
  );
}

const styles = StyleSheet.create({
  title: {
    flex: 1,
  },
  leftAligned: {
    alignItems: 'flex-start',
  },
});
