import { useCallback, useEffect, useState, type RefObject } from 'react';
import {
  SHOWCASE_COMPONENTS,
  type InspectableComponent,
  type ShowcaseSlot,
} from './showcaseConfig';

export const INSPECT_ATTRIBUTE = 'data-showcase-slot';

export interface InspectedBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface InspectedComponent extends InspectableComponent {
  elements: ReadonlyArray<Element>;
  boxes: ReadonlyArray<InspectedBox>;
}

export interface ComponentInspector {
  target: InspectedComponent | null;
  inspectElements: (elements: ReadonlyArray<Element>) => void;
}

export function isSlot(value: string | null | undefined): value is ShowcaseSlot {
  return typeof value === 'string' && value in SHOWCASE_COMPONENTS;
}

export function slotOf(element: Element): ShowcaseSlot | null {
  const slot = element.getAttribute(INSPECT_ATTRIBUTE);

  return isSlot(slot) ? slot : null;
}

function boxOf(element: Element, container: HTMLElement): InspectedBox {
  const box = element.getBoundingClientRect();
  const origin = container.getBoundingClientRect();

  return {
    top: box.top - origin.top,
    left: box.left - origin.left,
    width: box.width,
    height: box.height,
  };
}

function describe(
  elements: ReadonlyArray<Element>,
  container: HTMLElement,
): InspectedComponent | null {
  const slot = elements[0] ? slotOf(elements[0]) : null;

  if (!slot) {
    return null;
  }

  const boxes = elements.map((element) => boxOf(element, container));

  return { ...SHOWCASE_COMPONENTS[slot], elements, boxes };
}

function closestSlot(target: EventTarget | null): Element | null {
  return target instanceof Element ? target.closest(`[${INSPECT_ATTRIBUTE}]`) : null;
}

export function useComponentInspector(ref: RefObject<HTMLElement | null>): ComponentInspector {
  const [target, setTarget] = useState<InspectedComponent | null>(null);

  const inspectElements = useCallback(
    (elements: ReadonlyArray<Element>) => {
      const container = ref.current;

      setTarget(container ? describe(elements, container) : null);
    },
    [ref],
  );

  useEffect(() => {
    const container = ref.current;

    if (!container) {
      return undefined;
    }

    const onEnter = (event: Event) => {
      const element = closestSlot(event.target);

      setTarget(element ? describe([element], container) : null);
    };

    const clear = () => setTarget(null);

    container.addEventListener('pointerover', onEnter);
    container.addEventListener('focusin', onEnter);
    container.addEventListener('pointerleave', clear);
    container.addEventListener('focusout', clear);

    return () => {
      container.removeEventListener('pointerover', onEnter);
      container.removeEventListener('focusin', onEnter);
      container.removeEventListener('pointerleave', clear);
      container.removeEventListener('focusout', clear);
    };
  }, [ref]);

  return { target, inspectElements };
}
