import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { chromium } from 'playwright';
import { createConsumerProject } from './shared/consumerProject.mjs';
import { COPIED_EXAMPLES } from './shared/copiedExamples.mjs';
import { exampleOn, openDocs, selectControl } from './shared/docsPage.mjs';
import { STATIC_STORYBOOK } from './shared/paths.mjs';
import { startStaticServer } from './shared/staticServer.mjs';

let browser;
let project;
let app;

async function copyFromStorybook(site, { docsId, storyId, control }) {
  const page = await openDocs(browser, site.url, docsId);

  if (control) {
    await selectControl(page, storyId, control.prop, control.option);
  }

  const code = await exampleOn(page, storyId).copy();

  await page.context().close();

  return code;
}

async function copyAllExamples() {
  const site = await startStaticServer(STATIC_STORYBOOK);

  try {
    for (const example of COPIED_EXAMPLES) {
      project.writeExample(example.file, await copyFromStorybook(site, example));
    }
  } finally {
    await site.close();
  }
}

before(async () => {
  project = createConsumerProject();
  browser = await chromium.launch();
  await copyAllExamples();
  project.typeCheck();
  project.bundle();
  app = await startStaticServer(project.distFolder);
});

after(async () => {
  await browser?.close();
  await app?.close();
  project?.remove();
});

describe('Copied examples in a project outside the repository', () => {
  COPIED_EXAMPLES.forEach(({ file, act, outcome, neverShown = [] }) => {
    describe(`GIVEN ${file}, pasted as a file and bundled with the packed library`, () => {
      describe('WHEN its main action is performed', () => {
        it('THEN the outcome is visible and nothing fails', async () => {
          const page = await browser.newPage();
          const errors = [];
          page.on('pageerror', (error) => errors.push(error.message));
          await page.goto(`${app.url}/#${file}`);

          await act(page);
          await page.getByText(outcome).first().waitFor();
          const screenText = await page.locator('body').innerText();

          assert.deepEqual(errors, []);
          neverShown.forEach((text) => assert.ok(!screenText.includes(text)));
          await page.close();
        });
      });
    });
  });
});
