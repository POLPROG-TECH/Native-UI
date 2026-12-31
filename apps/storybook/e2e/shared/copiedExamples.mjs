const EXAMPLE_CODE = '4821';
const EXAMPLE_PASSWORD = 'correct horse';

async function typeCode(page, label) {
  await page.getByLabel(label).click();
  await page.keyboard.type(EXAMPLE_CODE);
}

export const COPIED_EXAMPLES = [
  {
    file: 'PinInputPlayground',
    module: 'PinInput/Playground.tsx',
    docsId: 'components-pininput--docs',
    storyId: 'components-pininput--playground',
    act: (page) => typeCode(page, 'Verification code'),
    outcome: 'Code complete',
  },
  {
    file: 'PinInputSecure',
    module: 'PinInput/Secure.tsx',
    docsId: 'components-pininput--docs',
    storyId: 'components-pininput--secure',
    act: (page) => typeCode(page, 'PIN'),
    outcome: 'PIN complete',
    /** The digits of a masked code must not reach the screen. */
    neverShown: [...EXAMPLE_CODE],
  },
  {
    file: 'ButtonDanger',
    module: 'Button/Playground.tsx',
    docsId: 'components-button--docs',
    storyId: 'components-button--playground',
    control: { prop: 'variant', option: 'danger', code: 'variant="danger"' },
    act: (page) => page.getByRole('button', { name: 'Click Me' }).click(),
    outcome: 'Presses: 1',
  },
  {
    file: 'SelectPlayground',
    module: 'Select/Playground.tsx',
    docsId: 'components-select--docs',
    storyId: 'components-select--playground',
    act: async (page) => {
      await page.getByRole('button', { name: /Category/ }).click();
      await page.getByRole('radio', { name: /Transport/ }).click();
    },
    outcome: 'Transport',
  },
  {
    file: 'TabsPlayground',
    module: 'Tabs/Playground.tsx',
    docsId: 'components-tabs--docs',
    storyId: 'components-tabs--playground',
    act: (page) => page.getByRole('tab', { name: 'Completed' }).click(),
    outcome: 'Showing: done',
  },
  {
    file: 'FormStateWithZod',
    module: 'FormState/WithZod.tsx',
    docsId: 'modules-forms--docs',
    storyId: 'modules-forms--with-zod',
    act: async (page) => {
      await page.getByRole('textbox', { name: /^Email/ }).fill('ada@example.com');
      await page.getByLabel(/^Password/).fill(EXAMPLE_PASSWORD);
      await page.getByLabel(/^Repeat password/).fill(EXAMPLE_PASSWORD);
      await page.getByRole('button', { name: 'Register' }).click();
    },
    outcome: 'Registered: ada@example.com',
    neverShown: [EXAMPLE_PASSWORD],
  },
  {
    file: 'FormStateWithReactHookForm',
    module: 'FormState/WithReactHookForm.tsx',
    docsId: 'modules-forms--docs',
    storyId: 'modules-forms--with-react-hook-form',
    act: async (page) => {
      await page.getByRole('textbox', { name: /^Subject/ }).fill('Broken lamp');
      await page.getByRole('button', { name: 'Send' }).click();
    },
    outcome: 'Sent: Broken lamp',
  },
];
