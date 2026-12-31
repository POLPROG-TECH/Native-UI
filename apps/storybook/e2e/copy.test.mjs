import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { chromium } from 'playwright';
import { COPIED_EXAMPLES } from './shared/copiedExamples.mjs';
import {
  denyClipboardWrite,
  exampleOn,
  openDocs,
  readClipboard,
  selectControl,
} from './shared/docsPage.mjs';
import { LIBRARY_EXAMPLES, STATIC_STORYBOOK } from './shared/paths.mjs';
import { startStaticServer } from './shared/staticServer.mjs';

const BUTTON = COPIED_EXAMPLES.find(({ file }) => file === 'ButtonDanger');
const BUTTON_IMPORT = "import { Button } from '@polprog/native-ui';";

let browser;
let site;

before(async () => {
  site = await startStaticServer(STATIC_STORYBOOK);
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await site?.close();
});

function exampleFile(module) {
  return readFileSync(join(LIBRARY_EXAMPLES, module), 'utf8').trim();
}

function selectedText(field) {
  return field.evaluate((element) =>
    element.value.slice(element.selectionStart, element.selectionEnd),
  );
}

describe('Copy control of the docs pages', () => {
  COPIED_EXAMPLES.forEach(({ file, module, docsId, storyId }) => {
    describe(`GIVEN the docs page that shows ${file}`, () => {
      describe('WHEN the code is copied', () => {
        it('THEN the clipboard holds the visible code, which is the whole example file', async () => {
          const page = await openDocs(browser, site.url, docsId);
          const example = exampleOn(page, storyId);

          const copied = await example.copy();
          const visible = await example.visibleCode();

          assert.equal(copied.trim(), visible.trim());
          assert.equal(copied.trim(), exampleFile(module));
          await page.context().close();
        });
      });
    });
  });

  COPIED_EXAMPLES.filter(({ control }) => control).forEach((entry) => {
    describe(`GIVEN ${entry.file} was copied once`, () => {
      describe('WHEN a control is changed and the code is copied again', () => {
        it('THEN the visible and the copied code show the new variant', async () => {
          const page = await openDocs(browser, site.url, entry.docsId);
          const example = exampleOn(page, entry.storyId);
          const { prop, option, code } = entry.control;

          const first = await example.copy();
          await selectControl(page, entry.storyId, prop, option);
          await example.copyButton.waitFor();
          const second = await example.copy();
          const visible = await example.visibleCode();

          assert.ok(!first.includes(code));
          assert.ok(second.includes(code));
          assert.equal(second.trim(), visible.trim());
          await page.context().close();
        });
      });
    });
  });

  describe('GIVEN two variants on one page', () => {
    describe('WHEN they are copied one after the other', () => {
      it('THEN the clipboard follows the variant', async () => {
        const page = await openDocs(browser, site.url, 'components-pininput--docs');

        const playground = await exampleOn(page, 'components-pininput--playground').copy();
        const secure = await exampleOn(page, 'components-pininput--secure').copy();

        assert.match(playground, /export function PinInputPlayground/);
        assert.match(secure, /export function PinInputSecure/);
        await page.context().close();
      });
    });
  });
});

describe('Copy recovery', () => {
  describe('GIVEN the browser blocks the clipboard', () => {
    describe('WHEN the code of an example is copied from the keyboard', () => {
      it('THEN a dialog offers the same code, selected and ready for the shortcut', async () => {
        const page = await openDocs(browser, site.url, BUTTON.docsId);
        const example = exampleOn(page, BUTTON.storyId);
        const visible = await example.visibleCode();
        await denyClipboardWrite(page);

        await example.copyButton.press('Enter');

        const dialog = page.getByRole('dialog', { name: 'The browser blocked the clipboard' });
        const field = dialog.getByRole('textbox', { name: 'Code to copy' });
        await dialog.waitFor();
        assert.equal(await field.evaluate((element) => element === document.activeElement), true);
        assert.equal((await selectedText(field)).trim(), visible.trim());

        await page.keyboard.press('ControlOrMeta+C');
        assert.equal((await readClipboard(page)).trim(), visible.trim());
        await page.context().close();
      });
    });

    describe('WHEN the dialog is closed with Escape', () => {
      it('THEN the focus returns to the copy button', async () => {
        const page = await openDocs(browser, site.url, BUTTON.docsId);
        const { copyButton } = exampleOn(page, BUTTON.storyId);
        await denyClipboardWrite(page);
        await copyButton.press('Enter');
        await page.getByRole('dialog').waitFor();

        await page.keyboard.press('Escape');

        await page.getByRole('dialog').waitFor({ state: 'detached' });
        assert.match(await page.evaluate(() => document.activeElement.textContent), /Copy/);
        await page.context().close();
      });
    });

    describe('WHEN the import line in the header is copied', () => {
      it('THEN the dialog offers the import line', async () => {
        const page = await openDocs(browser, site.url, BUTTON.docsId);
        await denyClipboardWrite(page);

        await page.locator('.nui-docs-import button').click();

        const field = page.getByRole('dialog').getByRole('textbox');
        await field.waitFor();
        assert.equal(await selectedText(field), BUTTON_IMPORT);
        await page.context().close();
      });
    });
  });
});

describe('Import line of the docs header', () => {
  describe('GIVEN a page whose title is not an export', () => {
    describe('WHEN the import line is copied', () => {
      it('THEN it names the real exports', async () => {
        const page = await openDocs(browser, site.url, 'primitives-stack--docs');

        await page.locator('.nui-docs-import button').click();
        await page.getByText('Copied', { exact: true }).waitFor();

        assert.equal(
          await readClipboard(page),
          "import { HStack, VStack } from '@polprog/native-ui';",
        );
        await page.context().close();
      });
    });
  });
});
