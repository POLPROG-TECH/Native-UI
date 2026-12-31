import React from 'react';

export function hasDividerBefore(rows: ReadonlyArray<React.ReactNode>, index: number): boolean {
  if (index === 0) {
    return false;
  }

  const previous = rows[index - 1];

  return !(React.isValidElement<{ hideDivider?: boolean }>(previous) && previous.props.hideDivider);
}
