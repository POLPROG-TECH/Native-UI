import { foldText } from '../../utils/foldText';
import type { MenuItem } from './types';

function isOneLetter(word: string): boolean {
  return word === word.charAt(0).repeat(word.length);
}

/** Finds a row by the first letters of its label, as system menus do. */
export class TypedWord {
  private word = '';

  private typedAt = 0;

  /** @param resetMs How long after a letter the next one still belongs to the same word. */
  add(letter: string, resetMs: number): void {
    const now = Date.now();

    this.word = now - this.typedAt > resetMs ? letter : this.word + letter;
    this.typedAt = now;
  }

  /** The same letter again goes through all rows that start with it. */
  find(items: ReadonlyArray<MenuItem>, current: number | null): number | null {
    const isStepping = isOneLetter(this.word);
    const query = foldText(isStepping ? this.word.charAt(0) : this.word);
    const start = (current ?? -1) + (isStepping ? 1 : 0);
    const order = items.map((_, passed) => (Math.max(0, start) + passed) % items.length);

    return order.find((index) => this.isMatch(items[index], query)) ?? null;
  }

  private isMatch(item: MenuItem | undefined, query: string): boolean {
    return item !== undefined && item.disabled !== true && foldText(item.label).startsWith(query);
  }
}
