import { screen } from '@testing-library/react';
import { ProgressBar, type ProgressBarProps } from '../../src/components/ProgressBar';
import { PROGRESS_BAR_COLOR } from '../../src/components/progressBar/types';
import {
  animatedStyleMock,
  captureTheme,
  evaluateAnimatedStyles,
  px,
  renderWithTheme,
} from '../test-utils';

function renderBar(props: ProgressBarProps = {}) {
  renderWithTheme(<ProgressBar testID="bar" {...props} />);

  return { track: screen.getByTestId('bar'), fill: screen.getByTestId('bar-fill') };
}

describe('ProgressBar', () => {
  beforeEach(evaluateAnimatedStyles);
  afterEach(() => {
    animatedStyleMock().mockImplementation(() => ({}));
  });

  describe('GIVEN a ProgressBar', () => {
    describe('WHEN its progress is drawn', () => {
      it.each([
        { props: { value: 0.5 }, width: '50%' },
        { props: { progress: 0.4 }, width: '40%' },
        { props: { value: 0.75, progress: 0.25 }, width: '75%' },
        { props: {}, width: '0%' },
        { props: { value: 2 }, width: '100%' },
        { props: { value: -0.5 }, width: '0%' },
      ])('THEN $width of the track is filled for $props', ({ props, width }) => {
        expect(renderBar(props).fill).toHaveStyle({ width });
      });
    });

    describe('WHEN its color is the name of a theme color', () => {
      it.each(Object.values(PROGRESS_BAR_COLOR))('THEN the fill has that color (%s)', (color) => {
        const { colors } = captureTheme();

        expect(renderBar({ value: 0.5, color }).fill).toHaveStyle({
          backgroundColor: colors[color],
        });
      });
    });

    describe('WHEN its color is any other color', () => {
      it('THEN the fill has exactly that color', () => {
        expect(renderBar({ value: 0.5, color: '#123456' }).fill).toHaveStyle({
          backgroundColor: '#123456',
        });
      });
    });

    describe('WHEN neither the color nor the height is set', () => {
      it('THEN an accent fill lies on a track with the height of the token', () => {
        const { colors, components } = captureTheme();
        const { height } = components.progressBar;

        const { fill, track } = renderBar({ value: 0.5 });

        expect(fill).toHaveStyle({ backgroundColor: colors.primary });
        expect(track).toHaveStyle({ backgroundColor: colors.controlTrack, height: px(height) });
      });
    });

    describe('WHEN its height is set', () => {
      it('THEN the track and the fill are pills of that height', () => {
        const { fill, track } = renderBar({ value: 0.5, height: 20 });

        expect(track).toHaveStyle({ height: '20px', borderRadius: '10px' });
        expect(fill).toHaveStyle({ height: '100%', borderRadius: '10px' });
      });
    });
  });
});
