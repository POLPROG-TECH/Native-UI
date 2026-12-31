import { MultiSelect } from '../../src/components/MultiSelect';
import { Select } from '../../src/components/Select';
import { fireEvent, renderWithTheme, screen } from './test-utils';

const OPTION_COUNT = 1000;
const OPTIONS = Array.from({ length: OPTION_COUNT }, (_, index) => ({
  value: String(index),
  label: `Person ${index}`,
}));

describe('option list (real React Native renderer)', () => {
  describe('GIVEN 1000 options', () => {
    describe('WHEN the sheet opens', () => {
      it('THEN only a small part of the rows is rendered', async () => {
        await renderWithTheme(
          <MultiSelect label="People" options={OPTIONS} value={[]} onChange={() => {}} />,
        );
        await fireEvent.press(screen.getByRole('button', { name: 'People' }));

        expect(screen.getAllByRole('checkbox').length).toBeLessThan(OPTION_COUNT / 10);
      });
    });

    describe('WHEN an option far down the list is chosen', () => {
      it('THEN the sheet opens at it, with two options above', async () => {
        await renderWithTheme(<Select label="Person" options={OPTIONS} value="800" />);
        await fireEvent.press(screen.getByRole('button', { name: 'Person' }));

        const rows = screen.getAllByRole('radio');

        expect(rows[0]).toHaveAccessibleName('Person 798');
        expect(screen.getByRole('radio', { name: 'Person 800' })).toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN an open list with the keyboard up', () => {
    describe('WHEN its scroll settings are inspected', () => {
      it('THEN a tap on an option is not spent on closing the keyboard', async () => {
        await renderWithTheme(
          <Select label="Person" options={OPTIONS} searchable testID="person" />,
        );
        await fireEvent.press(screen.getByRole('button', { name: 'Person' }));

        const list = screen.getByTestId('person-sheet-list');

        expect(list).toHaveProp('keyboardShouldPersistTaps', 'handled');
      });
    });
  });

  describe('GIVEN a chosen checkbox row', () => {
    describe('WHEN a screen reader lands on it', () => {
      it('THEN it is announced as checked', async () => {
        await renderWithTheme(
          <MultiSelect label="People" options={OPTIONS} value={['1']} onChange={() => {}} />,
        );
        await fireEvent.press(screen.getByRole('button', { name: 'People' }));

        expect(screen.getByRole('checkbox', { name: 'Person 1' })).toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'Person 2' })).not.toBeChecked();
      });
    });
  });
});
