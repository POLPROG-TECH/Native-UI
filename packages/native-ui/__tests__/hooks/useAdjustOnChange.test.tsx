import { useEffect, useState } from 'react';
import { render } from '@testing-library/react';
import { useAdjustOnChange } from '../../src/hooks/useAdjustOnChange';

interface DraftProps {
  isOpen: boolean;
  onShown: (draft: string) => void;
}

function Draft({ isOpen, onShown }: DraftProps) {
  const [draft, setDraft] = useState('typed');

  useAdjustOnChange(isOpen, () => setDraft(''));
  useEffect(() => {
    onShown(draft);
  });

  return null;
}

describe('useAdjustOnChange', () => {
  describe('GIVEN a component that resets its draft when `isOpen` changes', () => {
    describe('WHEN it renders for the first time', () => {
      it('THEN nothing is reset, because nothing changed', () => {
        const onShown = jest.fn();

        render(<Draft isOpen onShown={onShown} />);

        expect(onShown.mock.calls).toEqual([['typed']]);
      });
    });

    describe('WHEN `isOpen` changes', () => {
      it('THEN the old draft never reaches the screen with the new value', () => {
        const onShown = jest.fn();
        const { rerender } = render(<Draft isOpen onShown={onShown} />);

        rerender(<Draft isOpen={false} onShown={onShown} />);

        expect(onShown.mock.calls).toEqual([['typed'], ['']]);
      });
    });
  });
});
