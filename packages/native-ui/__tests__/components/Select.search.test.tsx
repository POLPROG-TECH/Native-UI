import { act, fireEvent, screen } from '@testing-library/react';
import { AccessibilityInfo } from 'react-native';
import { useState } from 'react';
import { Select, SELECT_STATUS, type SelectProps } from '../../src/components/Select';
import { NativeUIProvider } from '../../src/theme';
import { renderWithTheme } from '../test-utils';

const CITIES = [
  { value: 'lodz', label: 'Łódź' },
  { value: 'lublin', label: 'Lublin' },
  { value: 'krakow', label: 'Kraków', disabled: true },
];
const SEARCH_PAUSE_MS = 300;

function openSheet() {
  fireEvent.click(screen.getByRole('button', { name: /^City/ }));
}

function search(text: string) {
  fireEvent.change(screen.getByTestId('city-sheet-search-input'), { target: { value: text } });
  act(() => {
    jest.advanceTimersByTime(SEARCH_PAUSE_MS);
  });
}

function renderSelect(props: Partial<SelectProps> = {}) {
  return renderWithTheme(<Select label="City" options={CITIES} testID="city" {...props} />);
}

function RemoteSelect({ onSearch }: { onSearch: (query: string) => void }) {
  const [options, setOptions] = useState([{ value: 'a', label: 'Aachen' }]);
  const [value, setValue] = useState<string | null>('a');

  const handleSearch = (query: string) => {
    onSearch(query);
    setOptions([{ value: 'b', label: 'Bergen' }]);
  };

  return (
    <Select
      label="City"
      options={options}
      value={value}
      onChange={setValue}
      onSearch={handleSearch}
      testID="city"
    />
  );
}

describe('Select search', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN a searchable Select', () => {
    describe('WHEN a query without diacritics is typed', () => {
      it('THEN only the matching options are left', () => {
        renderSelect({ searchable: true });
        openSheet();
        search('lodz');

        expect(screen.getAllByRole('radio').map((row) => row.textContent)).toEqual(['Łódź']);
      });
    });

    describe('WHEN nothing matches', () => {
      it('THEN the sheet says so, also to VoiceOver', () => {
        const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');

        renderSelect({ searchable: true });
        openSheet();
        search('xyz');

        expect(screen.getByText('No results')).toBeInTheDocument();
        expect(announce).toHaveBeenCalledWith('No results');
        announce.mockRestore();
      });
    });

    describe('WHEN the sheet is closed and opened again', () => {
      it('THEN the search starts empty', () => {
        renderSelect({ searchable: true });
        openSheet();
        search('lodz');
        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
        openSheet();

        expect(screen.getAllByRole('radio')).toHaveLength(CITIES.length);
      });
    });
  });

  describe('GIVEN a Select without search', () => {
    describe('WHEN it is opened', () => {
      it('THEN there is no search field', () => {
        renderSelect();
        openSheet();

        expect(screen.queryByTestId('city-sheet-search')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a Select that searches on a server', () => {
    describe('WHEN the results no longer contain the chosen option', () => {
      it('THEN the field still shows its label', () => {
        renderWithTheme(<RemoteSelect onSearch={jest.fn()} />);
        openSheet();
        search('ber');

        expect(screen.getByText('Bergen')).toBeInTheDocument();
        expect(screen.getByText('Aachen')).toBeInTheDocument();
      });
    });

    describe('WHEN a searched sheet is closed', () => {
      it('THEN the app is asked for the full list again', () => {
        const onSearch = jest.fn();

        renderWithTheme(<RemoteSelect onSearch={onSearch} />);
        openSheet();
        search('ber');
        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

        expect(onSearch.mock.calls).toEqual([['ber'], ['']]);
      });
    });

    describe('WHEN a sheet that was not searched is closed', () => {
      it('THEN the app is not asked for anything', () => {
        const onSearch = jest.fn();

        renderWithTheme(<RemoteSelect onSearch={onSearch} />);
        openSheet();
        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

        expect(onSearch).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN options that are loading or failed to load', () => {
    describe('WHEN the sheet is open', () => {
      it('THEN it shows progress', () => {
        renderSelect({ options: [], status: SELECT_STATUS.loading });
        openSheet();

        expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeInTheDocument();
        expect(screen.queryByText('No results')).not.toBeInTheDocument();
      });

      it('THEN an error offers to try again', () => {
        const onRetry = jest.fn();

        renderSelect({ options: [], status: SELECT_STATUS.failed, onRetry });
        openSheet();
        fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

        expect(onRetry).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a Select whose options depend on another field', () => {
    describe('WHEN the new options do not contain the old value', () => {
      it('THEN the field asks for a choice instead of showing the old label', () => {
        const { rerender } = renderSelect({ value: 'lodz' });

        expect(screen.getByText('Łódź')).toBeInTheDocument();

        rerender(
          <NativeUIProvider config={{ colorMode: 'light' }}>
            <Select
              label="City"
              options={[{ value: 'berlin', label: 'Berlin' }]}
              value="lodz"
              testID="city"
            />
          </NativeUIProvider>,
        );

        expect(screen.queryByText('Łódź')).not.toBeInTheDocument();
        expect(screen.getByText('Select...')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a value whose option is not loaded yet', () => {
    describe('WHEN the app describes it', () => {
      it('THEN the field shows that label', () => {
        renderSelect({
          options: [],
          value: 'x',
          selectedOption: { value: 'x', label: 'Xanten' },
        });

        expect(screen.getByText('Xanten')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a disabled option', () => {
    describe('WHEN it is pressed', () => {
      it('THEN nothing is chosen and the sheet stays open', () => {
        const onChange = jest.fn();

        renderSelect({ onChange });
        openSheet();
        fireEvent.click(screen.getByRole('radio', { name: 'Kraków' }));

        expect(onChange).not.toHaveBeenCalled();
        expect(screen.getByRole('radio', { name: 'Kraków' })).toHaveAttribute(
          'aria-disabled',
          'true',
        );
      });
    });
  });
});
