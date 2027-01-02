export interface Focusable {
  focus: (options?: { preventScroll: boolean }) => void;
}

/** Moves the focus of a browser between the rows. Phones have a focus of their own. */
export class MenuFocus {
  private readonly rows = new Map<number, Focusable>();

  private menu: Focusable | null = null;

  private focused: number | null = null;

  readonly setMenu = (menu: Focusable | null): void => {
    this.menu = menu;
  };

  setRow(index: number, row: Focusable | null): void {
    if (row) {
      this.rows.set(index, row);
    } else {
      this.rows.delete(index);
    }
  }

  get focusedRow(): number | null {
    return this.focused;
  }

  noteFocus(index: number): void {
    this.focused = index;
  }

  noteBlur(): void {
    this.focused = null;
  }

  focusRow(index: number): void {
    this.rows.get(index)?.focus();
  }

  /** Takes the focus ring off the rows. Without `preventScroll` a long menu would jump. */
  focusMenu(): void {
    this.menu?.focus({ preventScroll: true });
  }
}
