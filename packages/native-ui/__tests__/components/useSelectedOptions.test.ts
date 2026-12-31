import { renderHook } from '@testing-library/react';
import { useSelectedOptions } from '../../src/components/select/useSelectedOptions';

type Input = Parameters<typeof useSelectedOptions<string>>[0];

const ADA = { value: 'ada', label: 'Ada' };
const ZOE = { value: 'zoe', label: 'Zoe' };

const LOCAL_LIST = {};
const SEARCHED_ON_A_SERVER = { onSearch: () => {} };
const MORE_PAGES = { onEndReached: () => {} };

function setup(input: Partial<Input>) {
  const initial: Input = {
    values: [],
    options: [],
    described: undefined,
    source: LOCAL_LIST,
    ...input,
  };
  const { result, rerender } = renderHook(useSelectedOptions<string>, { initialProps: initial });

  return {
    selected: () => result.current,
    change: (changes: Partial<Input>) => rerender({ ...initial, ...changes }),
  };
}

describe('useSelectedOptions', () => {
  describe('GIVEN values chosen in another order than the options, one of them twice', () => {
    describe('WHEN they are looked up', () => {
      it('THEN each option comes once, in the order of the values', () => {
        const { selected } = setup({ values: ['zoe', 'ada', 'zoe'], options: [ADA, ZOE] });

        expect(selected()).toEqual([ZOE, ADA]);
      });
    });
  });

  describe('GIVEN options that a server searches', () => {
    const values = ['ada'];
    const source = SEARCHED_ON_A_SERVER;

    describe('WHEN a search takes the selected option out of the list', () => {
      it('THEN it is still known', () => {
        const { selected, change } = setup({ values, source, options: [ADA] });

        change({ options: [ZOE] });

        expect(selected()).toEqual([ADA]);
      });
    });

    describe('WHEN the server sends the selected option with a new label', () => {
      it('THEN the new label replaces the remembered one', () => {
        const renamed = { value: 'ada', label: 'Ada L.' };
        const { selected, change } = setup({ values, source, options: [ADA] });

        change({ options: [ZOE] });
        change({ options: [renamed] });

        expect(selected()).toEqual([renamed]);
      });
    });

    describe('WHEN the option is deselected while it is out of the list', () => {
      it('THEN it is forgotten', () => {
        const { selected, change } = setup({ values, source, options: [ADA] });

        change({ options: [ZOE], values: [] });
        change({ options: [ZOE] });

        expect(selected()).toEqual([]);
      });
    });
  });

  describe('GIVEN options that arrive page by page', () => {
    const values = ['zoe'];

    describe('WHEN the app starts over after the last page', () => {
      it('THEN an option chosen on that page is still known', () => {
        const { selected, change } = setup({ source: MORE_PAGES, options: [ADA] });
        change({ source: LOCAL_LIST, options: [ADA, ZOE], values });

        change({ options: [ADA], values });

        expect(selected()).toEqual([ZOE]);
      });
    });

    describe('WHEN a label changed while every page was there', () => {
      it('THEN the newest label is remembered', () => {
        const renamed = { value: 'zoe', label: 'Zoe K.' };
        const { selected, change } = setup({ source: MORE_PAGES, options: [ZOE], values });
        change({ source: LOCAL_LIST, options: [ADA, renamed] });

        change({ options: [ADA] });

        expect(selected()).toEqual([renamed]);
      });
    });

    describe('WHEN the last page came and the selected option is on none of them', () => {
      it('THEN the value has no option anymore, also when the app starts over', () => {
        const { selected, change } = setup({ source: MORE_PAGES, options: [ZOE], values });

        change({ source: LOCAL_LIST, options: [ADA] });
        const afterLastPage = selected();
        change({ options: [ADA] });

        expect(afterLastPage).toEqual([]);
        expect(selected()).toEqual([]);
      });
    });
  });

  describe('GIVEN the whole list of options', () => {
    describe('WHEN the app removes the selected one', () => {
      it('THEN the value has no option anymore', () => {
        const { selected, change } = setup({ values: ['ada'], options: [ADA, ZOE] });

        change({ options: [ZOE] });

        expect(selected()).toEqual([]);
      });
    });

    describe('WHEN the app begins to load it in parts', () => {
      it('THEN the selected option is still known', () => {
        const { selected, change } = setup({ values: ['ada'], options: [ADA, ZOE] });

        change({ source: MORE_PAGES, options: [ZOE] });

        expect(selected()).toEqual([ADA]);
      });
    });
  });

  describe('GIVEN a value that is not loaded yet', () => {
    describe('WHEN the app describes it', () => {
      it('THEN that description is used until the option arrives', () => {
        const loaded = { value: 'ada', label: 'Ada Lovelace' };
        const { selected, change } = setup({ values: ['ada'], described: [ADA] });
        const before = selected();

        change({ options: [loaded] });

        expect(before).toEqual([ADA]);
        expect(selected()).toEqual([loaded]);
      });
    });
  });
});
