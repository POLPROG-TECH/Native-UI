import { useLayoutEffect, useState } from 'react';
import { SliderDrag, type SliderDragOptions } from './SliderDrag';

export function useSliderDrag(options: SliderDragOptions): SliderDrag {
  const [drag] = useState(() => new SliderDrag(options));

  useLayoutEffect(() => drag.configure(options));

  return drag;
}
