type Close = () => void;

/** At most one row of the app is open, as in the lists of iOS. */
class OpenRow {
  private close: Close | null = null;

  readonly take = (close: Close): void => {
    if (this.close !== close) {
      this.close?.();
    }

    this.close = close;
  };

  readonly release = (close: Close): void => {
    if (this.close === close) {
      this.close = null;
    }
  };
}

export const openRow = new OpenRow();
