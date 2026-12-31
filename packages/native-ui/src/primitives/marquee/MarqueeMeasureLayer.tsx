import { Text, View, type LayoutChangeEvent, type StyleProp, type TextStyle } from 'react-native';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';

const UNCONSTRAINED_MEASURE_WIDTH = 99999;

export interface MarqueeMeasureLayerProps {
  text: string;
  style?: StyleProp<TextStyle>;
  onLayout: (event: LayoutChangeEvent) => void;
}

export function MarqueeMeasureLayer({ text, style, onLayout }: MarqueeMeasureLayerProps) {
  return (
    <View
      style={{
        position: 'absolute',
        opacity: 0,
        width: UNCONSTRAINED_MEASURE_WIDTH,
        alignItems: 'flex-start',
      }}
      pointerEvents="none"
      {...hiddenFromAccessibility}
    >
      <Text key={text} style={style} onLayout={onLayout}>
        {text}
      </Text>
    </View>
  );
}
