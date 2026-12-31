import { Text as RNText, View } from 'react-native';
import { getContrastText, useTheme } from '@polprog/native-ui';

export function ColorsContrastTextDemo() {
  const theme = useTheme();
  const testColors = [
    '#3B82F6',
    '#EF4444',
    '#10B981',
    '#F59E0B',
    '#8B5CF6',
    '#EC4899',
    '#000000',
    '#FFFFFF',
    '#6B7280',
    '#1F2937',
  ];

  return (
    <View>
      <RNText style={{ fontSize: 14, color: theme.colors.textSecondary, marginBottom: 16 }}>
        The <RNText style={{ fontFamily: 'monospace' }}>getContrastText()</RNText> utility returns a
        light or a dark text color, whichever is easier to read on the background. On a middle tone
        such as #6B7280 even the better one stays just below WCAG AA (4.5:1).
      </RNText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {testColors.map((bg) => (
          <View
            key={bg}
            style={{
              backgroundColor: bg,
              borderRadius: 10,
              padding: 16,
              width: 120,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: 'rgba(0,0,0,0.1)',
            }}
          >
            <RNText style={{ color: getContrastText(bg), fontWeight: '600', fontSize: 13 }}>
              Text
            </RNText>
            <RNText
              style={{
                color: getContrastText(bg),
                fontSize: 10,
                fontFamily: 'monospace',
                marginTop: 4,
              }}
            >
              {bg}
            </RNText>
          </View>
        ))}
      </View>
    </View>
  );
}
