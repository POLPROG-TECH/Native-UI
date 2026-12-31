import type React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import { useTheme } from '../../theme';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';

export interface ButtonContentSource {
  title: string;
  icon?: React.ReactNode;
  renderLeft?: () => React.ReactNode;
  renderRight?: () => React.ReactNode;
  renderBackground?: () => React.ReactNode;
  numberOfLines?: number;
}

export interface ButtonContentProps {
  content: ButtonContentSource;
  loading: boolean;
  labelStyle: StyleProp<TextStyle>;
  spinnerColor: string;
}

function ButtonBackground({ render }: { render: () => React.ReactNode }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {render()}
    </View>
  );
}

function ButtonSpinner({ color }: { color: string }) {
  return (
    <View {...hiddenFromAccessibility} style={styles.spinner} pointerEvents="none">
      <ActivityIndicator color={color} size="small" />
    </View>
  );
}

export function ButtonContent({ content, loading, labelStyle, spinnerColor }: ButtonContentProps) {
  const tokens = useTheme().components.button;
  const { renderLeft, renderBackground } = content;

  return (
    <>
      {renderBackground ? <ButtonBackground render={renderBackground} /> : null}
      {/* Hidden instead of unmounted, so the button keeps its width while loading. */}
      <View style={[styles.content, { gap: tokens.gap }, loading && styles.hidden]}>
        {renderLeft ? renderLeft() : content.icon}
        <Text
          style={[styles.label, labelStyle]}
          numberOfLines={content.numberOfLines ?? tokens.maxLabelLines}
        >
          {content.title}
        </Text>
        {content.renderRight?.()}
      </View>
      {loading ? <ButtonSpinner color={spinnerColor} /> : null}
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '100%',
  },
  label: {
    flexShrink: 1,
  },
  hidden: {
    opacity: 0,
  },
  spinner: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
