import type { ReactNode } from 'react';
import type { ShowcaseSlot } from './showcaseConfig';
import { INSPECT_ATTRIBUTE, type InspectedComponent } from './useComponentInspector';

const LABEL_CLEARANCE = 30;

export function Inspectable({
  slot,
  flex,
  children,
}: {
  slot: ShowcaseSlot;
  flex?: number;
  children: ReactNode;
}) {
  return (
    <div
      className="nui-showcase-inspectable"
      style={flex === undefined ? undefined : { flex }}
      {...{ [INSPECT_ATTRIBUTE]: slot }}
    >
      {children}
    </div>
  );
}

interface InspectorTagProps {
  target: InspectedComponent;
  isBelow: boolean;
}

function InspectorTag({ target: { name, props, boxes }, isBelow }: InspectorTagProps) {
  const end = boxes.length > 1 ? ` /> ×${boxes.length}` : ' />';

  return (
    <span className={`nui-showcase-inspector-tag${isBelow ? ' is-below' : ''}`}>
      <span className="nui-showcase-inspector-name">{`<${name}`}</span>
      {props ? <span className="nui-showcase-inspector-props">{` ${props}`}</span> : null}
      <span className="nui-showcase-inspector-name">{end}</span>
    </span>
  );
}

export function ComponentInspector({ target }: { target: InspectedComponent | null }) {
  if (!target) {
    return null;
  }

  return (
    <>
      {target.boxes.map((box, index) => (
        <div
          key={`${box.top}-${box.left}`}
          className="nui-showcase-inspector"
          aria-hidden="true"
          style={{ top: box.top, left: box.left, width: box.width, height: box.height }}
        >
          {index === 0 ? (
            <InspectorTag target={target} isBelow={box.top < LABEL_CLEARANCE} />
          ) : null}
        </div>
      ))}
    </>
  );
}
