import { screen, within } from '@testing-library/react';
import { I18nManager } from 'react-native';
import { withRepeat, withTiming } from 'react-native-reanimated';
import {
  Skeleton,
  type SkeletonCardProps,
  type SkeletonProps,
} from '../../src/components/Skeleton';
import { NativeUIProvider } from '../../src/theme';
import { SKELETON_ANIMATION } from '../../src/tokens/components/controls';
import type { NativeUIConfig } from '../../src/theme/types';
import {
  animatedStyleMock,
  captureTheme,
  evaluateAnimatedStyles,
  px,
  renderWithTheme,
} from '../test-utils';

const BLOCK = 'block';

const PULSE = { components: { skeleton: { animation: SKELETON_ANIMATION.pulse } } } as const;

function renderPulsingBlock(config: NativeUIConfig) {
  const block = <Skeleton width={120} height={16} testID={BLOCK} />;
  const { rerender } = renderWithTheme(block, { config });

  rerender(
    <NativeUIProvider config={config}>
      <Skeleton width={120} height={16} testID={BLOCK} />
    </NativeUIProvider>,
  );

  return screen.getByTestId(BLOCK);
}

function renderBars(props: SkeletonCardProps) {
  renderWithTheme(<Skeleton.Card {...props} />);

  return Array.from(screen.getByRole('progressbar').children).filter(
    (bar): bar is HTMLElement => bar instanceof HTMLElement,
  );
}

describe('Skeleton', () => {
  describe('GIVEN a Skeleton with explicit width and height', () => {
    describe('WHEN the component is rendered', () => {
      const renderBlock = (props: Partial<SkeletonProps> = {}) => {
        renderWithTheme(<Skeleton width={120} height={16} testID={BLOCK} {...props} />);

        return screen.getByTestId(BLOCK);
      };

      it('THEN it is a bar of that size with the rounding of the token', () => {
        const { colors, components } = captureTheme();

        expect(renderBlock()).toHaveStyle({
          width: '120px',
          height: '16px',
          backgroundColor: colors.border,
          borderRadius: px(components.skeleton.radius),
        });
      });

      it('THEN its own border radius replaces the rounding of the token', () => {
        expect(renderBlock({ borderRadius: 40 })).toHaveStyle({ borderRadius: '40px' });
      });
    });
  });

  describe('GIVEN a phone that runs from right to left', () => {
    afterEach(() => {
      I18nManager.isRTL = false;
    });

    describe('WHEN a placeholder is drawn', () => {
      it('THEN its light starts at the left edge, where its way is counted from', () => {
        I18nManager.isRTL = true;
        renderWithTheme(<Skeleton width={120} height={16} testID={BLOCK} />);

        expect(screen.getByTestId(BLOCK).firstElementChild).toHaveStyle({ direction: 'ltr' });
      });
    });
  });

  describe('GIVEN a mounted Skeleton', () => {
    beforeEach(() => {
      evaluateAnimatedStyles();
      jest.mocked(withRepeat).mockClear();
      jest.mocked(withTiming).mockClear();
    });

    afterEach(() => {
      animatedStyleMock().mockImplementation(() => ({}));
    });

    describe('WHEN the theme asks for a pulse', () => {
      it('THEN it pulses back and forth between the two opacities without an end', () => {
        const { opacityTo, pulseDurationMs } = captureTheme().components.skeleton;

        const block = renderPulsingBlock({ colorMode: 'light', ...PULSE });

        expect(block).toHaveStyle({ opacity: opacityTo });
        expect(withTiming).toHaveBeenCalledWith(
          opacityTo,
          expect.objectContaining({ duration: pulseDurationMs }),
        );
        expect(withRepeat).toHaveBeenCalledWith(opacityTo, -1, true);
      });
    });

    describe('WHEN the theme reduces animations', () => {
      it('THEN it keeps one opacity', () => {
        const { reducedOpacity } = captureTheme().components.skeleton;

        const block = renderPulsingBlock({ colorMode: 'light', reduceAnimations: true });

        expect(block).toHaveStyle({ opacity: reducedOpacity });
        expect(withRepeat).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a Skeleton.Card', () => {
    describe('WHEN the number of lines is not set', () => {
      it('THEN a title bar stands above two lines of text', () => {
        const tokens = captureTheme().components.skeletonCard;

        const bars = renderBars({});

        expect(bars.map((bar) => [bar.style.width, bar.style.height])).toEqual([
          [tokens.titleWidth, px(tokens.titleHeight)],
          ['100%', px(tokens.lineHeight)],
          [tokens.lastLineWidth, px(tokens.lineHeight)],
        ]);
      });
    });

    describe('WHEN the number of lines is set', () => {
      it.each([1, 4])('THEN %d are drawn and only the last one is shorter', (lines) => {
        const { lastLineWidth } = captureTheme().components.skeletonCard;
        const fullLines = Array.from({ length: lines - 1 }, () => '100%');

        const [, ...body] = renderBars({ lines });

        expect(body.map((bar) => bar.style.width)).toEqual([...fullLines, lastLineWidth]);
      });

      it('THEN the title bar stands alone when there are none', () => {
        expect(renderBars({ lines: 0 })).toHaveLength(1);
      });
    });

    describe('WHEN it has an avatar', () => {
      it('THEN a circle stands beside the bars of a name and a subtitle', () => {
        const theme = captureTheme();
        const tokens = theme.components.skeletonCard;

        renderWithTheme(<Skeleton.Card withAvatar lines={0} />);

        const header = screen.getByRole('progressbar').firstElementChild;
        const [circle, texts] = Array.from(header?.children ?? []);
        const [name, subtitle] = Array.from(texts?.children ?? []);
        expect(header).toHaveStyle({ flexDirection: 'row' });
        expect(circle).toHaveStyle({
          width: px(tokens.avatarSize),
          height: px(tokens.avatarSize),
          borderRadius: px(theme.borderRadius.full),
        });
        expect(name).toHaveStyle({ width: String(tokens.avatarTitleWidth) });
        expect(subtitle).toHaveStyle({ width: String(tokens.avatarSubtitleWidth) });
      });
    });

    describe('WHEN a screen reader reaches it', () => {
      it.each([
        { props: {}, name: 'Loading content' },
        { props: { accessibilityLabel: 'Loading orders' }, name: 'Loading orders' },
      ])('THEN the whole card is one loading indicator named "$name"', ({ props, name }) => {
        renderWithTheme(<Skeleton.Card withAvatar {...props} />);

        const card = screen.getByRole('progressbar', { name });
        expect(within(card).queryByRole('progressbar')).not.toBeInTheDocument();
      });
    });
  });
});
