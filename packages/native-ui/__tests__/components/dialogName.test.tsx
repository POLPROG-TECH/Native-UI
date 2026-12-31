import { fireEvent, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { Platform, Text } from 'react-native';
import { BottomSheet } from '../../src/components/BottomSheet';
import { InputPrompt } from '../../src/components/InputPrompt';
import { Modal } from '../../src/components/Modal';
import { Select } from '../../src/components/Select';
import { renderWithTheme } from '../test-utils';

const close = () => {};

const DIALOGS: [string, ReactElement][] = [
  [
    'Modal with a title',
    <Modal visible onClose={close} title="Files">
      <Text>Body</Text>
    </Modal>,
  ],
  [
    'Modal with a header',
    <Modal visible onClose={close}>
      <Modal.Header>
        <Text>Files</Text>
      </Modal.Header>
    </Modal>,
  ],
  [
    'BottomSheet with a header',
    <BottomSheet visible onClose={close}>
      <BottomSheet.Header>
        <Text>Files</Text>
      </BottomSheet.Header>
    </BottomSheet>,
  ],
  [
    'BottomSheet with its own name',
    <BottomSheet visible onClose={close} accessibilityLabel="Files">
      <Text>Body</Text>
    </BottomSheet>,
  ],
  ['InputPrompt', <InputPrompt visible title="Files" onSubmit={close} onCancel={close} />],
];

describe('names of dialogs in a browser', () => {
  afterEach(() => {
    Platform.OS = 'ios';
  });

  describe('GIVEN a dialog with a visible title or a name', () => {
    describe('WHEN it opens', () => {
      it.each(DIALOGS)('THEN %s is announced by it', (_name, dialog) => {
        Platform.OS = 'web';
        renderWithTheme(dialog);

        expect(screen.getByRole('dialog', { name: 'Files' })).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a dialog without a header and without a name', () => {
    describe('WHEN it opens', () => {
      it('THEN it does not point at a missing element', () => {
        Platform.OS = 'web';
        renderWithTheme(
          <BottomSheet visible onClose={close}>
            <Text>Body</Text>
          </BottomSheet>,
        );

        expect(screen.getByRole('dialog')).not.toHaveAttribute('aria-labelledby');
      });
    });
  });

  describe('GIVEN a Select', () => {
    describe('WHEN its options open', () => {
      it('THEN the sheet has the name of the field', () => {
        Platform.OS = 'web';
        renderWithTheme(
          <Select label="City" options={[{ value: 'a', label: 'A' }]} testID="city" />,
        );
        fireEvent.click(screen.getByRole('button', { name: /City/ }));

        expect(screen.getByRole('dialog', { name: 'City' })).toBeInTheDocument();
      });

      it('THEN without a label the sheet says what to do', () => {
        Platform.OS = 'web';
        renderWithTheme(<Select options={[{ value: 'a', label: 'A' }]} testID="city" />);
        fireEvent.click(screen.getByRole('button', { name: 'Select...' }));

        expect(screen.getByRole('dialog', { name: 'Select...' })).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a Modal', () => {
    describe('WHEN it opens', () => {
      it.each([
        [false, 'fade'],
        [true, 'none'],
      ])('THEN with reduceAnimations %s its animation is %s', (reduceAnimations, animation) => {
        renderWithTheme(
          <Modal visible onClose={close} title="Files">
            <Text>Body</Text>
          </Modal>,
          { config: { reduceAnimations } },
        );

        expect(screen.getByRole('dialog')).toHaveAttribute('data-animation', animation);
      });
    });
  });
});
