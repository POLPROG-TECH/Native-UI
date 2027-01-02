import type { StoryObj } from '@storybook/react';
import { expect, fireEvent, waitFor, within } from 'storybook/test';
import { convert, themes, ThemeProvider } from 'storybook/theming';
import { MOTION_PRESET } from '@polprog/native-ui';
import preview from '../../.storybook/preview';
import { MOTION_COPY } from '../../docs/components/motion-editor/motionCopy';
import { MotionEditor } from '../../docs/components/motion-editor/MotionEditor';
import { motionCodeOf } from '../../docs/components/motion-editor/motionOutput';
import {
  DEFAULT_MOTION,
  settingsOfPreset,
} from '../../docs/components/motion-editor/motionSettings';
import { overshootPercent, springPosition } from '../../docs/components/motion-editor/springMath';
import { getDocsGlobals, setDocsGlobals } from '../../shared/docsGlobals';
import { DOCS_LANGUAGE } from '../../shared/languages';

const COPY = MOTION_COPY.en;
const POLISH = MOTION_COPY.pl;

type PlayContext = Parameters<NonNullable<StoryObj['play']>>[0];

const meta = preview.meta({
  title: 'Internal/Motion editor',
  component: MotionEditor,
  tags: ['!dev', '!autodocs'],
  /* The code block of Storybook reads the theme of the docs page around it. */
  decorators: [
    (Story) => (
      <ThemeProvider theme={convert(themes.light)}>
        <Story />
      </ThemeProvider>
    ),
  ],
  parameters: {
    layout: 'padded',
    chromatic: { disableSnapshot: true },
  },
});

/** Storybook colors the code after the rest of the page is drawn. */
async function expectCode(canvasElement: HTMLElement, code: string) {
  await waitFor(() => expect(canvasElement).toHaveTextContent(code));
}

const bounceName = (kind: string) => `${COPY.bounce}: ${kind}`;

async function slide(canvasElement: HTMLElement, name: string, value: number) {
  await fireEvent.input(within(canvasElement).getByRole('slider', { name }), {
    target: { value: String(value) },
  });
}

async function playsDemos({ canvas, step, userEvent }: PlayContext) {
  const done = () => canvas.getByRole('checkbox', { name: COPY.demo.done });

  await step('WHEN one kind is played', async () => {
    await userEvent.click(canvas.getByRole('button', { name: COPY.play(COPY.kinds.pop.title) }));

    await step('THEN only its components move on', async () => {
      await expect(done()).toBeChecked();
      await expect(canvas.getByRole('radio', { name: COPY.demo.periods[0] })).toBeChecked();
    });
  });
  await step('WHEN everything is played', async () => {
    await userEvent.click(canvas.getByRole('button', { name: COPY.playAll }));

    await step('THEN the components of every kind move on', async () => {
      await expect(done()).not.toBeChecked();
      await expect(canvas.getByRole('radio', { name: COPY.demo.periods[1] })).toBeChecked();
    });
  });
}

async function changesSettings({ canvas, canvasElement, step, userEvent }: PlayContext) {
  await step('WHEN a bounce and the speed are changed', async () => {
    await slide(canvasElement, bounceName(COPY.kinds.pop.title), 0.6);
    await slide(canvasElement, COPY.speed, 1.5);

    await step('THEN the code has both and the demo plays by itself', async () => {
      await expectCode(canvasElement, "preset: 'balanced', speed: 1.5, bounce: { pop: 0.6 }");
      await waitFor(() =>
        expect(canvas.getByRole('checkbox', { name: COPY.demo.done })).toBeChecked(),
      );
    });
  });
  await step('WHEN the page plays slower', async () => {
    await userEvent.click(canvas.getByRole('radio', { name: COPY.playbacks.slow }));

    await step('THEN the code and the measured time stay', async () => {
      await expectCode(canvasElement, 'speed: 1.5');
      await expect(canvas.getByRole('img', { name: /^Surface, 267 ms/ })).toBeVisible();
    });
  });
  await step('WHEN another character is chosen', async () => {
    await userEvent.click(canvas.getByRole('radio', { name: COPY.characters.calm }));

    await step('THEN every setting starts from it', async () => {
      await expectCode(canvasElement, "motion: 'calm'");
      await expect(canvas.getAllByText(new RegExp(COPY.softly))).toHaveLength(5);
    });
  });
}

export const Interactions = meta.story({
  play: async (context) => {
    await context.step('GIVEN the motion editor', async () => {
      await playsDemos(context);
      await changesSettings(context);
    });
  },
});

export const SurfacesOpenOnRequest = meta.story({
  play: async ({ canvas, canvasElement, step, userEvent }) => {
    const screen = within(canvasElement.ownerDocument.body);

    await step('GIVEN the motion editor', async () => {
      await step('WHEN the sheet is opened and closed', async () => {
        await userEvent.click(canvas.getByRole('button', { name: COPY.demo.openSheet }));

        const sheet = await screen.findByRole('dialog', { name: COPY.demo.surfaceTitle });

        await userEvent.click(within(sheet).getByText(COPY.demo.close));

        await step('THEN the page is free again', async () => {
          await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
        });
      });
      await step('WHEN a toast is asked for', async () => {
        await userEvent.click(canvas.getByRole('button', { name: COPY.demo.showToast }));

        await step('THEN it stands inside its card', async () => {
          await waitFor(() => expect(canvas.getByText(COPY.demo.toastText)).toBeVisible());
        });
      });
    });
  },
});

export const CodeToCopy = meta.story({
  render: () => <p>Code checks run in the play function.</p>,
  play: async ({ step }) => {
    const everywhere = { touch: 0.2, slide: 0.2, surface: 0.2, pop: 0.2, grow: 0.2 };

    await step('GIVEN settings of the editor', async () => {
      await step('WHEN nothing differs from a character', async () => {
        await step('THEN its name is enough', async () => {
          await expect(motionCodeOf(settingsOfPreset(MOTION_PRESET.lively))).toContain(
            "= {\n  motion: 'lively',\n};",
          );
        });
      });
      await step('WHEN every kind has the same bounce', async () => {
        await step('THEN one number stands for all', async () => {
          await expect(motionCodeOf({ ...DEFAULT_MOTION, bounce: everywhere })).toContain(
            "  motion: { preset: 'balanced', bounce: 0.2 },",
          );
        });
      });
      await step('WHEN the line would be too long', async () => {
        await step('THEN it is broken like Prettier does it', async () => {
          const bounce = { ...everywhere, touch: 0.1 };

          await expect(motionCodeOf({ ...DEFAULT_MOTION, speed: 1.25, bounce })).toContain(
            "  motion: {\n    preset: 'balanced',\n    speed: 1.25,\n    bounce: { touch: 0.1, surface: 0.2, pop: 0.2, grow: 0.2 },\n  },",
          );
        });
      });
    });
  },
});

export const CurveOfTheSpring = meta.story({
  render: () => <p>Curve checks run in the play function.</p>,
  play: async ({ step }) => {
    const highestOf = (bounce: number) =>
      Math.max(...Array.from({ length: 1000 }, (_, ms) => springPosition(ms, 300, bounce)));

    await step('GIVEN a spring of 300 ms', async () => {
      await step('WHEN it has no bounce', async () => {
        await step('THEN it never passes its end', async () => {
          await expect(highestOf(0)).toBeLessThanOrEqual(1);
          await expect(overshootPercent(0)).toBe(0);
          await expect(springPosition(300, 300, 0)).toBeGreaterThan(0.98);
        });
      });
      await step('WHEN it bounces', async () => {
        await step('THEN the drawn curve swings as far as the text says', async () => {
          await expect(springPosition(0, 300, 0.5)).toBe(0);
          await expect((highestOf(0.5) - 1) * 100).toBeCloseTo(overshootPercent(0.5), 0);
        });
      });
    });
  },
});

export const PolishCopy = meta.story({
  beforeEach: () => {
    const previous = getDocsGlobals();

    setDocsGlobals({ ...previous, locale: DOCS_LANGUAGE.pl });

    return () => setDocsGlobals(previous);
  },
  play: async ({ canvas, step }) => {
    await step('GIVEN the Locale global is Polish', async () => {
      await step('WHEN the editor opens', async () => {
        await step('THEN the settings and the components are in Polish', async () => {
          await expect(canvas.getByRole('slider', { name: POLISH.speed })).toBeVisible();
          await expect(canvas.getByRole('checkbox', { name: POLISH.demo.done })).toBeVisible();
        });
      });
    });
  },
});
