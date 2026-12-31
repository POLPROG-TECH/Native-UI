import type { ComponentProps } from 'react';

/** A wide table scrolls on its own, so the page fits the width of a phone. */
export function ScrollableTable(props: ComponentProps<'table'>) {
  return (
    <div className="nui-table-scroll">
      <table {...props} />
    </div>
  );
}
