import { useState } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Platform, Text } from 'react-native';
import { BottomSheet } from '../../src/components/BottomSheet';
import { InputPrompt } from '../../src/components/InputPrompt';
import { Modal } from '../../src/components/Modal';
import { Select } from '../../src/components/Select';
import { MultiSelect } from '../../src/components/MultiSelect';
import { NativeUIProvider } from '../../src/theme';
import { animatedStyleMock, captureTheme, renderWithTheme, settledStyles } from '../test-utils';

const CURRENCIES = [
  { value: 'usd', label: 'USD' },
  { value: 'eur', label: 'EUR' },
];

function CurrencySelect() {
  const [currency, setCurrency] = useState('usd');

  return <Select label="Currency" options={CURRENCIES} value={currency} onChange={setCurrency} />;
}

/** The longest time a dialog waits for the window of Android. */
const WINDOW_WAIT_MS = 100;

interface DialogState {
  visible: boolean;
  content: string;
  reduceAnimations?: boolean;
}

describe('The way out of a BottomSheet', () => {
  const onClose = jest.fn();

  function dialog({ visible, content, reduceAnimations = false }: DialogState) {
    return (
      <NativeUIProvider config={{ colorMode: 'light', reduceAnimations }}>
        <BottomSheet visible={visible} onClose={onClose}>
          <Text>{content}</Text>
        </BottomSheet>
      </NativeUIProvider>
    );
  }

  beforeEach(() => {
    jest.useFakeTimers();
    onClose.mockClear();
  });

  afterEach(() => {
    jest.useRealTimers();
    Platform.OS = 'ios';
  });

  describe('GIVEN an open sheet on Android', () => {
    beforeEach(() => {
      Platform.OS = 'android';
    });

    describe('WHEN the app closes it and clears its content together', () => {
      it('THEN the old content leaves with it, and then it is gone', () => {
        const { exitDurationMs } = captureTheme().components.bottomSheet;
        const { rerender } = render(dialog({ visible: true, content: 'Jan Nowak' }));

        rerender(dialog({ visible: false, content: '' }));
        act(() => jest.advanceTimersByTime(exitDurationMs - 1));

        expect(screen.getByText('Jan Nowak')).toBeInTheDocument();

        act(() => jest.advanceTimersByTime(1));

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });

    describe('WHEN it is open, and when it leaves', () => {
      it('THEN it slides out below the screen while the backdrop fades', () => {
        animatedStyleMock().mockClear();
        const { rerender } = render(dialog({ visible: true, content: 'Jan Nowak' }));
        act(() => jest.advanceTimersByTime(WINDOW_WAIT_MS));

        expect(settledStyles()).toEqual(
          expect.arrayContaining([
            { opacity: 1, transform: [{ translateY: 0 }, { translateY: '0%' }] },
            { opacity: 1 },
          ]),
        );

        rerender(dialog({ visible: false, content: 'Jan Nowak' }));

        expect(settledStyles()).toEqual(
          expect.arrayContaining([
            { opacity: 0, transform: [{ translateY: 0 }, { translateY: '100%' }] },
            { opacity: 0 },
          ]),
        );
      });
    });

    describe('WHEN it opens again on its way out', () => {
      it('THEN it stays, with the new content', () => {
        const { exitDurationMs } = captureTheme().components.bottomSheet;
        const { rerender } = render(dialog({ visible: true, content: 'Jan Nowak' }));

        rerender(dialog({ visible: false, content: '' }));
        rerender(dialog({ visible: true, content: 'Zofia Żak' }));
        act(() => jest.advanceTimersByTime(exitDurationMs));

        expect(screen.getByText('Zofia Żak')).toBeInTheDocument();
      });
    });

    describe('WHEN the user asked for less motion and it closes', () => {
      it('THEN it is gone at once', () => {
        const { rerender } = render(
          dialog({ visible: true, content: 'Jan Nowak', reduceAnimations: true }),
        );

        rerender(dialog({ visible: false, content: 'Jan Nowak', reduceAnimations: true }));

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN an open sheet on iOS, which shows one dialog at a time', () => {
    describe('WHEN it closes', () => {
      it('THEN it is gone at once, so the next one can open', () => {
        const { rerender } = render(dialog({ visible: true, content: 'Jan Nowak' }));

        rerender(dialog({ visible: false, content: 'Jan Nowak' }));

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });
  });
});

describe('The way out of a MultiSelect', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    Platform.OS = 'android';
  });

  afterEach(() => {
    jest.useRealTimers();
    Platform.OS = 'ios';
  });

  describe('GIVEN a changed draft that the user cancelled', () => {
    describe('WHEN the sheet opens again before it left the screen', () => {
      it('THEN the draft starts from the saved value', () => {
        render(
          <NativeUIProvider config={{ colorMode: 'light' }}>
            <MultiSelect
              label="Skills"
              options={[{ value: 'swift', label: 'Swift' }]}
              value={[]}
              onChange={() => {}}
            />
          </NativeUIProvider>,
        );
        const open = () => fireEvent.click(screen.getByRole('button', { name: /^Skills/ }));

        open();
        fireEvent.click(screen.getByRole('checkbox'));

        expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'true');

        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
        open();

        expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'false');
      });
    });
  });
});

describe('The way out of a Select', () => {
  afterEach(() => {
    Platform.OS = 'ios';
  });

  describe('GIVEN an open list on Android', () => {
    describe('WHEN the user taps an option', () => {
      it('THEN that option is the marked one while the sheet leaves', () => {
        Platform.OS = 'android';
        renderWithTheme(<CurrencySelect />);
        fireEvent.click(screen.getByRole('button', { name: /^Currency/ }));

        fireEvent.click(screen.getByRole('radio', { name: 'EUR' }));

        const option = (name: string) => screen.getByRole('radio', { name });

        expect(option('EUR')).toHaveAttribute('aria-selected', 'true');
        expect(option('USD')).toHaveAttribute('aria-selected', 'false');
      });
    });
  });
});

describe('The motion of a Modal', () => {
  const modal = (visible: boolean) => (
    <NativeUIProvider config={{ colorMode: 'light' }}>
      <Modal visible={visible} onClose={() => {}}>
        <Text>Body</Text>
      </Modal>
    </NativeUIProvider>
  );

  beforeEach(() => {
    jest.useFakeTimers();
    animatedStyleMock().mockClear();
  });

  afterEach(() => {
    jest.useRealTimers();
    Platform.OS = 'ios';
  });

  describe.each(['web', 'android'] as const)('GIVEN an open Modal on %s', (os) => {
    beforeEach(() => {
      Platform.OS = os;
    });

    describe('WHEN it closes', () => {
      it('THEN it fades out by itself, and then it is gone', () => {
        const { exitDurationMs } = captureTheme().components.modal;
        const { rerender } = render(modal(true));
        act(() => jest.advanceTimersByTime(WINDOW_WAIT_MS));

        expect(screen.getByRole('dialog')).toHaveAttribute('data-animation', 'none');
        expect(settledStyles()).toContainEqual({ opacity: 1 });

        rerender(modal(false));

        expect(settledStyles()).toContainEqual({ opacity: 0 });

        act(() => jest.advanceTimersByTime(exitDurationMs - 1));

        expect(screen.getByRole('dialog')).toBeInTheDocument();

        act(() => jest.advanceTimersByTime(1));

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN an open Modal on iOS, whose window fades out by itself', () => {
    describe('WHEN it closes', () => {
      it('THEN nothing holds it back', () => {
        const { rerender } = render(modal(true));

        rerender(modal(false));

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN dialogs on Android, which first lays them out too high', () => {
    beforeEach(() => {
      Platform.OS = 'android';
    });

    describe.each([
      ['a Modal', modal(true)],
      [
        'an InputPrompt',
        <InputPrompt visible title="Rename" onSubmit={() => {}} onCancel={() => {}} />,
      ],
    ])('WHEN %s opens', (_name, dialog) => {
      it('THEN it stays out of sight, backdrop included, until the window has its size', () => {
        renderWithTheme(dialog);

        expect(settledStyles()).toContainEqual({ opacity: 0 });
        expect(settledStyles()).not.toContainEqual({ opacity: 1 });

        act(() => jest.advanceTimersByTime(WINDOW_WAIT_MS));

        expect(settledStyles()).toContainEqual({ opacity: 1 });
      });
    });
  });

  describe('GIVEN an open Modal', () => {
    describe('WHEN it has arrived', () => {
      it('THEN it has its full size and stands in its place', () => {
        render(modal(true));

        expect(settledStyles()).toContainEqual({ transform: [{ translateY: 0 }, { scale: 1 }] });
      });
    });
  });
});
