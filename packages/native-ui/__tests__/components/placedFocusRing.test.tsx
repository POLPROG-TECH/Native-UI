import type { ReactElement } from 'react';
import { fireEvent, screen } from '@testing-library/react';
import { ActionSheet } from '../../src/components/ActionSheet';
import { BottomSheet } from '../../src/components/BottomSheet';
import { Modal } from '../../src/components/Modal';
import { Stepper } from '../../src/components/Stepper';
import { Tabs } from '../../src/components/Tabs';
import { captureTheme, renderWithTheme } from '../test-utils';

const TABS = [
  { value: 'open', label: 'Open' },
  { value: 'closed', label: 'Closed' },
];

function focusOutline(ui: ReactElement, accessibleName: string) {
  renderWithTheme(ui);
  const target = screen.getByLabelText(accessibleName);
  fireEvent.focus(target);

  return target.style;
}

const CLIPPED: [string, ReactElement, string][] = [
  ['a scrolling tab row', <Tabs scrollable tabs={TABS} value="open" onChange={() => {}} />, 'Open'],
  [
    'a menu of an ActionSheet',
    <ActionSheet visible onClose={() => {}} actions={[{ label: 'Share', onPress: () => {} }]} />,
    'Share',
  ],
  [
    'the backdrop of a BottomSheet',
    <BottomSheet visible onClose={() => {}} children={null} />,
    'Close',
  ],
  ['the backdrop of a Modal', <Modal visible onClose={() => {}} children={null} />, 'Close'],
];

describe('Focus ring inside containers', () => {
  describe.each(CLIPPED)('GIVEN %s, which has no room outside', (_name, ui, accessibleName) => {
    describe('WHEN an item takes the focus', () => {
      it('THEN the ring is drawn inside the item', () => {
        const { width } = captureTheme().components.focusRing;

        expect(focusOutline(ui, accessibleName).outlineOffset).toBe(`${-width}px`);
      });
    });
  });

  describe('GIVEN tabs of equal width, which nothing clips', () => {
    describe('WHEN a tab takes the focus', () => {
      it('THEN the ring stays outside the tab', () => {
        const { offset } = captureTheme().components.focusRing;
        const style = focusOutline(<Tabs tabs={TABS} value="open" onChange={() => {}} />, 'Open');

        expect(style.outlineOffset).toBe(`${offset}px`);
      });
    });
  });

  describe('GIVEN a Stepper with a rounded frame', () => {
    describe('WHEN a button takes the focus', () => {
      it('THEN the ring has the same corners as the frame', () => {
        const { radius } = captureTheme().components.stepper;
        const style = focusOutline(
          <Stepper accessibilityLabel="Guests" value={2} onChange={() => {}} />,
          'Decrease, Guests',
        );

        expect(style.borderRadius).toBe(`${radius}px`);
      });
    });
  });
});
