import { useLayoutEffect } from 'react';
import { render } from '@testing-library/react';
import { useLatestRef } from '../../src/hooks/useLatestRef';

interface HandlerProps {
  value: string;
  onTouch: (seen: string) => void;
}

function Handler({ value, onTouch }: HandlerProps) {
  const latest = useLatestRef(value);

  useLayoutEffect(() => onTouch(latest.current));

  return null;
}

describe('useLatestRef', () => {
  describe('GIVEN a handler that reads the newest value from the ref', () => {
    describe('WHEN a touch comes right after the render with a new value', () => {
      it('THEN the handler already sees that value', () => {
        const onTouch = jest.fn();
        const { rerender } = render(<Handler value="first" onTouch={onTouch} />);

        rerender(<Handler value="second" onTouch={onTouch} />);

        expect(onTouch.mock.calls).toEqual([['first'], ['second']]);
      });
    });
  });
});
