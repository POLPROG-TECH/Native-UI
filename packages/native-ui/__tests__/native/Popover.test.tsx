import { Button } from '../../src/components/Button';
import { Popover } from '../../src/components/Popover';
import { Text } from '../../src/primitives/Text';
import { captureTheme, fireEvent, renderWithTheme, screen, userEvent } from './test-utils';

type Element = ReturnType<typeof screen.getByTestId>;

function dialogOf(element: Element): Element {
  return element.parent && element.type !== 'Modal' ? dialogOf(element.parent) : element;
}

async function openPopover() {
  const onVisibleChange = jest.fn();
  const user = userEvent.setup();
  await renderWithTheme(
    <Popover
      trigger={(props) => <Button title="Filters" {...props} />}
      onVisibleChange={onVisibleChange}
      testID="filters"
    >
      <Text>Only paid</Text>
    </Popover>,
  );

  await user.press(screen.getByRole('button', { name: 'Filters' }));

  return { onVisibleChange, user };
}

describe('Popover (real React Native renderer)', () => {
  describe('GIVEN an open popover', () => {
    describe('WHEN a screen reader looks at it', () => {
      it('THEN it stays inside the card and the button says that it is expanded', async () => {
        await openPopover();

        expect(screen.getByTestId('filters')).toHaveProp('accessibilityViewIsModal', true);
        expect(screen.getByRole('button', { name: 'Filters' })).toBeExpanded();
      });
    });

    describe('WHEN the escape gesture of VoiceOver is made', () => {
      it('THEN it closes', async () => {
        const { onVisibleChange } = await openPopover();

        await fireEvent(screen.getByTestId('filters'), 'accessibilityEscape');

        expect(onVisibleChange).toHaveBeenLastCalledWith(false);
        expect(screen.queryByText('Only paid')).not.toBeOnTheScreen();
      });
    });

    describe('WHEN the Back button is pressed', () => {
      it('THEN it closes', async () => {
        const { onVisibleChange } = await openPopover();

        await fireEvent(dialogOf(screen.getByTestId('filters')), 'requestClose');

        expect(onVisibleChange).toHaveBeenLastCalledWith(false);
      });
    });

    describe('WHEN the user taps outside', () => {
      it('THEN it closes', async () => {
        const { close } = (await captureTheme()).labels;
        const { user, onVisibleChange } = await openPopover();

        await user.press(screen.getByLabelText(close, { includeHiddenElements: true }));

        expect(onVisibleChange).toHaveBeenLastCalledWith(false);
      });
    });
  });
});
