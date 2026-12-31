import { Platform } from 'react-native';
import { screen, fireEvent } from '@testing-library/react';
import { Input } from '../../src/components/Input';
import { captureTheme, renderWithTheme } from '../test-utils';

describe('Input', () => {
  describe('GIVEN an Input with a "Email" label', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the label stands above the field and names it', () => {
        renderWithTheme(<Input label="Email" />);

        const field = screen.getByRole('textbox', { name: 'Email' });

        expect(field.previousElementSibling).toHaveTextContent(/^Email$/);
      });
    });

    describe('WHEN the field is required', () => {
      it('THEN a red asterisk follows the label and the name says it in words', () => {
        const { errorText } = captureTheme().colors;
        renderWithTheme(<Input label="Email" required />);

        const field = screen.getByRole('textbox', { name: 'Email, required' });

        expect(field.previousElementSibling).toHaveTextContent(/^Email \*$/);
        expect(screen.getByText('*')).toHaveStyle({ color: errorText });
      });
    });
  });

  describe('GIVEN an Input whose error prop is "Invalid email"', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the error text is exposed as an alert role', () => {
        renderWithTheme(<Input label="Email" error="Invalid email" />);

        const alert = screen.getByRole('alert');
        expect(alert).toHaveTextContent('Invalid email');
      });
    });
  });

  describe('GIVEN an Input with a mocked onChangeText', () => {
    describe('WHEN the user types into the field', () => {
      it('THEN onChangeText is called with the new value', () => {
        const onChangeText = jest.fn();
        renderWithTheme(<Input label="Name" onChangeText={onChangeText} />);

        fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'abc' } });

        expect(onChangeText).toHaveBeenCalledWith('abc');
      });
    });
  });

  describe('GIVEN an Input with mocked focus and blur handlers', () => {
    describe('WHEN the field receives and then loses focus', () => {
      it('THEN both handlers are invoked exactly once', () => {
        const onFocus = jest.fn();
        const onBlur = jest.fn();
        renderWithTheme(<Input label="Name" onFocus={onFocus} onBlur={onBlur} />);
        const input = screen.getByLabelText('Name');

        fireEvent.focus(input);
        fireEvent.blur(input);

        expect(onFocus).toHaveBeenCalledTimes(1);
        expect(onBlur).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN an Input that gets the focus', () => {
    describe('WHEN it has no error', () => {
      it('THEN its border has the accent color until the focus leaves', () => {
        const { controlBorder, primaryText } = captureTheme().colors;
        renderWithTheme(<Input label="Name" />);
        const input = screen.getByLabelText('Name');
        expect(input).toHaveStyle({ borderColor: controlBorder });

        fireEvent.focus(input);
        expect(input).toHaveStyle({ borderColor: primaryText });

        fireEvent.blur(input);
        expect(input).toHaveStyle({ borderColor: controlBorder });
      });
    });

    describe('WHEN it has an error', () => {
      it('THEN its border keeps the error color', () => {
        const { error } = captureTheme().colors;
        renderWithTheme(<Input label="Name" error="Too short" />);
        const input = screen.getByLabelText('Name, Too short');
        expect(input).toHaveStyle({ borderColor: error });

        fireEvent.focus(input);

        expect(input).toHaveStyle({ borderColor: error });
      });
    });
  });

  describe('GIVEN a non-editable Input', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the underlying element is marked disabled', () => {
        renderWithTheme(<Input label="Locked" editable={false} />);

        expect(screen.getByLabelText('Locked')).toBeDisabled();
      });
    });
  });

  describe('GIVEN a required Input with an error in a browser', () => {
    const originalOs = Platform.OS;

    afterEach(() => {
      Platform.OS = originalOs;
    });

    describe('WHEN its attributes are read', () => {
      it('THEN it is marked as required and invalid', () => {
        Platform.OS = 'web';
        renderWithTheme(<Input label="Email" error="Enter an address" required testID="email" />);

        const field = screen.getByTestId('email');

        expect(field).toBeInvalid();
        expect(field).toBeRequired();
      });
    });
  });
});
