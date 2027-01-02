import { Platform } from 'react-native';
import { fireEvent, screen } from '@testing-library/react';
import { Select } from '../../src/components/Select';
import { Text } from '../../src/primitives/Text';
import { animatedStyleMock, captureTheme, renderWithTheme, settledStyles } from '../test-utils';

const OPTIONS = [
  { value: 'usd', label: 'USD' },
  { value: 'eur', label: 'EUR' },
  { value: 'gbp', label: 'GBP' },
];

describe('Select', () => {
  describe('GIVEN a Select with a placeholder and no selected value', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the placeholder is shown, quieter than a value', () => {
        const { textTertiary } = captureTheme().colors;

        renderWithTheme(<Select options={OPTIONS} placeholder="Pick one" />);

        expect(screen.getByText('Pick one')).toHaveStyle({ color: textTertiary });
      });
    });
  });

  describe('GIVEN a Select pre-populated with a value', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the corresponding option label is shown in its place', () => {
        const { textPrimary } = captureTheme().colors;

        renderWithTheme(<Select options={OPTIONS} value="eur" placeholder="Pick one" />);

        expect(screen.getByText('EUR')).toHaveStyle({ color: textPrimary });
        expect(screen.queryByText('Pick one')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a Select labelled and marked as required', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN a red asterisk follows the label and the name says it in words', () => {
        const { errorText } = captureTheme().colors;
        renderWithTheme(<Select options={OPTIONS} label="Currency" required />);

        const trigger = screen.getByRole('button', { name: 'Currency, required' });

        expect(trigger.previousElementSibling).toHaveTextContent(/^Currency \*$/);
        expect(screen.getByText('*')).toHaveStyle({ color: errorText });
      });
    });
  });

  describe('GIVEN a Select that has a validation error', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the error is exposed via the alert role', () => {
        renderWithTheme(<Select options={OPTIONS} error="Required field" />);

        expect(screen.getByRole('alert')).toHaveTextContent('Required field');
      });
    });
  });

  describe('GIVEN a collapsed Select', () => {
    describe('WHEN the trigger is pressed', () => {
      it('THEN the option labels become visible', () => {
        renderWithTheme(<Select options={OPTIONS} label="Currency" />);

        fireEvent.click(screen.getByRole('button', { name: 'Currency' }));

        expect(screen.getByText('USD')).toBeInTheDocument();
        expect(screen.getByText('EUR')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a Select with a value', () => {
    describe('WHEN its options are opened', () => {
      it('THEN only the option with that value is announced as chosen', () => {
        renderWithTheme(<Select options={OPTIONS} label="Currency" value="eur" />);

        fireEvent.click(screen.getByRole('button', { name: 'Currency' }));

        const options = screen.getAllByRole('radio');
        expect(options.map((option) => option.textContent)).toEqual(['USD', 'EUR', 'GBP']);
        expect(options.map((option) => option.getAttribute('aria-selected'))).toEqual([
          'false',
          'true',
          'false',
        ]);
      });
    });
  });

  describe('GIVEN a Select with an onChange spy', () => {
    describe('WHEN the user opens the modal and picks an option', () => {
      it('THEN onChange receives the picked value', () => {
        const onChange = jest.fn();

        renderWithTheme(<Select options={OPTIONS} label="Currency" onChange={onChange} />);
        fireEvent.click(screen.getByRole('button', { name: 'Currency' }));
        fireEvent.click(screen.getByText('EUR'));

        expect(onChange).toHaveBeenCalledWith('eur');
      });
    });
  });

  describe('GIVEN a disabled Select', () => {
    describe('WHEN the trigger is clicked', () => {
      it('THEN the option list is not rendered', () => {
        renderWithTheme(<Select options={OPTIONS} label="Currency" disabled />);

        fireEvent.click(screen.getByRole('button', { name: 'Currency' }));

        expect(screen.queryByText('USD')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a disabled Select under a finger', () => {
    describe('WHEN the finger touches the trigger', () => {
      it('THEN it does not answer like a button that works', () => {
        animatedStyleMock().mockClear();
        renderWithTheme(<Select label="Currency" options={OPTIONS} disabled />);
        const atRest = settledStyles();

        fireEvent.mouseDown(screen.getByRole('button'));

        expect(atRest).not.toHaveLength(0);
        expect(settledStyles()).toEqual(atRest);
      });
    });
  });

  describe('GIVEN an open Select modal', () => {
    describe('WHEN the user leaves it without a choice', () => {
      it.each([
        { way: 'the backdrop', name: 'Close' },
        { way: 'the Cancel button', name: 'Cancel' },
      ])('THEN $way hides the option list', ({ name }) => {
        renderWithTheme(<Select options={OPTIONS} label="Currency" />);
        fireEvent.click(screen.getByRole('button', { name: 'Currency' }));
        expect(screen.getByText('USD')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name }));

        expect(screen.queryByText('USD')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a Select.Trigger with onPress spy', () => {
    describe('WHEN the trigger is rendered and clicked', () => {
      it('THEN onPress is fired and children are visible', () => {
        const onPress = jest.fn();

        renderWithTheme(
          <Select.Trigger onPress={onPress}>
            <span>Custom trigger</span>
          </Select.Trigger>,
        );
        fireEvent.click(screen.getByRole('button'));

        expect(onPress).toHaveBeenCalledTimes(1);
        expect(screen.getByText('Custom trigger')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a selected Select.Option', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the node uses role=radio and is marked as selected', () => {
        renderWithTheme(
          <Select.Option selected onPress={() => {}}>
            <span>Opt A</span>
          </Select.Option>,
        );

        const option = screen.getByRole('radio');
        expect(option).toHaveAttribute('aria-selected', 'true');
        expect(screen.getByText('Opt A')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a Select in a browser, where a button has no value of its own', () => {
    const originalOs = Platform.OS;

    afterEach(() => {
      Platform.OS = originalOs;
    });

    describe('WHEN an option is chosen', () => {
      it('THEN the name of the trigger includes it', () => {
        Platform.OS = 'web';
        renderWithTheme(<Select label="Currency" options={OPTIONS} value="eur" />);

        expect(screen.getByRole('button', { name: 'Currency, EUR' })).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a disabled Select.Trigger and a disabled Select.Option', () => {
    describe('WHEN they are pressed', () => {
      it('THEN nothing happens and both are announced as disabled', () => {
        const onPress = jest.fn();
        renderWithTheme(
          <>
            <Select.Trigger onPress={onPress} disabled>
              <Text>Pick</Text>
            </Select.Trigger>
            <Select.Option onPress={onPress} disabled>
              <Text>Sold out</Text>
            </Select.Option>
          </>,
        );
        const trigger = screen.getByRole('button');
        const option = screen.getByRole('radio');

        fireEvent.click(trigger);
        fireEvent.click(option);

        expect(onPress).not.toHaveBeenCalled();
        expect(trigger).toHaveAttribute('aria-disabled', 'true');
        expect(option).toHaveAttribute('aria-disabled', 'true');
      });
    });
  });
});
