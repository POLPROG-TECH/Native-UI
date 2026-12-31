import { Box } from '../../primitives/Box';
import { renderIconSlot, type IconSlot } from '../../primitives/iconSlot';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { withAlpha } from '../../tokens/colorUtils';
import { readableGlyph } from '../../tokens/controlColors';

interface SettingsIconProps {
  icon: IconSlot;
  destructive?: boolean;
  iconColorMap?: Record<string, string>;
}

interface SquareColors {
  background: string;
  glyph: string;
}

function resolveSquareColors(
  theme: Theme,
  { icon, destructive, iconColorMap }: SettingsIconProps,
): SquareColors {
  const tokens = theme.components.settingsRow;

  if (destructive) {
    const { errorLight, errorText } = theme.colors;

    return { background: errorLight, glyph: readableGlyph(errorText, errorLight) };
  }

  if (typeof icon === 'string') {
    const tint = iconColorMap?.[icon] ?? tokens.iconColors[icon] ?? tokens.fallbackIconColor;

    return { background: withAlpha(tint, tokens.iconTintAlpha), glyph: tint };
  }

  return { background: theme.colors.primary, glyph: theme.colors.onPrimary };
}

export function SettingsIcon(props: SettingsIconProps) {
  const { icon } = props;
  const theme = useTheme();
  const tokens = theme.components.settingsRow;
  const colors = resolveSquareColors(theme, props);
  const size = typeof icon === 'string' ? tokens.emojiFontSize : tokens.iconSize;

  return (
    <Box
      style={{
        width: tokens.iconBoxSize,
        height: tokens.iconBoxSize,
        borderRadius: tokens.iconRadius,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background,
      }}
    >
      {renderIconSlot(icon, { color: colors.glyph, size })}
    </Box>
  );
}
