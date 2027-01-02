import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { importTypeScript } from '../shared/importTypeScript.mjs';

const sourceOf = (file) => new URL(`../../.storybook/componentTokens/${file}`, import.meta.url);

const { readTokenGroups } = await importTypeScript(sourceOf('readTokenGroups.ts'));
const { readTokenNotes } = await importTypeScript(sourceOf('readTokenNotes.ts'));

const TYPES = `
  interface SizeTokens {
    /** Smallest height. */
    minHeight: number;
  }
  interface Spacing { marginBottom: number; }
  export interface CardTokens extends Spacing {
    sm: SizeTokens;
    /**
     * Light on the edge,
     * see {@link Theme}.
     */
    sheen?: number;
    /** @deprecated Use \`sheen\`. */
    shine: number;
  }
  export interface FirstTokens { card: CardTokens; }
  export interface SecondTokens { badge: Spacing; }
  export type ComponentTokens = FirstTokens & SecondTokens;
`;

describe('GIVEN the token types of the library', () => {
  describe('WHEN their notes are read', () => {
    const notes = readTokenNotes([TYPES]);

    it('THEN every group of the intersection is there', () => {
      assert.deepEqual(Object.keys(notes), ['card', 'badge']);
    });

    it('THEN inherited, nested and optional tokens are listed with their comments', () => {
      assert.deepEqual(notes.card, [
        { token: 'marginBottom', note: '' },
        { token: 'sm.minHeight', note: 'Smallest height.' },
        { token: 'sheen', note: 'Light on the edge, see {@link Theme}.' },
      ]);
    });
  });

  describe('WHEN the root type is not an intersection', () => {
    it('THEN the reader says so instead of returning an empty list', () => {
      assert.throws(
        () => readTokenNotes(['export type ComponentTokens = unknown;']),
        /intersection/,
      );
    });
  });
});

describe('GIVEN the source of a component', () => {
  const known = new Set(['menu', 'popover', 'toast']);

  describe('WHEN it reads groups one by one or takes them apart', () => {
    it('THEN each known group is found once', () => {
      const source = `
        const { toast } = theme.components;
        const { menu, popover: card } = useTheme().components;
        const gap = components.toast.gap;
      `;

      assert.deepEqual(readTokenGroups(source, known), ['toast', 'menu', 'popover']);
    });
  });

  describe('WHEN it only takes values out of a group', () => {
    it('THEN the names of the values are not groups', () => {
      assert.deepEqual(readTokenGroups('const { menu } = components.popover;', known), ['popover']);
    });
  });
});
