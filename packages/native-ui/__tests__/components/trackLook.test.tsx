import { ProgressBar } from '../../src/components/ProgressBar';
import { TRACK_LOOK, type TrackLook } from '../../src/tokens/components/track';
import { captureTheme, renderWithTheme, screen } from '../test-utils';

function renderBar(track: TrackLook) {
  renderWithTheme(<ProgressBar value={0.4} accessibilityLabel="Upload" testID="bar" />, {
    config: { colorMode: 'light', components: { progressBar: { track } } },
  });

  return screen.getByTestId('bar');
}

describe('The track of a ProgressBar', () => {
  describe('GIVEN a strong track', () => {
    describe('WHEN it is drawn', () => {
      it('THEN its color alone shows how far it goes', () => {
        const { controlTrack } = captureTheme().colors;
        const bar = renderBar(TRACK_LOOK.strong);

        expect(bar).toHaveStyle({ backgroundColor: controlTrack });
        expect(bar.children).toHaveLength(1);
      });
    });
  });

  describe('GIVEN a soft track', () => {
    describe('WHEN it is drawn', () => {
      it('THEN a dot in the color of the fill marks its end', () => {
        const { border, primary } = captureTheme().colors;
        const bar = renderBar(TRACK_LOOK.soft);

        expect(bar).toHaveStyle({ backgroundColor: border });
        expect(bar.children).toHaveLength(2);
        expect(bar.firstElementChild).toHaveStyle({ backgroundColor: primary });
      });
    });
  });
});
