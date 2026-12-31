import { createRef, type ComponentRef } from 'react';
import type { TextInput } from 'react-native';
import { act, screen } from '@testing-library/react';
import { Input } from '../../src/components/Input';
import { TextArea } from '../../src/components/TextArea';
import { renderWithTheme } from '../test-utils';

describe('text field ref forwarding', () => {
  describe('GIVEN a ref passed to a text field', () => {
    describe('WHEN the app calls focus() and blur() on it', () => {
      it.each([
        ['Input', Input],
        ['TextArea', TextArea],
      ])('THEN the field gets the focus and loses it again (%s)', (_name, TextField) => {
        const ref = createRef<ComponentRef<typeof TextInput>>();
        renderWithTheme(<TextField ref={ref} label="Email" />);
        const field = screen.getByLabelText('Email');

        act(() => ref.current?.focus());
        expect(field).toHaveFocus();

        act(() => ref.current?.blur());
        expect(field).not.toHaveFocus();
      });
    });
  });
});
