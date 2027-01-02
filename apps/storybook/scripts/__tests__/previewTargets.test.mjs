import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { previewSlug, previewTargets } from '../shared/previewTargets.mjs';

const story = (title, name) => ({
  type: 'story',
  title,
  id: `${title.toLowerCase().replace(/\/.*\/|\//, '-')}--${name}`,
});

const entries = {
  buttonPlayground: story('Components/Actions/Button', 'playground'),
  buttonSizes: story('Components/Actions/Button', 'sizes'),
  badgePlayground: story('Components/Display/Badge', 'playground'),
  badgeVariants: story('Components/Display/Badge', 'variants'),
  modalPlayground: story('Components/Overlays/BottomSheet', 'playground'),
  boxPlayground: story('Primitives/Box', 'playground'),
  iconSlot: story('Primitives/Icon slot', 'conventions'),
  pattern: story('Patterns/Settings', 'screen'),
  buttonDocs: { type: 'docs', title: 'Components/Actions/Button', id: 'components-button--docs' },
};

describe('previewSlug', () => {
  describe('GIVEN a PascalCase component name', () => {
    describe('WHEN the slug is built', () => {
      it('THEN every word is lower case and joined with a hyphen', () => {
        assert.equal(previewSlug('BottomSheet'), 'bottom-sheet');
        assert.equal(previewSlug('DateRangePickerInput'), 'date-range-picker-input');
        assert.equal(previewSlug('Box'), 'box');
      });
    });
  });
});

describe('previewTargets', () => {
  describe('GIVEN the entries of a Storybook index', () => {
    describe('WHEN the targets are picked', () => {
      const targets = previewTargets(entries);
      const byName = Object.fromEntries(targets.map((target) => [target.name, target]));

      it('THEN there is one target per component and primitive, and nothing else', () => {
        assert.deepEqual(
          targets.map((target) => target.name),
          ['Button', 'Badge', 'BottomSheet', 'Box'],
        );
      });

      it('THEN a component without a preferred story uses its first one', () => {
        assert.equal(byName.Button.storyId, 'components-button--playground');
      });

      it('THEN a component with a preferred story uses that one', () => {
        assert.equal(byName.Badge.storyId, 'components-badge--variants');
      });

      it('THEN only an overlay is opened through its trigger', () => {
        assert.equal(byName.BottomSheet.opensOnPress, true);
        assert.equal(byName.Button.opensOnPress, false);
      });

      it('THEN the file name is the slug the site uses', () => {
        assert.equal(byName.BottomSheet.slug, 'bottom-sheet');
      });
    });
  });

  describe('GIVEN a preferred story that the component no longer has', () => {
    describe('WHEN the targets are picked', () => {
      it('THEN the first story is used instead of failing', () => {
        const targets = previewTargets({ only: story('Components/Display/Badge', 'playground') });

        assert.equal(targets[0].storyId, 'components-badge--playground');
      });
    });
  });
});
