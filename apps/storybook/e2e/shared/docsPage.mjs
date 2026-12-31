const CLIPBOARD_PERMISSIONS = ['clipboard-read', 'clipboard-write'];

export const COPY_CODE = 'Copy code';
const SHOW_CODE = 'Show code';

/** Storybook shows the empty block first and fills it a moment later. */
const ANY_TEXT = /\S/;

/** A browser context of its own, so tests never share a clipboard permission. */
export async function openDocs(browser, baseUrl, docsId) {
  const context = await browser.newContext();

  await context.grantPermissions(CLIPBOARD_PERMISSIONS, { origin: baseUrl });

  const page = await context.newPage();

  await page.goto(`${baseUrl}/iframe.html?viewMode=docs&id=${docsId}`);
  await page.locator('.sbdocs-preview-actions').first().waitFor();

  return page;
}

export async function denyClipboardWrite(page) {
  const session = await page.context().newCDPSession(page);
  const { targetInfo } = await session.send('Target.getTargetInfo');

  await session.send('Browser.setPermission', {
    browserContextId: targetInfo.browserContextId,
    origin: new URL(page.url()).origin,
    permission: { name: 'clipboard-write' },
    setting: 'denied',
  });
}

export function exampleOn(page, storyId) {
  const anchor = page.locator(`[id="anchor--${storyId}"], [id="anchor--primary--${storyId}"]`);

  return {
    copyButton: anchor.getByRole('button', { name: COPY_CODE }),
    async visibleCode() {
      const toggle = anchor.getByRole('switch', { name: SHOW_CODE });

      if (await toggle.isVisible()) {
        await toggle.click();
      }

      return anchor.locator('.sbdocs-preview pre').filter({ hasText: ANY_TEXT }).innerText();
    },
    async copy() {
      await anchor.getByRole('button', { name: COPY_CODE }).click();
      await anchor.getByRole('button', { name: 'Copied!' }).waitFor();

      return readClipboard(page);
    },
  };
}

export function readClipboard(page) {
  return page.evaluate(() => navigator.clipboard.readText());
}

export async function selectControl(page, storyId, prop, option) {
  await page.locator(`select[id$="${storyId}-${prop}"]`).selectOption(option);
}
