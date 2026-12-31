import { useState } from 'react';
import { Select, SELECT_STATUS, type SelectStatus } from '../../src/components/Select';
import { Button } from '../../src/components/Button';
import { fireEvent, renderWithTheme, screen } from './test-utils';

const OPTIONS = [
  { value: 'usd', label: 'USD' },
  { value: 'eur', label: 'EUR' },
];

const ROW_HEIGHT = 52;

function FailingPages({ onLoad }: { onLoad: () => void }) {
  const [status, setStatus] = useState<SelectStatus>(SELECT_STATUS.ready);

  const load = () => {
    onLoad();
    setStatus(SELECT_STATUS.loading);
  };

  return (
    <>
      <Select
        label="Currency"
        options={OPTIONS}
        status={status}
        onRetry={load}
        onEndReached={load}
        testID="currency"
      />
      <Button title="Fail" onPress={() => setStatus(SELECT_STATUS.failed)} />
    </>
  );
}

async function reportListHeight(height: number) {
  const list = screen.getByTestId('currency-sheet-list');
  const layout = { x: 0, y: 0, width: 300, height };

  await fireEvent(list, 'layout', { nativeEvent: { layout } });
  await fireEvent(list, 'contentSizeChange', layout.width, height);
}

describe('Select (real React Native renderer)', () => {
  describe('GIVEN an open Select inside its BottomSheet', () => {
    describe('WHEN the sheet container is inspected', () => {
      it('THEN screen readers are confined to the sheet holding the options', async () => {
        await renderWithTheme(<Select options={OPTIONS} label="Currency" testID="currency" />);
        await fireEvent.press(screen.getByRole('button', { name: 'Currency' }));

        const sheet = screen.getByTestId('currency-sheet');

        expect(sheet).toHaveProp('accessibilityViewIsModal', true);
        expect(screen.getByRole('radio', { name: 'EUR' })).toBeOnTheScreen();
      });
    });

    describe('WHEN the two-finger escape gesture is performed on the sheet', () => {
      it('THEN the sheet closes without calling onChange', async () => {
        const onChange = jest.fn();
        await renderWithTheme(
          <Select options={OPTIONS} label="Currency" onChange={onChange} testID="currency" />,
        );
        await fireEvent.press(screen.getByRole('button', { name: 'Currency' }));

        await fireEvent(screen.getByTestId('currency-sheet'), 'accessibilityEscape');

        expect(screen.queryByTestId('currency-sheet')).not.toBeOnTheScreen();
        expect(onChange).not.toHaveBeenCalled();
      });
    });

    describe('WHEN an option is pressed', () => {
      it('THEN onChange receives its value and the sheet closes', async () => {
        const onChange = jest.fn();
        await renderWithTheme(
          <Select options={OPTIONS} label="Currency" onChange={onChange} testID="currency" />,
        );
        await fireEvent.press(screen.getByRole('button', { name: 'Currency' }));

        await fireEvent.press(screen.getByRole('radio', { name: 'EUR' }));

        expect(onChange).toHaveBeenCalledWith('eur');
        expect(screen.queryByTestId('currency-sheet')).not.toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN pages of options that fail to load', () => {
    describe('WHEN the message below the list changes its length', () => {
      it('THEN the page is asked for once, and again only on Retry', async () => {
        const onLoad = jest.fn();

        await renderWithTheme(<FailingPages onLoad={onLoad} />);
        await fireEvent.press(screen.getByRole('button', { name: 'Currency' }));
        await reportListHeight(ROW_HEIGHT);

        expect(onLoad).toHaveBeenCalledTimes(1);

        await reportListHeight(ROW_HEIGHT * 2);
        await fireEvent.press(screen.getByRole('button', { name: 'Fail' }));
        await reportListHeight(ROW_HEIGHT * 3);
        await reportListHeight(ROW_HEIGHT * 2);

        expect(onLoad).toHaveBeenCalledTimes(1);

        await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));

        expect(onLoad).toHaveBeenCalledTimes(2);
      });
    });
  });

  describe('GIVEN a required Select with an error', () => {
    describe('WHEN a screen reader lands on the trigger', () => {
      it('THEN it hears the label, the requirement and the error, and the choice as the value', async () => {
        await renderWithTheme(
          <Select options={OPTIONS} label="Currency" value="eur" error="Not supported" required />,
        );

        const trigger = screen.getByRole('button', { name: 'Currency, required, Not supported' });

        expect(trigger).toHaveAccessibilityValue({ text: 'EUR' });
      });
    });
  });
});
