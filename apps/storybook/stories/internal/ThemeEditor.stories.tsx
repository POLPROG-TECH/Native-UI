import preview from '../../.storybook/preview';
import type { StoryObj } from '@storybook/react';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { convert, themes, ThemeProvider } from 'storybook/theming';
import { BRAND_CONTRAST, BRAND_LABEL, MOTION_PRESET } from '@polprog/native-ui';
import { DEFAULT_SETTINGS } from '../../docs/components/theme-editor/editorConfig';
import { EDITOR_COPY } from '../../docs/components/theme-editor/editorCopy';
import { ThemeEditor } from '../../docs/components/theme-editor/ThemeEditor';
import { codeOf } from '../../docs/components/theme-editor/themeOutput';
import { getDocsGlobals, setDocsGlobals } from '../../shared/docsGlobals';
import { DOCS_LANGUAGE } from '../../shared/languages';

const COPY = EDITOR_COPY.en;
const POLISH = EDITOR_COPY.pl;
const YELLOW = '#FACC15';
const YELLOW_FILL = 'rgb(250, 204, 21)';

type PlayContext = Parameters<NonNullable<StoryObj['play']>>[0];

const meta = preview.meta({
  title: 'Internal/Theme editor',
  component: ThemeEditor,
  tags: ['!dev', '!autodocs'],
  /* The code block of Storybook reads the theme of the docs page around it. */
  decorators: [
    (Story) => (
      <ThemeProvider theme={convert(themes.light)}>
        <Story />
      </ThemeProvider>
    ),
  ],
});

function hexFieldOf(canvasElement: HTMLElement) {
  return within(canvasElement).getByRole('textbox', { name: COPY.hexLabel });
}

function addMoneyButtons(canvasElement: HTMLElement) {
  return within(canvasElement).getAllByRole('button', { name: 'Add money' });
}

/** Storybook colors the code after the rest of the page is drawn. */
async function expectCode(canvasElement: HTMLElement, code: string) {
  await waitFor(() => expect(canvasElement).toHaveTextContent(code));
}

async function typeHex(canvasElement: HTMLElement, text: string) {
  const field = hexFieldOf(canvasElement);

  await userEvent.clear(field);
  await userEvent.type(field, text);
}

async function typedColors({ canvasElement, step }: PlayContext) {
  const canvas = within(canvasElement);

  await step('WHEN a color is typed without the hash', async () => {
    await typeHex(canvasElement, YELLOW.slice(1));

    await step('THEN the buttons of both modes and the code take it', async () => {
      await waitFor(() =>
        Promise.all(
          addMoneyButtons(canvasElement).map((button) =>
            expect(button).toHaveStyle({ backgroundColor: YELLOW_FILL }),
          ),
        ),
      );
      await expectCode(canvasElement, `brandTheme('${YELLOW}')`);
      await expect(canvas.getByText(COPY.exact)).toBeVisible();
    });
  });
  await step('WHEN the text stops being a color', async () => {
    await typeHex(canvasElement, 'yellow');

    await step('THEN the field says so and the last theme stays', async () => {
      await expect(hexFieldOf(canvasElement)).toBeInvalid();
      await expect(hexFieldOf(canvasElement)).toHaveAccessibleDescription(COPY.hexError);
      await expect(addMoneyButtons(canvasElement)[0]).toHaveStyle({ backgroundColor: YELLOW_FILL });
    });
  });
}

async function settingsChange({ canvasElement, step }: PlayContext) {
  const canvas = within(canvasElement);

  await step('WHEN white labels are asked for on a sample brand', async () => {
    await userEvent.click(canvas.getByRole('button', { name: COPY.samples.pink }));
    await userEvent.click(canvas.getByRole('radio', { name: COPY.labels.white }));

    await step('THEN the notice names the color that is used instead', async () => {
      await waitFor(() =>
        expect(canvas.getByText(/^Both modes fill the buttons with #[0-9A-F]{6}/)).toHaveAttribute(
          'role',
          'status',
        ),
      );
    });
  });
  await step('WHEN high contrast and other corners are chosen', async () => {
    await userEvent.click(canvas.getByRole('radio', { name: COPY.contrasts.high }));
    await fireEvent.input(canvas.getByRole('slider', { name: COPY.corners }), {
      target: { value: '0' },
    });

    await step('THEN every measured pair passes and the code has both settings', async () => {
      await expectCode(canvasElement, "contrast: 'high'");
      await expectCode(canvasElement, 'borderRadius: { xs: 0');
      await expect(canvas.queryByRole('img', { name: COPY.fails })).toBeNull();
    });
  });
  await step('WHEN the settings are reset', async () => {
    await userEvent.click(canvas.getByRole('button', { name: COPY.reset }));

    await step('THEN the first color is back', async () => {
      await expect(hexFieldOf(canvasElement)).toHaveValue(DEFAULT_SETTINGS.color);
    });
  });
}

export const Interactions = meta.story({
  play: async (context) => {
    await context.step('GIVEN the theme editor', async () => {
      await typedColors(context);
      await settingsChange(context);
    });
  },
});

export const CodeToCopy = meta.story({
  render: () => <p>Code checks run in the play function.</p>,
  play: async ({ step }) => {
    await step('GIVEN settings of the editor', async () => {
      await step('WHEN nothing but the color is chosen', async () => {
        await step('THEN the code is the short form', async () => {
          const code = codeOf({ ...DEFAULT_SETTINGS, color: YELLOW });

          await expect(code).toContain(`  ...brandTheme('${YELLOW}'),\n  colorMode: 'system',\n};`);
        });
      });
      await step('WHEN every setting differs from its default', async () => {
        await step('THEN each one is written once, on lines that fit', async () => {
          const code = codeOf({
            color: YELLOW,
            tint: 80,
            corners: 50,
            contrast: BRAND_CONTRAST.high,
            label: BRAND_LABEL.white,
            motion: MOTION_PRESET.lively,
          });

          await expect(code).toContain(
            "  ...brandTheme({\n    color: '#FACC15',\n    tint: 0.8,\n    contrast: 'high',\n    label: 'white',\n  }),",
          );
          await expect(code).toContain("  motion: 'lively',\n  borderRadius: { xs: 3, sm: 5,");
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
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('GIVEN the Locale global is Polish', async () => {
      await step('WHEN the editor opens', async () => {
        await step('THEN the settings and the preview are in Polish', async () => {
          await expect(canvas.getByRole('slider', { name: POLISH.tint })).toBeVisible();
          await expect(canvas.getAllByRole('button', { name: 'Dodaj środki' })).toHaveLength(2);
        });
      });
    });
  },
});
