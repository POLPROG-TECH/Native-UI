import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { findBrokenReferences } from '../shared/docsLinks.mjs';

const KNOWN = {
  ids: new Set(['components-button--docs']),
  titles: new Set(['Theming', 'Components/Button']),
};

describe('findBrokenReferences', () => {
  describe('GIVEN a guide with links into Storybook', () => {
    describe('WHEN one id is not in the index', () => {
      it('THEN only that link is reported', () => {
        const text =
          'href="./?path=/docs/components-button--docs" href="./?path=/story/gone--docs"';

        assert.deepEqual(findBrokenReferences(text, KNOWN), ['/story/gone--docs does not exist']);
      });
    });
  });

  describe('GIVEN a page named by its sidebar path', () => {
    describe('WHEN the page exists', () => {
      it('THEN spaces around the slash do not matter', () => {
        assert.deepEqual(
          findBrokenReferences('**Components / Button** and `Components/Button`', KNOWN),
          [],
        );
      });
    });

    describe('WHEN the page was renamed', () => {
      it('THEN the name is reported', () => {
        assert.deepEqual(findBrokenReferences('See **Components / Knob**.', KNOWN), [
          'there is no page "Components/Knob"',
        ]);
      });
    });
  });

  describe('GIVEN the closing list of a guide', () => {
    describe('WHEN it names a page that does not exist', () => {
      it('THEN the name is reported in both languages', () => {
        const english =
          '## What to read next\n\n- **Theming** - presets.\n- **Colors** - palette.\n';
        const polish = '## Co czytać dalej\n\n- **Kolory** - paleta.\n\n</Translated>';

        assert.deepEqual(findBrokenReferences(english, KNOWN), ['there is no page "Colors"']);
        assert.deepEqual(findBrokenReferences(polish, KNOWN), ['there is no page "Kolory"']);
      });
    });
  });
});
