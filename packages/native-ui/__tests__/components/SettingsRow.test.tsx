import { screen, fireEvent } from '@testing-library/react';
import { Text } from 'react-native';
import {
  SettingsRow,
  SettingsSwitchRow,
  type SettingsRowProps,
  type SettingsSwitchRowProps,
} from '../../src/components/SettingsRow';
import { captureTheme, px, renderWithTheme } from '../test-utils';

const VECTOR_ICON = <Text>ICON</Text>;

function renderRow(props: Partial<SettingsRowProps> = {}) {
  renderWithTheme(<SettingsRow label="Categories" testID="row" {...props} />);

  return screen.getByTestId('row');
}

function renderSwitchRow(props: Partial<SettingsSwitchRowProps> = {}) {
  const onValueChange = jest.fn();
  renderWithTheme(
    <SettingsSwitchRow
      label="Dark Mode"
      value={false}
      onValueChange={onValueChange}
      testID="row"
      {...props}
    />,
  );

  return { onValueChange, row: screen.getByTestId('row') };
}

describe('SettingsRow', () => {
  describe('GIVEN a SettingsRow with a "📁" emoji icon', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the emoji stands before the label', () => {
        expect(renderRow({ icon: '📁' })).toHaveTextContent('📁Categories');
      });
    });
  });

  describe('GIVEN a SettingsRow with a vector icon', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the icon lies on a rounded square in the accent color', () => {
        const { colors, components } = captureTheme();
        const { iconBoxSize, iconRadius } = components.settingsRow;

        renderRow({ icon: VECTOR_ICON });

        expect(screen.getByText('ICON').parentElement).toHaveStyle({
          width: px(iconBoxSize),
          height: px(iconBoxSize),
          borderRadius: px(iconRadius),
          backgroundColor: colors.primary,
        });
      });
    });

    describe('WHEN the row is destructive', () => {
      it('THEN the square and the label have the colors of errors', () => {
        const { errorLight, errorText } = captureTheme().colors;

        renderRow({ icon: VECTOR_ICON, destructive: true });

        expect(screen.getByText('ICON').parentElement).toHaveStyle({ backgroundColor: errorLight });
        expect(screen.getByText('Categories')).toHaveStyle({ color: errorText });
      });
    });
  });

  describe('GIVEN a SettingsRow with a mocked onPress', () => {
    describe('WHEN the row is clicked', () => {
      it('THEN onPress is invoked exactly once', () => {
        const onPress = jest.fn();
        renderRow({ icon: '📁', onPress });

        fireEvent.click(screen.getByRole('button', { name: 'Categories' }));

        expect(onPress).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a SettingsRow supplying both an emoji icon and a renderIcon render prop', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN only the render prop output is present', () => {
        const row = renderRow({ icon: '📁', renderIcon: () => <Text>RENDERED</Text> });

        expect(row.textContent).toBe('RENDEREDCategories');
      });
    });
  });
});

describe('SettingsSwitchRow', () => {
  describe('GIVEN a SettingsSwitchRow with an emoji icon and value={true}', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN the emoji stands before the label and the toggle is checked', () => {
        const { row } = renderSwitchRow({ icon: '🌙', value: true });

        expect(row).toHaveTextContent('🌙Dark Mode');
        expect(screen.getByRole('switch', { name: 'Dark Mode' })).toBeChecked();
      });
    });
  });

  describe('GIVEN a SettingsSwitchRow with value={false} and a mocked onValueChange', () => {
    describe('WHEN the toggle is clicked', () => {
      it('THEN onValueChange is invoked with true', () => {
        const { onValueChange } = renderSwitchRow();

        fireEvent.click(screen.getByRole('switch'));

        expect(onValueChange).toHaveBeenCalledWith(true);
      });
    });
  });

  describe('GIVEN a SettingsSwitchRow supplying both an emoji icon and a renderIcon', () => {
    describe('WHEN the component is rendered inside a theme provider', () => {
      it('THEN only the render prop output is present', () => {
        const { row } = renderSwitchRow({ icon: '🌙', renderIcon: () => <Text>CUSTOM</Text> });

        expect(row.textContent).toBe('CUSTOMDark Mode');
      });
    });
  });
});
