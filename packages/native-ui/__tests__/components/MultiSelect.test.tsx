import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import {
  MULTI_SELECT_COMMIT,
  MultiSelect,
  type MultiSelectProps,
} from '../../src/components/MultiSelect';
import { NativeUIProvider } from '../../src/theme';
import { renderWithTheme } from '../test-utils';

const PEOPLE = [
  { value: '1', label: 'Jan Nowak' },
  { value: '2', label: 'Jan Nowak' },
  { value: '3', label: 'Zofia Żak' },
  { value: '4', label: 'Adam Lis', disabled: true },
];

interface HarnessProps extends Partial<MultiSelectProps> {
  initial?: string[];
}

function Harness({ initial = [], onChange, ...props }: HarnessProps) {
  const [value, setValue] = useState(initial);

  const handleChange = (next: string[]) => {
    setValue(next);
    onChange?.(next);
  };

  return (
    <MultiSelect
      label="People"
      options={PEOPLE}
      testID="people"
      {...props}
      value={value}
      onChange={handleChange}
    />
  );
}

function openSheet() {
  fireEvent.click(screen.getByRole('button', { name: /^People/ }));
}

function row(index: number): HTMLElement {
  const found = screen.getAllByRole('checkbox')[index];

  if (!found) {
    throw new Error(`There is no row ${index}`);
  }

  return found;
}

function press(name: string) {
  fireEvent.click(screen.getByRole('button', { name }));
}

describe('MultiSelect', () => {
  describe('GIVEN two people with the same name', () => {
    describe('WHEN the second one is chosen and confirmed', () => {
      it('THEN onChange runs once, with the id of the second', () => {
        const onChange = jest.fn();

        renderWithTheme(<Harness onChange={onChange} />);
        openSheet();
        fireEvent.click(row(1));

        expect(onChange).not.toHaveBeenCalled();
        expect(row(0)).toHaveAttribute('aria-checked', 'false');
        expect(row(1)).toHaveAttribute('aria-checked', 'true');

        press('OK');

        expect(onChange.mock.calls).toEqual([[['2']]]);
        expect(screen.queryByTestId('people-sheet')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a changed draft', () => {
    describe.each([
      ['Cancel', 'Cancel'],
      ['the backdrop', 'Close'],
    ])('WHEN it is closed with %s', (_way, name) => {
      it('THEN nothing is reported and the next opening starts from the saved value', () => {
        const onChange = jest.fn();

        renderWithTheme(<Harness initial={['3']} onChange={onChange} />);
        openSheet();
        fireEvent.click(row(0));
        fireEvent.click(row(2));
        press(name);
        openSheet();

        expect(onChange).not.toHaveBeenCalled();
        expect(row(0)).toHaveAttribute('aria-checked', 'false');
        expect(row(2)).toHaveAttribute('aria-checked', 'true');
      });
    });
  });

  describe('GIVEN a draft that ends the same as it started', () => {
    describe('WHEN it is confirmed', () => {
      it('THEN no change is reported', () => {
        const onChange = jest.fn();

        renderWithTheme(<Harness initial={['3']} onChange={onChange} />);
        openSheet();
        fireEvent.click(row(0));
        fireEvent.click(row(0));
        press('OK');

        expect(onChange).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN commitOn="change"', () => {
    describe('WHEN options are tapped', () => {
      it('THEN every tap is reported and the only button closes', () => {
        const onChange = jest.fn();

        renderWithTheme(<Harness commitOn={MULTI_SELECT_COMMIT.change} onChange={onChange} />);
        openSheet();
        fireEvent.click(row(0));
        fireEvent.click(row(2));

        expect(onChange.mock.calls).toEqual([[['1']], [['1', '3']]]);
        expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument();

        press('OK');

        expect(onChange).toHaveBeenCalledTimes(2);
      });
    });
  });

  describe('GIVEN a limit of one', () => {
    describe('WHEN it is reached', () => {
      it('THEN the other options are disabled, the reason is visible, and removing one frees them', () => {
        renderWithTheme(<Harness maxSelected={1} />);
        openSheet();
        fireEvent.click(row(0));
        fireEvent.click(row(2));

        expect(screen.getByText('Choose up to 1')).toBeInTheDocument();
        expect(row(2)).toHaveAttribute('aria-checked', 'false');
        expect(row(2)).toHaveAttribute('aria-disabled', 'true');

        fireEvent.click(row(0));

        expect(row(2)).not.toHaveAttribute('aria-disabled', 'true');
      });
    });
  });

  describe('GIVEN a disabled option that is already chosen', () => {
    describe('WHEN the selection is cleared', () => {
      it('THEN that option stays', () => {
        const onChange = jest.fn();

        renderWithTheme(<Harness initial={['1', '4']} onChange={onChange} />);
        openSheet();
        press('Clear');
        press('OK');

        expect(onChange).toHaveBeenCalledWith(['4']);
      });

      it('THEN it stays also when the current results do not contain it', () => {
        const onChange = jest.fn();

        renderWithTheme(
          <Harness
            initial={['1', '4']}
            options={PEOPLE.slice(0, 1)}
            selectedOptions={PEOPLE.slice(3)}
            onSearch={() => {}}
            onChange={onChange}
          />,
        );
        openSheet();
        press('Clear');
        press('OK');

        expect(onChange).toHaveBeenCalledWith(['4']);
      });

      it('THEN it stays also when the app starts over with the first page', () => {
        const onChange = jest.fn();
        const field = (page: Pick<HarnessProps, 'options' | 'onEndReached'>) => (
          <NativeUIProvider>
            <Harness initial={['1', '4']} onChange={onChange} {...page} />
          </NativeUIProvider>
        );
        const firstPage = field({ options: PEOPLE.slice(0, 1), onEndReached: () => {} });
        const { rerender } = render(firstPage);
        rerender(field({ options: PEOPLE }));

        rerender(firstPage);
        openSheet();
        press('Clear');
        press('OK');

        expect(onChange).toHaveBeenCalledWith(['4']);
      });
    });
  });

  describe('GIVEN a choice made before a search', () => {
    describe('WHEN a filtered option is added', () => {
      it('THEN both are kept', () => {
        jest.useFakeTimers();

        const onChange = jest.fn();

        renderWithTheme(<Harness searchable onChange={onChange} />);
        openSheet();
        fireEvent.click(row(0));
        fireEvent.change(screen.getByTestId('people-sheet-search-input'), {
          target: { value: 'zak' },
        });
        act(() => {
          jest.runOnlyPendingTimers();
        });
        fireEvent.click(row(0));
        press('OK');

        expect(onChange).toHaveBeenCalledWith(['1', '3']);
        jest.useRealTimers();
      });
    });
  });

  describe('GIVEN several chosen values', () => {
    describe('WHEN the field is closed', () => {
      it('THEN it lists up to two labels', () => {
        renderWithTheme(<Harness initial={['3', '4']} />);

        expect(screen.getByText('Zofia Żak, Adam Lis')).toBeInTheDocument();
      });

      it('THEN it counts more than two', () => {
        renderWithTheme(<Harness initial={['1', '3', '4']} />);

        expect(screen.getByText('3 selected')).toBeInTheDocument();
      });

      it('THEN it counts values that nobody described', () => {
        renderWithTheme(<Harness initial={['unknown']} />);

        expect(screen.getByText('1 selected')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a disabled field', () => {
    describe('WHEN it is pressed', () => {
      it('THEN no sheet opens', () => {
        renderWithTheme(<Harness disabled />);
        openSheet();

        expect(screen.queryByTestId('people-sheet')).not.toBeInTheDocument();
      });
    });
  });
});
