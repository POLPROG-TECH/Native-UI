import { I18nManager, Platform, Text } from 'react-native';
import { Button } from '../../src/components/Button';
import { IconButton } from '../../src/components/IconButton';
import { Popover, type PopoverProps } from '../../src/components/Popover';
import { frameOf, occupy, placeCard } from '../shared/placeCard';
import { layOut } from '../shared/layOut';
import {
  animatedStyleMock,
  captureTheme,
  fireEvent,
  renderWithTheme,
  screen,
  settledStyles,
  WITHOUT_MOTION,
} from '../test-utils';

const CARD = { width: 200, height: 100 };
const TRIGGER = { x: 100, y: 100, width: 80, height: 40 };

function FiltersPopover(props: Partial<PopoverProps>) {
  return (
    <Popover
      trigger={(trigger) => <Button title="Filters" {...trigger} />}
      testID="filters"
      {...props}
    >
      {props.children ?? <Text>Only paid</Text>}
    </Popover>
  );
}

function trigger() {
  return screen.getByRole('button', { name: 'Filters' });
}

function backdrop() {
  return screen.getByRole('button', { name: captureTheme().labels.close });
}

function card() {
  return screen.getByTestId('filters');
}

function openAt(place = TRIGGER, size = CARD) {
  fireEvent.click(trigger());
  placeCard({ testID: 'filters', trigger: place, card: size });
}

describe('Popover', () => {
  afterEach(() => {
    Platform.OS = 'ios';
    I18nManager.isRTL = false;
    document.dir = '';
  });

  describe('GIVEN a popover without a controlled state', () => {
    describe('WHEN nobody has opened it', () => {
      it('THEN there is no dialog and the button says that it is collapsed', () => {
        renderWithTheme(<FiltersPopover />);

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(trigger()).toHaveAttribute('aria-expanded', 'false');
      });
    });

    describe('WHEN its button is pressed', () => {
      it('THEN the content is shown and the button says that it is expanded', () => {
        const onVisibleChange = jest.fn();
        renderWithTheme(<FiltersPopover onVisibleChange={onVisibleChange} />);

        fireEvent.click(trigger());

        expect(screen.getByText('Only paid')).toBeInTheDocument();
        expect(trigger()).toHaveAttribute('aria-expanded', 'true');
        expect(onVisibleChange.mock.calls).toEqual([[true]]);
      });
    });

    describe('WHEN the user taps outside', () => {
      it('THEN it closes', () => {
        const onVisibleChange = jest.fn();
        renderWithTheme(<FiltersPopover onVisibleChange={onVisibleChange} />, WITHOUT_MOTION);
        openAt();

        fireEvent.click(backdrop());

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(onVisibleChange.mock.calls).toEqual([[true], [false]]);
      });
    });

    describe('WHEN a button inside calls close', () => {
      it('THEN it closes', () => {
        renderWithTheme(
          <FiltersPopover>{({ close }) => <Button title="Done" onPress={close} />}</FiltersPopover>,
          WITHOUT_MOTION,
        );
        openAt();

        fireEvent.click(screen.getByRole('button', { name: 'Done' }));

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a controlled popover', () => {
    describe('WHEN its button is pressed but the owner keeps it closed', () => {
      it('THEN it only asks', () => {
        const onVisibleChange = jest.fn();
        renderWithTheme(<FiltersPopover visible={false} onVisibleChange={onVisibleChange} />);

        fireEvent.click(trigger());

        expect(onVisibleChange).toHaveBeenCalledWith(true);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });

    describe('WHEN the owner opens it from the start', () => {
      it('THEN it is there and a tap outside only asks to close it', () => {
        const onVisibleChange = jest.fn();
        renderWithTheme(<FiltersPopover visible onVisibleChange={onVisibleChange} />);

        fireEvent.click(backdrop());

        expect(onVisibleChange).toHaveBeenCalledWith(false);
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN an open popover in a browser', () => {
    beforeEach(() => {
      Platform.OS = 'web';
    });

    describe('WHEN there is room below its button', () => {
      it('THEN the card lies centered under it and grows from the upper side', () => {
        renderWithTheme(<FiltersPopover />);

        openAt();

        expect(card()).toHaveStyle({ left: '40px', top: '146px', maxHeight: '658px' });
        expect(card().style.transformOrigin).toBe('100px top');
      });
    });

    describe('WHEN its button is at the bottom edge', () => {
      it('THEN the card lies above it and grows from the lower side', () => {
        renderWithTheme(<FiltersPopover />);

        openAt({ ...TRIGGER, y: 760 });

        expect(card()).toHaveStyle({ bottom: '58px' });
        expect(card().style.top).toBe('');
        expect(card().style.transformOrigin).toBe('100px bottom');
      });
    });

    describe('WHEN the page is right to left and the card is aligned with the start', () => {
      it('THEN the right sides line up', () => {
        document.dir = 'rtl';
        renderWithTheme(<FiltersPopover align="start" />);

        openAt({ ...TRIGGER, x: 250 });

        expect(card()).toHaveStyle({ left: '130px' });
      });
    });

    describe('WHEN the page behind scrolls', () => {
      it('THEN the card follows its button', () => {
        renderWithTheme(<FiltersPopover />);
        openAt();

        occupy(screen.getByTestId('filters-trigger'), { ...TRIGGER, y: 60 });
        fireEvent.scroll(document);

        expect(card()).toHaveStyle({ top: '106px' });
      });
    });

    describe('WHEN the window becomes lower', () => {
      it('THEN the card moves to the side with more room', () => {
        renderWithTheme(<FiltersPopover />);
        openAt({ ...TRIGGER, y: 400 });
        const frame = frameOf('filters');

        occupy(frame, { width: 375, height: 460 });
        layOut(frame, {});

        expect(card()).toHaveStyle({ bottom: '66px' });
      });
    });

    describe('WHEN it has no name of its own', () => {
      it('THEN the button names the dialog', () => {
        renderWithTheme(<FiltersPopover />);

        openAt();

        expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument();
        expect(trigger()).toHaveAttribute('aria-haspopup', 'dialog');
      });
    });

    describe('WHEN it has a name', () => {
      it('THEN the dialog has that name', () => {
        renderWithTheme(<FiltersPopover accessibilityLabel="Filter invoices" />);

        openAt();

        expect(screen.getByRole('dialog', { name: 'Filter invoices' })).toBeInTheDocument();
      });
    });

    describe('WHEN the user clicks outside with the right mouse button', () => {
      it('THEN it closes and the menu of the browser stays away', () => {
        renderWithTheme(<FiltersPopover />, WITHOUT_MOTION);
        openAt();

        const isBrowserMenuShown = fireEvent.contextMenu(backdrop());

        expect(isBrowserMenuShown).toBe(false);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });

    describe('WHEN it is opened from an IconButton', () => {
      it('THEN the button takes the same states', () => {
        renderWithTheme(
          <FiltersPopover
            trigger={(props) => <IconButton icon={null} accessibilityLabel="Filters" {...props} />}
          />,
        );

        openAt();

        expect(trigger()).toHaveAttribute('aria-expanded', 'true');
        expect(trigger()).toHaveAttribute('aria-haspopup', 'dialog');
      });
    });
  });

  describe('GIVEN a popover with an arrow', () => {
    beforeEach(() => {
      Platform.OS = 'web';
    });

    const arrow = () => card().querySelector('[aria-hidden="true"]');

    describe('WHEN the card is under the button', () => {
      it('THEN the arrow sticks out of the upper side and the card leaves room for it', () => {
        renderWithTheme(<FiltersPopover showArrow />);

        openAt();

        expect(arrow()).toHaveStyle({ top: `${-7 * Math.SQRT2}px` });
        expect(card()).toHaveStyle({ top: '156px' });
      });
    });

    describe('WHEN the card is above the button', () => {
      it('THEN the arrow sticks out of the lower side', () => {
        renderWithTheme(<FiltersPopover showArrow placement="top" />);

        openAt({ ...TRIGGER, y: 500 });

        expect(arrow()).toHaveStyle({ bottom: `${-7 * Math.SQRT2}px` });
      });
    });

    describe('WHEN the card has no place yet', () => {
      it('THEN there is no arrow', () => {
        renderWithTheme(<FiltersPopover showArrow />);

        fireEvent.click(trigger());

        expect(arrow()).toBeNull();
      });
    });
  });

  describe('GIVEN tokens and styles of the app', () => {
    describe('WHEN the theme has a backdrop color', () => {
      it('THEN the screen behind is tinted', () => {
        renderWithTheme(<FiltersPopover visible />, {
          config: {
            colorMode: 'light',
            components: {
              popover: { backdropColor: 'rgb(1, 2, 3)', backgroundColor: 'rgb(4, 5, 6)' },
            },
          },
        });

        expect(backdrop().firstElementChild).toHaveStyle({ backgroundColor: 'rgb(1, 2, 3)' });
        expect(card()).toHaveStyle({ backgroundColor: 'rgb(4, 5, 6)' });
      });
    });

    describe('WHEN the card may be wider than the window', () => {
      it('THEN the window sets the limit', () => {
        renderWithTheme(<FiltersPopover visible style={{ maxWidth: 900 }} />);

        expect(card()).toHaveStyle({ maxWidth: '359px' });
      });
    });

    describe('WHEN the app wants a lower card than the room allows', () => {
      it('THEN the card is as low as the app wants', () => {
        renderWithTheme(<FiltersPopover style={{ maxHeight: 120 }} />);
        openAt();

        expect(card()).toHaveStyle({ maxHeight: '120px' });
      });
    });

    describe('WHEN the width is a share of the window', () => {
      it('THEN it is kept', () => {
        renderWithTheme(<FiltersPopover visible style={{ maxWidth: '50%' }} />);

        expect(card()).toHaveStyle({ maxWidth: '50%' });
      });
    });
  });

  describe('GIVEN a user who wants less motion', () => {
    describe('WHEN the popover opens', () => {
      it('THEN the card is at its full size at once', () => {
        renderWithTheme(<FiltersPopover />, WITHOUT_MOTION);
        openAt();

        animatedStyleMock().mockClear();
        layOut(card(), { width: CARD.width + 1 });

        expect(settledStyles()).toContainEqual({ opacity: 1, transform: [{ scale: 1 }] });
      });
    });
  });
});
