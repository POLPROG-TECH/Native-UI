import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { responsiveSpacingOf, type ResponsiveSpacing } from '../tokens/responsive';

/** Spacing of the current window. It follows a rotation and a resized window. */
export function useResponsiveSpacing(): ResponsiveSpacing {
  const { width } = useWindowDimensions();

  return useMemo(() => responsiveSpacingOf(width), [width]);
}
