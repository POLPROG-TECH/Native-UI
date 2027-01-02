import { PlatformColor } from 'react-native';
import { SegmentedControl } from '../../src/components/SegmentedControl';
import { opacity } from '../../src/tokens/spacing';
import { renderWithTheme, screen, userEvent } from './test-utils';

type Mode = 'light' | 'dark' | 'system';

const OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System', disabled: true },
] as const;

describe('SegmentedControl (real React Native renderer)', () => {
  describe('GIVEN a control with "dark" selected', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN a named radiogroup holds the segments and only the selected one is checked', async () => {
        /*
         * Not found by role: the group cannot be `accessible` without hiding
         * its segments on iOS.
         */
        await renderWithTheme(
          <SegmentedControl<Mode>
            accessibilityLabel="Theme"
            options={OPTIONS}
            value="dark"
            onChange={() => {}}
          />,
        );

        expect(screen.getByLabelText('Theme')).toHaveProp('accessibilityRole', 'radiogroup');
        expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
        expect(screen.getByRole('radio', { name: 'Light' })).not.toBeChecked();
      });
    });
  });

  describe('GIVEN a control whose "system" option is disabled', () => {
    describe('WHEN the disabled segment is pressed', () => {
      it('THEN the change is blocked and the segment is announced as disabled', async () => {
        const onChange = jest.fn();
        const user = userEvent.setup();
        await renderWithTheme(
          <SegmentedControl<Mode> options={OPTIONS} value="dark" onChange={onChange} />,
        );
        const system = screen.getByRole('radio', { name: 'System' });

        await user.press(system);

        expect(onChange).not.toHaveBeenCalled();
        expect(system).toBeDisabled();
      });
    });
  });

  describe('GIVEN a disabled option in an enabled control', () => {
    describe('WHEN it is compared with the enabled segments', () => {
      it('THEN only the disabled segment is dimmed', async () => {
        await renderWithTheme(
          <SegmentedControl<Mode> options={OPTIONS} value="dark" onChange={() => {}} />,
        );

        expect(screen.getByRole('radio', { name: 'System' })).toHaveStyle({
          opacity: opacity.disabled,
        });
        expect(screen.getByRole('radio', { name: 'Light' })).not.toHaveStyle({
          opacity: opacity.disabled,
        });
      });
    });
  });

  describe('GIVEN labels with a color of the system', () => {
    describe('WHEN the control is drawn', () => {
      it('THEN they keep it', async () => {
        const color = PlatformColor('label');
        await renderWithTheme(
          <SegmentedControl<Mode>
            options={OPTIONS}
            value="dark"
            onChange={() => {}}
            labelStyle={{ color }}
          />,
        );

        expect(screen.getByText('Dark')).toHaveStyle({ color });
        expect(screen.getByText('Light')).toHaveStyle({ color });
      });
    });
  });

  describe('GIVEN a disabled control with a raised thumb', () => {
    describe('WHEN the control is faded', () => {
      it('THEN it fades as one layer and no segment is dimmed a second time', async () => {
        await renderWithTheme(
          <SegmentedControl<Mode>
            accessibilityLabel="Theme"
            options={OPTIONS}
            value="dark"
            onChange={() => {}}
            disabled
          />,
        );

        expect(screen.getByLabelText('Theme')).toHaveProp('needsOffscreenAlphaCompositing', true);
        expect(screen.getByRole('radio', { name: 'System' })).not.toHaveStyle({
          opacity: opacity.disabled,
        });
      });
    });
  });
});
