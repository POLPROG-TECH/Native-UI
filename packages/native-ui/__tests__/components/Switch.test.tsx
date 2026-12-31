import { Platform } from 'react-native';
import { screen, fireEvent } from '@testing-library/react';
import { Switch } from '../../src/components/Switch';
import { configureHaptics } from '../../src/utils/haptics';
import { createHapticsMock, renderWithTheme } from '../test-utils';

describe('Switch', () => {
  describe('GIVEN a Switch with value={false} and a mocked onValueChange', () => {
    describe('WHEN the switch element is clicked', () => {
      it('THEN onValueChange is invoked with true after a light haptic tick', () => {
        const haptics = createHapticsMock();
        configureHaptics(haptics);
        const onValueChange = jest.fn();
        renderWithTheme(<Switch value={false} onValueChange={onValueChange} label="S" />);

        fireEvent.click(screen.getByRole('switch'));

        expect(onValueChange).toHaveBeenCalledWith(true);
        expect(haptics.light).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a disabled Switch with a mocked onValueChange', () => {
    describe('WHEN the switch element is clicked', () => {
      it('THEN onValueChange is never invoked', () => {
        const onValueChange = jest.fn();
        renderWithTheme(<Switch value={false} onValueChange={onValueChange} label="S" disabled />);

        fireEvent.click(screen.getByRole('switch'));

        expect(onValueChange).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a labelled Switch in a browser', () => {
    const originalOs = Platform.OS;

    afterEach(() => {
      Platform.OS = originalOs;
    });

    describe('WHEN the control itself is clicked, so the click also reaches the row', () => {
      it('THEN the change is reported once', () => {
        Platform.OS = 'web';
        const onValueChange = jest.fn();
        renderWithTheme(<Switch value={false} onValueChange={onValueChange} label="Wi-Fi" />);

        fireEvent.click(screen.getByRole('switch', { name: 'Wi-Fi' }));

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith(true);
      });
    });

    describe('WHEN the row is clicked beside the control', () => {
      it('THEN the change is reported once', () => {
        Platform.OS = 'web';
        const onValueChange = jest.fn();
        renderWithTheme(<Switch value onValueChange={onValueChange} label="Wi-Fi" testID="wifi" />);

        fireEvent.click(screen.getByTestId('wifi'));

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith(false);
      });
    });

    describe('WHEN its switches are counted', () => {
      it('THEN the checkbox is the only one and the row is not a second tab stop', () => {
        Platform.OS = 'web';
        renderWithTheme(<Switch value onValueChange={() => {}} label="Wi-Fi" testID="wifi" />);

        expect(screen.getAllByRole('switch')).toHaveLength(1);
        expect(screen.getByTestId('wifi')).toHaveAttribute('tabindex', '-1');
      });
    });
  });
});
