import { screen, fireEvent } from '@testing-library/react';
import { Checkbox } from '../../src/components/Checkbox';
import { CHECKBOX_SIZE, type CheckboxSize } from '../../src/components/checkbox/types';
import { configureHaptics } from '../../src/utils/haptics';
import {
  captureTheme,
  createHapticsMock,
  glyphMarkup,
  px,
  renderWithTheme,
  TRANSPARENT,
} from '../test-utils';

describe('Checkbox', () => {
  describe('GIVEN an unchecked Checkbox with a mocked onChange', () => {
    describe('WHEN the row is clicked', () => {
      it('THEN onChange is invoked with true after a light haptic tick', () => {
        const haptics = createHapticsMock();
        configureHaptics(haptics);
        const onChange = jest.fn();
        renderWithTheme(<Checkbox checked={false} onChange={onChange} label="Toggle" />);

        fireEvent.click(screen.getByLabelText('Toggle'));

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith(true);
        expect(haptics.light).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a checked Checkbox with a mocked onChange', () => {
    describe('WHEN the row is clicked', () => {
      it('THEN onChange is invoked with false', () => {
        const onChange = jest.fn();
        renderWithTheme(<Checkbox checked onChange={onChange} label="Toggle" />);

        fireEvent.click(screen.getByLabelText('Toggle'));

        expect(onChange).toHaveBeenCalledWith(false);
      });
    });
  });

  describe('GIVEN a checked and an unchecked Checkbox', () => {
    describe('WHEN their boxes are drawn', () => {
      it('THEN the checked one is filled and has a mark, the other one is an empty outline', () => {
        const { colors, components } = captureTheme();
        const checkMark = glyphMarkup({
          name: 'check',
          color: colors.onPrimary,
          size: components.checkbox.md.iconSize,
          testID: 'done-check',
        });
        renderWithTheme(
          <>
            <Checkbox checked onChange={() => {}} label="Done" testID="done" />
            <Checkbox checked={false} onChange={() => {}} label="Open" testID="open" />
          </>,
        );
        const [done, open] = [screen.getByTestId('done-box'), screen.getByTestId('open-box')];

        expect(done).toHaveStyle({ backgroundColor: colors.primary });
        expect(done).toContainHTML(checkMark);

        expect(open).toBeEmptyDOMElement();
        expect(open).toHaveStyle({
          backgroundColor: TRANSPARENT,
          borderColor: colors.controlBorder,
        });
        expect(open.style.borderWidth).toBe(px(components.checkbox.borderWidth));
      });
    });
  });

  describe('GIVEN a disabled Checkbox with a mocked onChange', () => {
    describe('WHEN the row is clicked', () => {
      it('THEN onChange is never invoked', () => {
        const onChange = jest.fn();
        renderWithTheme(<Checkbox checked={false} onChange={onChange} label="Disabled" disabled />);

        fireEvent.click(screen.getByLabelText('Disabled'));

        expect(onChange).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN each Checkbox size', () => {
    const renderBox = (size?: CheckboxSize) => {
      renderWithTheme(<Checkbox checked onChange={() => {}} size={size} testID="terms" />);

      return screen.getByTestId('terms-box');
    };

    describe('WHEN a checked box is drawn', () => {
      it.each(Object.values(CHECKBOX_SIZE))(
        'THEN the box and its mark have the sizes of the tokens (%s)',
        (size) => {
          const tokens = captureTheme().components.checkbox[size];

          expect(renderBox(size)).toHaveStyle({
            width: px(tokens.size),
            height: px(tokens.size),
            borderRadius: px(tokens.radius),
          });
          expect(screen.getByTestId('terms-check')).toHaveStyle({ width: px(tokens.iconSize) });
        },
      );
    });

    describe('WHEN the size is left out', () => {
      it('THEN the box has the medium size', () => {
        const { md } = captureTheme().components.checkbox;

        expect(renderBox()).toHaveStyle({ width: px(md.size) });
      });
    });
  });
});
