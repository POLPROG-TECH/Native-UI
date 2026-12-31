import { screen, fireEvent } from '@testing-library/react';
import { DatePickerInput } from '../../src/components/DatePickerInput';
import { withDev } from '../shared/withDev';
import { captureTheme, renderWithTheme } from '../test-utils';

describe('DatePickerInput', () => {
  describe('GIVEN a DatePickerInput configured with a "Start date" label', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the label text is present in the document', () => {
        renderWithTheme(
          <DatePickerInput label="Start date" value="2025-01-15" onChange={() => {}} />,
        );

        expect(screen.getByText('Start date')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a DatePickerInput marked as required', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the asterisk is present', () => {
        renderWithTheme(
          <DatePickerInput label="Due date" value="2025-01-15" onChange={() => {}} required />,
        );

        expect(screen.getByText('*')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a DatePickerInput that has a validation error', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the error is exposed via the alert role', () => {
        renderWithTheme(
          <DatePickerInput
            label="Date"
            value="2025-01-15"
            onChange={() => {}}
            error="Date is required"
          />,
        );

        const alert = screen.getByRole('alert');

        expect(alert).toHaveTextContent('Date is required');
      });
    });
  });

  describe('GIVEN a DatePickerInput with a date value', () => {
    describe('WHEN the component is rendered with en-US locale', () => {
      it('THEN the formatted month abbreviation is visible', () => {
        renderWithTheme(<DatePickerInput value="2025-06-20" onChange={() => {}} locale="en-US" />);

        expect(screen.getByText(/Jun/)).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a DatePickerInput with a "Start" label', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the button is accessible by its label', () => {
        renderWithTheme(<DatePickerInput label="Start" value="2025-01-15" onChange={() => {}} />);

        expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a DatePickerInput with an empty value and a placeholder', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the placeholder text is visible', () => {
        renderWithTheme(<DatePickerInput value="" onChange={() => {}} placeholder="Pick a date" />);

        expect(screen.getByText('Pick a date')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a DatePickerInput with a value AND a placeholder', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the placeholder is hidden and the formatted date is shown', () => {
        renderWithTheme(
          <DatePickerInput
            value="2025-03-10"
            onChange={() => {}}
            placeholder="Pick a date"
            locale="en-US"
          />,
        );

        expect(screen.queryByText('Pick a date')).not.toBeInTheDocument();
        expect(screen.getByText(/Mar/)).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a DatePickerInput with a testID prop', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN it marks the whole field, with its label', () => {
        renderWithTheme(
          <DatePickerInput
            label="Start date"
            value="2025-01-15"
            onChange={() => {}}
            testID="my-picker"
          />,
        );

        expect(screen.getByTestId('my-picker')).toHaveTextContent('Start date');
      });
    });
  });

  describe('GIVEN a disabled DatePickerInput with a testID for querying', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the whole field is dimmed', () => {
        const { opacity } = captureTheme();
        renderWithTheme(
          <DatePickerInput
            label="Date"
            value="2025-01-15"
            onChange={() => {}}
            disabled
            testID="disabled-picker"
          />,
        );

        expect(screen.getByTestId('disabled-picker')).toHaveStyle({ opacity: opacity.disabled });
      });
    });
  });

  describe('GIVEN a disabled DatePickerInput', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the button exposes aria-disabled', () => {
        renderWithTheme(
          <DatePickerInput label="Date" value="2025-01-15" onChange={() => {}} disabled />,
        );

        const button = screen.getByRole('button');

        expect(button).toHaveAttribute('aria-disabled', 'true');
      });
    });
  });

  describe('GIVEN a DatePickerInput in time mode with an HH:MM value', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the button is present (time is rendered as text)', () => {
        renderWithTheme(
          <DatePickerInput mode="time" value="14:30" onChange={() => {}} locale="en-US" />,
        );

        expect(screen.getByRole('button')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a DatePickerInput in datetime mode', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the formatted month appears in the output', () => {
        renderWithTheme(
          <DatePickerInput
            mode="datetime"
            value="2025-06-15T14:00"
            onChange={() => {}}
            locale="en-US"
          />,
        );

        expect(screen.getByText(/Jun/)).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a DatePickerInput without an explicit mode', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN it renders in date mode (showing month abbreviation)', () => {
        renderWithTheme(<DatePickerInput value="2025-01-15" onChange={() => {}} locale="en-US" />);

        expect(screen.getByText(/Jan/)).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a clearable DatePickerInput with a value', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN a clear button with the drawn close icon is present', () => {
        renderWithTheme(
          <DatePickerInput value="2025-01-15" onChange={() => {}} clearable testID="date" />,
        );

        expect(screen.getByRole('button', { name: 'Clear' })).toBeInTheDocument();
        expect(screen.getByTestId('date-clear-icon')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a clearable DatePickerInput without a value', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN no clear button is shown', () => {
        renderWithTheme(
          <DatePickerInput value="" onChange={() => {}} clearable placeholder="Select" />,
        );

        expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a clearable but disabled DatePickerInput with a value', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN no clear button is shown', () => {
        renderWithTheme(
          <DatePickerInput value="2025-01-15" onChange={() => {}} clearable disabled />,
        );

        expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a clearable DatePickerInput with an onChange spy', () => {
    describe('WHEN the clear button is clicked', () => {
      it('THEN onChange is called with an empty string', () => {
        const onChange = jest.fn();

        renderWithTheme(<DatePickerInput value="2025-01-15" onChange={onChange} clearable />);
        fireEvent.click(screen.getByRole('button', { name: 'Clear' }));

        expect(onChange).toHaveBeenCalledWith('');
      });
    });
  });

  describe('GIVEN a clearable DatePickerInput with both onChange and onClear', () => {
    describe('WHEN the clear button is clicked', () => {
      it('THEN onClear is called and onChange is not', () => {
        const onChange = jest.fn();
        const onClear = jest.fn();

        renderWithTheme(
          <DatePickerInput value="2025-01-15" onChange={onChange} clearable onClear={onClear} />,
        );
        fireEvent.click(screen.getByRole('button', { name: 'Clear' }));

        expect(onClear).toHaveBeenCalledTimes(1);
        expect(onChange).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a DatePickerInput with an empty value and no placeholder', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN it asks for a choice instead of showing today as the answer', () => {
        renderWithTheme(<DatePickerInput label="Due" value="" onChange={() => {}} testID="due" />);

        const { selectPlaceholder } = captureTheme().labels;

        expect(screen.getByTestId('due-trigger')).toHaveTextContent(selectPlaceholder);
        expect(screen.queryByText(new RegExp(String(new Date().getFullYear())))).toBeNull();
      });
    });
  });

  describe('GIVEN an app without the optional native picker', () => {
    describe('WHEN the field is pressed', () => {
      it('THEN it does not claim that a picker opened', () => {
        const onOpen = jest.fn();
        renderWithTheme(
          <DatePickerInput label="Due" value="2025-01-15" onChange={() => {}} onOpen={onOpen} />,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Due' }));

        expect(onOpen).not.toHaveBeenCalled();
      });
    });

    describe('WHEN fields are rendered in development', () => {
      it('THEN one warning names the missing package', () => {
        const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});

        withDev(() => {
          renderWithTheme(
            <>
              <DatePickerInput label="From" value="" onChange={() => {}} />
              <DatePickerInput label="To" value="" onChange={() => {}} />
            </>,
          );
        });

        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn).toHaveBeenCalledWith(
          expect.stringContaining('npm install @react-native-community/datetimepicker'),
        );

        warn.mockRestore();
      });
    });

    describe('WHEN a date field with a value is rendered', () => {
      it('THEN the field is announced as unavailable, because pressing it does nothing', () => {
        renderWithTheme(<DatePickerInput label="Due" value="2025-01-15" onChange={() => {}} />);

        expect(screen.getByRole('button', { name: 'Due' })).toHaveAttribute(
          'aria-disabled',
          'true',
        );
      });
    });
  });

  describe('GIVEN a clearable DatePickerInput with a value', () => {
    describe('WHEN the clear button is located in the tree', () => {
      it('THEN it sits beside the trigger, where VoiceOver can reach it', () => {
        renderWithTheme(
          <DatePickerInput
            label="Due"
            value="2025-01-15"
            onChange={() => {}}
            clearable
            testID="due"
          />,
        );

        const clear = screen.getByTestId('due-clear');

        expect(clear.closest('[data-testid="due-trigger"]')).toBeNull();
      });
    });
  });
});
