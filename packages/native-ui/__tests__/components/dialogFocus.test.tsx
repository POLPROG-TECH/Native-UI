import { useState } from 'react';
import { Platform } from 'react-native';
import { ActionSheet } from '../../src/components/ActionSheet';
import { Button } from '../../src/components/Button';
import { Menu } from '../../src/components/Menu';
import { Modal } from '../../src/components/Modal';
import { act, fireEvent, renderWithTheme, screen, WITHOUT_MOTION } from '../test-utils';

const LONG_MS = 1000;

interface ConfirmProps {
  isVisible: boolean;
  onClose: () => void;
}

function Confirm({ isVisible, onClose }: ConfirmProps) {
  return (
    <Modal visible={isVisible} onClose={onClose}>
      <Button title="Keep" onPress={onClose} />
    </Modal>
  );
}

function MenuThenModal() {
  const [isAsking, setAsking] = useState(false);

  return (
    <>
      <Menu
        items={[{ id: 'delete', label: 'Delete', onPress: () => setAsking(true) }]}
        trigger={(trigger) => <Button title="Actions" {...trigger} />}
      />
      <Confirm isVisible={isAsking} onClose={() => setAsking(false)} />
    </>
  );
}

function SheetThenModal() {
  const [isChoosing, setChoosing] = useState(false);
  const [isAsking, setAsking] = useState(false);

  return (
    <>
      <Button title="Actions" onPress={() => setChoosing(true)} />
      <ActionSheet
        visible={isChoosing}
        onClose={() => setChoosing(false)}
        actions={[{ label: 'Delete', onPress: () => setAsking(true) }]}
      />
      <Confirm isVisible={isAsking} onClose={() => setAsking(false)} />
    </>
  );
}

/** jsdom gives the focus only to what has a place in the tab order. */
function focus(target: HTMLElement) {
  target.tabIndex = 0;
  act(() => target.focus());
}

function pressFocused(target: HTMLElement) {
  focus(target);
  fireEvent.click(target);
}

function wait() {
  act(() => jest.advanceTimersByTime(LONG_MS));
}

describe('The focus after dialogs in a browser', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    Platform.OS = 'web';
  });

  afterEach(() => {
    jest.useRealTimers();
    Platform.OS = 'ios';
  });

  describe.each([
    ['a Menu', <MenuThenModal />],
    ['an ActionSheet', <SheetThenModal />],
  ])('GIVEN %s whose action opens a Modal', (_name, screenOfApp) => {
    describe.each([
      ['with motion', {}],
      ['without motion', WITHOUT_MOTION],
    ])('WHEN both have closed %s', (_motion, options) => {
      it('THEN the focus is on the button that started it all', () => {
        renderWithTheme(screenOfApp, options);
        const trigger = screen.getByRole('button', { name: 'Actions' });

        pressFocused(trigger);
        pressFocused(screen.getByRole('menuitem', { name: 'Delete' }));
        focus(screen.getByRole('button', { name: 'Keep' }));
        wait();
        fireEvent.click(screen.getByRole('button', { name: 'Keep' }));
        wait();

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(trigger).toHaveFocus();
      });
    });
  });

  describe('GIVEN an open Modal', () => {
    describe('WHEN the user has moved the focus elsewhere by the time it is gone', () => {
      it('THEN the focus stays there', () => {
        renderWithTheme(
          <>
            <SheetThenModal />
            <Button title="Search" onPress={() => {}} />
          </>,
        );
        const search = screen.getByRole('button', { name: 'Search' });
        pressFocused(screen.getByRole('button', { name: 'Actions' }));
        pressFocused(screen.getByRole('menuitem', { name: 'Delete' }));

        fireEvent.click(screen.getByRole('button', { name: 'Keep' }));
        focus(search);
        wait();

        expect(search).toHaveFocus();
      });
    });
  });
});
