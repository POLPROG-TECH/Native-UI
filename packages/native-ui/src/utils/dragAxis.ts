export const DRAG_AXIS = { horizontal: 'horizontal', vertical: 'vertical' } as const;

export type DragAxis = (typeof DRAG_AXIS)[keyof typeof DRAG_AXIS];
