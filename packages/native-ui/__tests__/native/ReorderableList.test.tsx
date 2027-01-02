import { AccessibilityInfo } from 'react-native';
import { ListItem } from '../../src/components/ListItem';
import { ReorderableList } from '../../src/components/ReorderableList';
import { MOVE_ACTION } from '../../src/components/reorderableList/moveSteps';
import { fireEvent, renderWithTheme, screen } from './test-utils';

const ROW_HEIGHT = 50;
const NAMES = ['Daily', 'Savings', 'Travel'];

async function mount({ disabled = false } = {}) {
  const onReorder = jest.fn();

  await renderWithTheme(
    <ReorderableList
      data={NAMES}
      keyExtractor={(name) => name}
      itemLabel={(name) => name}
      renderItem={(name, { handle }) => <ListItem title={name} trailing={handle} />}
      onReorder={onReorder}
      disabled={disabled}
    />,
  );

  for (const row of screen.container.queryAll(({ props }) => props.role === 'listitem')) {
    await fireEvent(row, 'layout', { nativeEvent: { layout: { height: ROW_HEIGHT } } });
  }

  return { onReorder, handle: screen.getByRole('button', { name: 'Reorder Travel' }) };
}

describe('ReorderableList (real React Native renderer)', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN VoiceOver on a handle', () => {
    describe('WHEN the row is moved with an action', () => {
      it('THEN the new order is reported and the new place announced', async () => {
        const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
        const { onReorder, handle } = await mount();

        await fireEvent(handle, 'accessibilityAction', {
          nativeEvent: { actionName: MOVE_ACTION.up },
        });

        expect(onReorder).toHaveBeenCalledWith(['Daily', 'Travel', 'Savings'], { from: 2, to: 1 });
        expect(announce).toHaveBeenCalledWith('Travel, position 2 of 3');
      });
    });

    describe('WHEN its actions are listed', () => {
      it('THEN they have names in the language of the app', async () => {
        const { handle } = await mount();

        expect(handle.props.accessibilityActions).toEqual([
          { name: MOVE_ACTION.up, label: 'Move up' },
          { name: MOVE_ACTION.down, label: 'Move down' },
        ]);
      });
    });
  });

  describe('GIVEN a disabled list', () => {
    describe('WHEN its handle is read', () => {
      it('THEN it is announced as disabled and offers no actions', async () => {
        const { handle } = await mount({ disabled: true });

        expect(handle).toBeDisabled();
        expect(handle.props.accessibilityActions).toBeUndefined();
      });
    });
  });
});
