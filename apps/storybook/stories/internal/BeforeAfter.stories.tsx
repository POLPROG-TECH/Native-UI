import preview from '../../.storybook/preview';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { BeforeAfter } from '../../docs/components/before-after/BeforeAfter';
import { BEFORE_AFTER_COPY } from '../../docs/components/before-after/clipCopy';
import { CLIP_ID, CLIPS, LEAD_CLIP } from '../../docs/components/before-after/clipList';
import { PLAYBACK_RATE, rateLabel } from '../../docs/components/before-after/playbackRate';

const COPY = BEFORE_AFTER_COPY.en;
const SHOWN = [LEAD_CLIP, ...CLIPS];

const meta = preview.meta({
  title: 'Internal/Before and after',
  component: BeforeAfter,
  tags: ['!dev', '!autodocs'],
});

function videosOf(canvasElement: HTMLElement) {
  return [...canvasElement.querySelectorAll('video')];
}

export const AllClips = meta.story({
  play: async ({ canvasElement }) => {
    await expect(SHOWN.map(({ id }) => id).sort()).toEqual(Object.values(CLIP_ID).sort());
    await expect(videosOf(canvasElement)).toHaveLength(SHOWN.length);
  },
});

export const LiveComponents = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const links = canvas.getAllByRole('link', { name: new RegExp(`^${COPY.tryIt}: `) });

    await expect(links.map((link) => link.getAttribute('href'))).toEqual(
      SHOWN.map(({ story }) => story),
    );
  },
});

export const PauseAndSpeed = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const full = canvas.getByRole('button', { name: rateLabel(PLAYBACK_RATE.full, 'en') });
    const slow = canvas.getByRole('button', { name: rateLabel(PLAYBACK_RATE.tenth, 'en') });

    await expect(full).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(slow);
    await expect(slow).toHaveAttribute('aria-pressed', 'true');
    await expect(full).toHaveAttribute('aria-pressed', 'false');
    await expect(
      videosOf(canvasElement).every((video) => video.playbackRate === PLAYBACK_RATE.tenth),
    ).toBe(true);

    const toggle = canvas.getByRole('button', { name: /^(Play|Pause)$/ });

    if (toggle.textContent === COPY.play) {
      await userEvent.click(toggle);
    }

    await userEvent.click(canvas.getByRole('button', { name: COPY.pause }));
    await waitFor(() => expect(videosOf(canvasElement).every((video) => video.paused)).toBe(true));
    await expect(canvas.getByRole('button', { name: COPY.play })).toBeVisible();
  },
});
