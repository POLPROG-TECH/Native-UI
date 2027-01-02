import { StyleSheet } from 'react-native';
import { MarqueeText, type MarqueeTextProps } from '../../src/primitives/MarqueeText';
import { defined } from '../shared/defined';
import { createLayoutEvent } from '../shared/events';
import { fireEvent, renderWithTheme, screen } from './test-utils';

const TITLE = 'Now playing: Track 7';
const CONTAINER_WIDTH = 100;

async function layOutMarquee(textWidth: number, props: Omit<MarqueeTextProps, 'text'> = {}) {
  await renderWithTheme(<MarqueeText text={TITLE} testID="marquee" {...props} />);
  const [measuringCopy] = screen.getAllByText(TITLE, { includeHiddenElements: true });

  await fireEvent(screen.getByTestId('marquee'), 'layout', createLayoutEvent(CONTAINER_WIDTH));
  await fireEvent(defined(measuringCopy, 'hidden copy'), 'layout', createLayoutEvent(textWidth));

  return screen.getByText(TITLE);
}

describe('MarqueeText (real React Native renderer)', () => {
  describe('GIVEN a marquee with its own accessible name', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN it is one text element with that name', async () => {
        await renderWithTheme(<MarqueeText text={TITLE} accessibilityLabel="Track 7 is playing" />);

        expect(screen.getByRole('text', { name: 'Track 7 is playing' })).toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN a marquee in a container of 100 points', () => {
    describe('WHEN the text is 200 points wide', () => {
      it('THEN the visible text has its full width and a point to spare, so nothing is cut', async () => {
        expect(await layOutMarquee(200)).toHaveStyle({ width: 201, maxWidth: 201 });
      });

      it('THEN it stays still when the caller tolerates that much overflow', async () => {
        const { style } = (await layOutMarquee(200, { overflowTolerance: 100 })).props;

        expect(StyleSheet.flatten(style)).not.toHaveProperty('width');
      });
    });

    describe('WHEN the text is 80 points wide', () => {
      it('THEN it is plain text without a width of its own', async () => {
        const { style } = (await layOutMarquee(80)).props;

        expect(StyleSheet.flatten(style)).not.toHaveProperty('width');
      });
    });
  });
});
