import { useState } from 'react';
import { Platform } from 'react-native';
import { ActionSheet } from '../../src/components/ActionSheet';
import { MULTI_SELECT_COMMIT, MultiSelect } from '../../src/components/MultiSelect';
import { Select } from '../../src/components/Select';
import { fireEvent, renderWithTheme, screen } from '../test-utils';

const CURRENCIES = [
  { value: 'usd', label: 'USD' },
  { value: 'eur', label: 'EUR' },
];

function DeleteSheet({ onDelete }: { onDelete: () => void }) {
  const [isVisible, setVisible] = useState(true);

  return (
    <ActionSheet
      visible={isVisible}
      onClose={() => setVisible(false)}
      actions={[{ label: 'Delete', onPress: onDelete }]}
    />
  );
}

describe('A choice in a dialog on its way out', () => {
  afterEach(() => {
    Platform.OS = 'ios';
  });

  describe.each(['web', 'android'] as const)('GIVEN a dialog that leaves slowly on %s', (os) => {
    beforeEach(() => {
      Platform.OS = os;
    });

    describe('WHEN an action of an ActionSheet is pressed twice', () => {
      it('THEN it runs once', () => {
        const onDelete = jest.fn();
        renderWithTheme(<DeleteSheet onDelete={onDelete} />);
        const action = screen.getByRole('menuitem', { name: 'Delete' });

        fireEvent.click(action);
        fireEvent.click(action);

        expect(action).toBeInTheDocument();
        expect(onDelete).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN an option of a Select is pressed twice', () => {
      it('THEN the choice is reported once', () => {
        const onChange = jest.fn();
        renderWithTheme(<Select label="Currency" options={CURRENCIES} onChange={onChange} />);
        fireEvent.click(screen.getByRole('button', { name: /^Currency/ }));
        const option = screen.getByRole('radio', { name: 'EUR' });

        fireEvent.click(option);
        fireEvent.click(option);

        expect(option).toBeInTheDocument();
        expect(onChange.mock.calls).toEqual([['eur']]);
      });
    });

    describe('WHEN an option of a MultiSelect is pressed after the user has finished', () => {
      it('THEN the choice stays as it was', () => {
        const onChange = jest.fn();
        renderWithTheme(
          <MultiSelect
            label="Currencies"
            options={CURRENCIES}
            value={[]}
            commitOn={MULTI_SELECT_COMMIT.change}
            onChange={onChange}
          />,
        );
        fireEvent.click(screen.getByRole('button', { name: /^Currencies/ }));
        fireEvent.click(screen.getByRole('checkbox', { name: 'EUR' }));
        fireEvent.click(screen.getByRole('button', { name: 'OK' }));

        fireEvent.click(screen.getByRole('checkbox', { name: 'USD' }));

        expect(onChange.mock.calls).toEqual([[['eur']]]);
      });
    });
  });
});
