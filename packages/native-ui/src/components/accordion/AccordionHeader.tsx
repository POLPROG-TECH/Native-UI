import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useFocusRing } from '../../hooks/useFocusRing';
import { useTransition } from '../../hooks/useTransition';
import { renderIconSlot, type IconSlot } from '../../primitives/iconSlot';
import { SystemIcon } from '../../primitives/SystemIcon';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { MOTION_KIND } from '../../tokens/motion';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';
import { FadePressable } from '../press/FadePressable';

const HALF_TURN = 180;

export interface AccordionHeaderProps {
  title: string;
  subtitle: string | undefined;
  icon: IconSlot | undefined;
  expanded: boolean;
  disabled: boolean;
  onToggle: () => void;
  testID: string | undefined;
}

function AccordionTitles({ title, subtitle }: Pick<AccordionHeaderProps, 'title' | 'subtitle'>) {
  const theme = useTheme();
  const tokens = theme.components.accordion;

  return (
    <View style={styles.titles}>
      <Text style={[theme.typography[tokens.titleVariant], { color: theme.colors.textPrimary }]}>
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={[theme.typography[tokens.subtitleVariant], { color: theme.colors.textSecondary }]}
        >
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

function headerStyle(theme: Theme, disabled: boolean) {
  const tokens = theme.components.accordion;

  return [
    styles.header,
    {
      gap: tokens.gap,
      minHeight: tokens.headerMinHeight,
      paddingVertical: tokens.headerPaddingVertical,
      paddingHorizontal: tokens.paddingHorizontal,
    },
    disabled && { opacity: theme.opacity.disabled },
  ];
}

function TurningChevron({ expanded }: Pick<AccordionHeaderProps, 'expanded'>) {
  const { colors, components } = useTheme();
  const turn = useTransition(expanded ? 1 : 0, {
    durationMs: components.accordion.expandDurationMs,
    spring: MOTION_KIND.touch,
  });
  const turnStyle = useAnimatedStyle(
    () => ({ transform: [{ rotate: `${turn.get() * HALF_TURN}deg` }] }),
    [turn],
  );

  return (
    <Animated.View style={turnStyle}>
      <SystemIcon
        name="chevronDown"
        color={colors.textSecondary}
        size={components.accordion.chevronSize}
      />
    </Animated.View>
  );
}

export function AccordionHeader(props: AccordionHeaderProps) {
  const { expanded, disabled } = props;
  const theme = useTheme();
  const { focusProps, focusRingStyle } = useFocusRing();

  return (
    <FadePressable
      testID={props.testID}
      onPress={props.onToggle}
      {...focusProps}
      disabled={disabled}
      accessibilityLabel={props.title}
      accessibilityHint={props.subtitle}
      {...accessibilityStateProps('button', { expanded, disabled })}
      style={[headerStyle(theme, disabled), focusRingStyle]}
    >
      {renderIconSlot(props.icon, { color: theme.colors.textSecondary, size: theme.iconSize.md })}
      <AccordionTitles title={props.title} subtitle={props.subtitle} />
      <TurningChevron expanded={expanded} />
    </FadePressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titles: {
    flex: 1,
  },
});
