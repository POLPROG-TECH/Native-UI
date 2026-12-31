import { screen, fireEvent } from '@testing-library/react';
import { Radio } from '../../src/components/Radio';
import { configureHaptics } from '../../src/utils/haptics';
import { captureTheme, createHapticsMock, px, renderWithTheme, TRANSPARENT } from '../test-utils';

describe('Radio', () => {
  describe('GIVEN a selected and an unselected Radio', () => {
    describe('WHEN their circles are drawn', () => {
      it('THEN the selected one is filled around a dot, the other one is an empty outline', () => {
        const { colors, components } = captureTheme();
        const { borderWidth, dotSize, size } = components.radio;
        const outerCircle = { width: px(size), height: px(size), borderRadius: px(size / 2) };
        renderWithTheme(
          <>
            <Radio selected label="Yes" testID="yes" />
            <Radio selected={false} label="No" testID="no" />
          </>,
        );
        const [yes, no] = ['yes', 'no'].map((id) => screen.getByTestId(`${id}-indicator`));

        expect(yes).toHaveStyle({ ...outerCircle, backgroundColor: colors.primary });
        expect(yes?.firstChild).toHaveStyle({
          width: px(dotSize),
          borderRadius: px(dotSize / 2),
          backgroundColor: colors.onPrimary,
        });

        expect(no).toBeEmptyDOMElement();
        expect(no).toHaveStyle({
          ...outerCircle,
          backgroundColor: TRANSPARENT,
          borderColor: colors.controlBorder,
        });
        expect(no?.style.borderWidth).toBe(px(borderWidth));
      });
    });
  });

  describe('GIVEN a Radio with a mocked onPress', () => {
    describe('WHEN the row is clicked', () => {
      it('THEN onPress is invoked exactly once after a light haptic tick', () => {
        const haptics = createHapticsMock();
        configureHaptics(haptics);
        const onPress = jest.fn();
        renderWithTheme(<Radio selected={false} label="A" onPress={onPress} />);

        fireEvent.click(screen.getByLabelText('A'));

        expect(onPress).toHaveBeenCalledTimes(1);
        expect(haptics.light).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a Radio with a label and nothing to call', () => {
    describe('WHEN the row is clicked', () => {
      it('THEN there is no haptic tick, because nothing was chosen', () => {
        const haptics = createHapticsMock();
        configureHaptics(haptics);
        renderWithTheme(<Radio selected={false} label="A" />);

        fireEvent.click(screen.getByLabelText('A'));

        expect(haptics.light).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a disabled Radio with a mocked onPress', () => {
    describe('WHEN the row is clicked', () => {
      it('THEN onPress is never invoked', () => {
        const onPress = jest.fn();
        renderWithTheme(<Radio selected={false} label="A" onPress={onPress} disabled />);

        fireEvent.click(screen.getByLabelText('A'));

        expect(onPress).not.toHaveBeenCalled();
      });
    });
  });
});
