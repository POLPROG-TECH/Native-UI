import { screen, fireEvent } from '@testing-library/react';
import { TextArea } from '../../src/components/TextArea';
import { captureTheme, px, renderWithTheme } from '../test-utils';

function roomForText(field: HTMLElement): number {
  const style = getComputedStyle(field);
  const edges = [
    style.paddingTop,
    style.paddingBottom,
    style.borderTopWidth,
    style.borderBottomWidth,
  ];

  return edges.reduce((room, edge) => room - parseFloat(edge), parseFloat(style.minHeight));
}

describe('TextArea', () => {
  describe('GIVEN a TextArea', () => {
    describe('WHEN the number of visible lines is set', () => {
      it('THEN that many lines of body text fit between its padding and border', () => {
        const { lineHeight } = captureTheme().typography.body;

        renderWithTheme(<TextArea label="Bio" lines={6} />);

        expect(roomForText(screen.getByLabelText('Bio'))).toBe(6 * lineHeight);
      });
    });

    describe('WHEN the app gives it a minimum height of its own', () => {
      it('THEN that height wins over the number of lines', () => {
        renderWithTheme(<TextArea label="Bio" lines={6} style={{ minHeight: 60 }} />);

        expect(screen.getByLabelText('Bio')).toHaveStyle({ minHeight: px(60) });
      });
    });
  });

  describe('GIVEN a TextArea with a "Bio" label', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the label stands above the field and names it', () => {
        renderWithTheme(<TextArea label="Bio" />);

        const field = screen.getByRole('textbox', { name: 'Bio' });

        expect(field.previousElementSibling).toHaveTextContent(/^Bio$/);
      });
    });

    describe('WHEN the field is required', () => {
      it('THEN a red asterisk follows the label and the name says it in words', () => {
        const { errorText } = captureTheme().colors;
        renderWithTheme(<TextArea label="Bio" required />);

        const field = screen.getByRole('textbox', { name: 'Bio, required' });

        expect(field.previousElementSibling).toHaveTextContent(/^Bio \*$/);
        expect(screen.getByText('*')).toHaveStyle({ color: errorText });
      });
    });
  });

  describe('GIVEN a TextArea with an error message', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the error appears with role="alert"', () => {
        renderWithTheme(<TextArea label="Bio" error="Too short" />);

        expect(screen.getByRole('alert')).toHaveTextContent('Too short');
      });
    });
  });

  describe('GIVEN a TextArea with a mocked onChangeText', () => {
    describe('WHEN the user types into the field', () => {
      it('THEN onChangeText is called with the new value', () => {
        const onChangeText = jest.fn();
        renderWithTheme(<TextArea label="Bio" onChangeText={onChangeText} />);

        fireEvent.change(screen.getByLabelText('Bio'), { target: { value: 'hi' } });

        expect(onChangeText).toHaveBeenCalledWith('hi');
      });
    });
  });

  describe('GIVEN a TextArea with mocked focus and blur handlers', () => {
    describe('WHEN the field receives and then loses focus', () => {
      it('THEN both handlers are invoked exactly once', () => {
        const onFocus = jest.fn();
        const onBlur = jest.fn();
        renderWithTheme(<TextArea label="Bio" onFocus={onFocus} onBlur={onBlur} />);
        const input = screen.getByLabelText('Bio');

        fireEvent.focus(input);
        fireEvent.blur(input);

        expect(onFocus).toHaveBeenCalledTimes(1);
        expect(onBlur).toHaveBeenCalledTimes(1);
      });
    });
  });
});
