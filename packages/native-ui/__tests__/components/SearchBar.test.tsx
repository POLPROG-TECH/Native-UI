import { screen, fireEvent, act } from '@testing-library/react';
import { Text } from 'react-native';
import { SearchBar, type SearchBarProps } from '../../src/components/SearchBar';
import { NativeUIProvider } from '../../src/theme';
import { captureTheme, px, renderWithTheme } from '../test-utils';

const DEBOUNCE_MS = 300;

function renderSearch(props: Partial<SearchBarProps> = {}) {
  const onChangeText = jest.fn();
  const bar = (next: Partial<SearchBarProps>) => (
    <SearchBar
      value=""
      onChangeText={onChangeText}
      placeholder="Search"
      debounceMs={DEBOUNCE_MS}
      {...props}
      {...next}
    />
  );
  const { rerender, unmount } = renderWithTheme(bar({}));
  const update = (next: Partial<SearchBarProps>) => {
    rerender(<NativeUIProvider config={{ colorMode: 'light' }}>{bar(next)}</NativeUIProvider>);
  };

  return { onChangeText, update, unmount };
}

function field() {
  return screen.getByLabelText('Search');
}

function type(value: string) {
  fireEvent.change(field(), { target: { value } });
}

function passDebounce() {
  wait(DEBOUNCE_MS);
}

function wait(ms: number) {
  act(() => {
    jest.advanceTimersByTime(ms);
  });
}

describe('SearchBar', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN a SearchBar with an initial value of "hello"', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the text input reflects the initial value', () => {
        renderSearch({ value: 'hello' });

        expect(field()).toHaveValue('hello');
      });
    });
  });

  describe('GIVEN an empty SearchBar', () => {
    describe('WHEN the user types the first character', () => {
      it('THEN the clear button appears, which was not there before', () => {
        renderSearch();
        expect(screen.queryByLabelText('Clear search')).not.toBeInTheDocument();

        type('a');

        expect(screen.getByLabelText('Clear search')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a SearchBar with a mocked onChangeText and a debounce', () => {
    describe('WHEN the user never pauses for as long as the debounce', () => {
      it('THEN nothing is emitted until they stop, and then only the final value', () => {
        const { onChangeText } = renderSearch();

        type('a');
        wait(DEBOUNCE_MS - 1);
        type('ab');
        wait(DEBOUNCE_MS - 1);
        expect(onChangeText).not.toHaveBeenCalled();

        wait(1);
        expect(onChangeText.mock.calls).toEqual([['ab']]);
      });
    });
  });

  describe('GIVEN a SearchBar pre-populated with "abc"', () => {
    describe('WHEN the clear button is clicked', () => {
      it('THEN onChangeText is invoked with an empty string without a delay', () => {
        const { onChangeText } = renderSearch({ value: 'abc' });

        fireEvent.click(screen.getByLabelText('Clear search'));

        expect(onChangeText).toHaveBeenCalledWith('');
      });
    });

    describe('WHEN the clear button is measured', () => {
      it('THEN its frame is the whole touch area, because browsers and TalkBack ignore hitSlop', () => {
        const { clearButtonSize, clearHitSlop } = captureTheme().components.searchBar;
        const touchArea = px(clearButtonSize + 2 * clearHitSlop);

        renderSearch({ value: 'abc' });

        expect(screen.getByLabelText('Clear search')).toHaveStyle({
          width: touchArea,
          height: touchArea,
        });
      });
    });
  });

  describe('GIVEN a SearchBar with a leading and a trailing element', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN one stands before the field and the other one after it', () => {
        renderSearch({
          renderLeft: () => <Text>LEFT</Text>,
          renderRight: () => <Text>RIGHT</Text>,
        });

        expect(field().previousElementSibling).toHaveTextContent('LEFT');
        expect(field().nextElementSibling).toHaveTextContent('RIGHT');
      });
    });
  });

  describe('GIVEN a SearchBar where the user typed "abc" and the parent took it over', () => {
    describe('WHEN the parent resets the value', () => {
      it('THEN the input is empty again (prop-sync is not blocked)', () => {
        const { onChangeText, update } = renderSearch();
        type('abc');
        update({ value: 'abc' });
        passDebounce();
        expect(onChangeText).toHaveBeenCalledWith('abc');

        update({ value: '' });

        expect(field()).toHaveValue('');
      });
    });
  });

  describe('GIVEN a SearchBar with a typed query that has not been emitted yet', () => {
    describe('WHEN the parent passes a new handler before the debounce ends', () => {
      it('THEN the new handler receives the query, not the old one', () => {
        const searchDrafts = jest.fn();
        const { onChangeText: searchAll, update } = renderSearch();
        type('abc');

        update({ onChangeText: searchDrafts });
        passDebounce();

        expect(searchAll).not.toHaveBeenCalled();
        expect(searchDrafts).toHaveBeenCalledWith('abc');
      });
    });

    describe('WHEN the user clears the field before the debounce ends', () => {
      it('THEN only the empty query is emitted, once', () => {
        const { onChangeText } = renderSearch();
        type('abc');

        fireEvent.click(screen.getByLabelText('Clear search'));
        passDebounce();

        expect(onChangeText.mock.calls).toEqual([['']]);
      });
    });

    describe('WHEN the screen unmounts before the debounce ends', () => {
      it('THEN nothing is emitted afterwards', () => {
        const { onChangeText, unmount } = renderSearch();
        type('abc');

        unmount();
        passDebounce();

        expect(onChangeText).not.toHaveBeenCalled();
      });
    });
  });
});
