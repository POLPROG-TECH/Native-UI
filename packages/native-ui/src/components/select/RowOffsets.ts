export interface MeasuredRow {
  value: string;
}

export interface RowLayout {
  index: number;
  offset: number;
  length: number;
}

/**
 * React Native does not measure rows itself once a list has `getItemLayout`, so
 * they report their heights here: a label may take more than one line.
 */
export class RowOffsets {
  private readonly heights = new Map<string, number>();
  private known: { rows: ArrayLike<MeasuredRow>; offsets: ReadonlyArray<number> } | null = null;

  constructor(private readonly usualHeight: number) {}

  measure(value: string, height: number): void {
    if (this.heights.get(value) === height) {
      return;
    }

    this.heights.set(value, height);
    this.known = null;
  }

  layoutOf(rows: ArrayLike<MeasuredRow>, index: number): RowLayout {
    return {
      index,
      offset: this.offsetsOf(rows)[index] ?? 0,
      length: this.heightOf(rows[index]),
    };
  }

  private heightOf(row: MeasuredRow | undefined): number {
    return (row && this.heights.get(row.value)) ?? this.usualHeight;
  }

  private offsetsOf(rows: ArrayLike<MeasuredRow>): ReadonlyArray<number> {
    if (this.known?.rows === rows) {
      return this.known.offsets;
    }

    let next = 0;

    const offsets = Array.from(rows, (row) => {
      const offset = next;

      next += this.heightOf(row);

      return offset;
    });

    this.known = { rows, offsets };

    return offsets;
  }
}
