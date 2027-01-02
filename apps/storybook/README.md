<p align="center">
  <img alt="native-ui" src="../../docs/assets/logo-full.svg" width="520">
</p>

<p align="center">
  <b>Documentation portal for <code>@polprog/native-ui</code> - powered by Storybook 10.</b>
</p>

---

# native-ui - Documentation Portal

Design system documentation for `@polprog/native-ui`, powered by Storybook.

## Architecture

```
Native-UI/
├── packages/
│   └── native-ui/               ← Published library (components, tokens, themes)
│       ├── src/                 ← Source code
│       └── stories/             ← Stories (colocated with library)
│           ├── tokens/
│           ├── primitives/
│           ├── components/
│           └── patterns/
└── apps/
    └── storybook/               ← Documentation host (NOT published)
        ├── .storybook/          ← Storybook runtime config, mocks, branding
        ├── docs/                ← MDX documentation pages
        └── storybook-static/    ← Built output
```

**Why this structure?**

- Stories stay close to the component source for maintainability
- The docs host is a separate app - keeps the published package clean
- Root workspace scripts make it easy to run from anywhere

## Quick Start

```bash
# From the repository root:
npm install
npm run storybook
# → http://localhost:6006

# Or from the docs app directly:
cd apps/storybook
npm run dev

# Build static docs for sharing:
npm run build-storybook
# → apps/storybook/storybook-static/
```

## Testing and add-ons

| Add-on                       | What it gives you                                                                                                                                                                                                                                  |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@storybook/addon-vitest`    | Every story runs as a Vitest test in headless Chromium: render, `play` function and an axe scan. Run `npm run test` here (or `npm run test:storybook` from the root), `npm run test:watch` while developing, or the testing widget in the sidebar. |
| `@storybook/addon-a11y`      | Axe panel per story. `parameters.a11y.test` is `'error'` project-wide; rule toggles live in `parameters.a11y.options.rules` (an object, so story overrides merge instead of replacing the defaults).                                               |
| `@chromatic-com/storybook`   | Visual Tests panel: run Chromatic snapshots and review diffs without leaving Storybook (sign in to Chromatic once).                                                                                                                                |
| `@storybook/addon-mcp`       | MCP server at `http://localhost:6006/mcp` while `npm run dev` runs, so AI agents can read component docs and run story tests. Connect Claude Code with `claude mcp add --transport http storybook http://localhost:6006/mcp`. Experimental.        |
| `storybook-addon-tag-badges` | Sidebar and toolbar badges from story tags: `new`, `deprecated`, `beta` (defaults) and `native-only` (behavior needs a device; the web preview shows a fallback).                                                                                  |

Tag a story file with `tags: ['new']` or `tags: ['native-only']` on its `meta` to show a badge.

## Theme runs, device frames and docs data

- **Appearance menu.** One toolbar menu holds every preview global (mode, variant, preset, device frame, font size, contrast, motion, locale). Globals are defined once in `.storybook/globals/definitions.ts`; the preview, the menu and the tests read that file.
- **Device frame.** Pick iPhone, Pixel or iPad to render any story inside a drawn device at the device's logical width (`shared/device/`, also used by the Introduction hero).
- **Light and dark everywhere.** Mode in the Appearance menu switches the manager, the Docs pages and the custom MDX pages as well as the stories; the default, System, follows the OS (`.storybook/schemeSync.ts`, `brand.ts`, `theme.ts`).
- **Language.** Locale passes translated library strings and a BCP 47 locale to `NativeUIProvider` (`.storybook/globals/libraryLocales.ts`), so Cancel, Close, placeholders, required markers, Countdown units and dates change in every story. The guides are written in English and Polish and follow the same setting.
- **Theme matrix.** `npm run test` runs the light project; `npm run test:themes` runs every project in `.storybook/globals/themeMatrix.ts` (light, dark, RTL, large text + high contrast, Lumen). CI runs one job per project, and Chromatic snapshots the same runs as modes, except Lumen.
- **Preview pictures.** `npm run build && npm run previews -- --out <directory>` screenshots one story per component and primitive from the built Storybook, cropped to what the story paints, at three device pixels per CSS pixel. The marketing site (native-ui.com) turns them into its component previews and share cards. Which story represents a component is decided in `scripts/shared/previewTargets.mjs`.
- **Copied examples.** A story renders a module from `stories/examples`, and its Copy control gives the text of the same file. `npm run examples:check` checks the pairs and their imports, `npm run typecheck:examples` compiles the files against the built library, and `npm run test:copy` presses Copy in the built Storybook and runs the result in a project outside this repository.
- **Guides.** `npm run docs:links` checks that links and page names in the MDX pages resolve.
- **Docs numbers.** `npm run stats` (run automatically before `dev`, `build` and the test scripts) writes `generated/stats.json` from the sources and the last Jest report (`npm run test:report -w @polprog/native-ui`). Without a report the pages print "n/a".
- **Published stats.** The same file is served at `/stats.json` next to the Storybook, and the marketing site reads it there. Its shape is a public contract defined in `scripts/shared/statsContract.mjs`: `schemaVersion`, `version`, `generatedAt`, the inventory counts, and `tests` / `coverage`, which are `null` when no Jest report was available. Consumers must handle `null` and check `schemaVersion`; bump it for any removed or renamed field.
- **Production usage.** `npm run scan-usage` scans the CostBoard and PhotoToPuzzle sources next to this repo and refreshes the committed `docs/data/production-usage.json`, shown as "Part of the UI kit of" on component pages.
- **Catalog.** `shared/componentCatalog.ts` puts every component into a group. The gallery, the sidebar and the tests read it, so a new component starts there.
- **Component pages.** `.storybook/docs/ComponentDocsPage.tsx` renders every autodocs page: status badges, production usage, copyable import, source link, primary story, props, do and don't cards, description, theme tokens and the remaining stories. The texts of the cards are in `docs/components/component-guides/`.
- **Polish descriptions.** The English description stays in the story, where MCP and the manifest read it. `docs/components-pl/<Name>.md` is its translation, and a test compares the headings and the names of props in both.
- **Theme tokens.** `.storybook/componentTokens/` reads the token types of the library while Storybook is built, with the comments next to them, and the page adds the values of the theme on screen. Nothing is listed by hand.
- **Editors.** Guides / Theme editor and Guides / Motion editor change the theme of live components and write the config to copy.
- **On your phone.** Component pages have a QR code that opens the same examples in `apps/example`. It is drawn in the browser. The address and the page of the published app are in `docs/components/phone/phoneApp.ts`.
- **Mocked network.** A story that sends requests takes `mockNetwork(...)` from `.storybook/msw/mockNetwork.ts` as its loader. Only such stories download Mock Service Worker.

## AI agents

`.storybook/main.ts` turns on `features.componentsManifest` (component and
docs manifests for agents) and the experimental `features.experimentalDocgenServer`
(props extracted on the server by React Component Meta and shared by MCP,
Docs and Controls). The MCP addon exposes its `dev`, `docs` and `test`
toolsets.

- **MCP:** run `npm run dev`, then point the agent at
  `http://localhost:6006/mcp`, for example
  `claude mcp add --transport http storybook http://localhost:6006/mcp` or
  `npx mcp-add --type http --url "http://localhost:6006/mcp" --scope project`.
  Tools: `docs-list`, `docs-show`, `docs-show-story`, `stories-preview`,
  `stories-changed`, `stories-find-by-component`,
  `get-storybook-story-instructions` and `test-run`.
- **CLI:** the same tools without MCP, from this folder:
  `npx storybook tools --help`, for example
  `npx storybook tools docs show --id components-button`. Docs and test tools
  run without a dev server; `stories preview` needs one.
- **Storybook skills:** `npx storybook skills` lists the built-in workflows
  (`stories`, `write-story`, `setup`); print one with
  `npx storybook skills <id>`.
- **Project skill:** `.claude/skills/native-ui/SKILL.md` at the repository
  root tells agents how to build UI with the library: provider setup,
  token-first styling, the `IconSlot` convention, accessibility and test
  structure.

With the docgen server on, the dev server answers 404 for
`/manifests/*.json`; read them through MCP or from a static build
(`storybook-static/manifests/`). Inspect generation errors at
`http://localhost:6006/manifests/components.html`.

## What's Inside

| Section               | Description                                                    |
| --------------------- | -------------------------------------------------------------- |
| **Introduction**      | Overview, design principles, quick start                       |
| **Getting Started**   | Installation, provider setup, imports                          |
| **Component gallery** | Every component live, grouped by what it is for                |
| **Guides**            | Theming, motion, both editors, accessibility, phone, migration |
| **Project**           | Dashboard, changelog, upgrading to 2.0                         |
| **Tokens**            | Token search, colors, typography, spacing, elevation           |
| **Primitives**        | Box, Stack, Text, Heading, Divider, PressableScale             |
| **Components**        | Every component with interactive controls                      |
| **Modules**           | Optional features with their own import: forms                 |
| **Patterns**          | Forms, settings, dialogs, loading states                       |
| **Product Examples**  | Whole flows: expenses, profile, settings, verification         |

A guide keeps its address when it moves in the sidebar: set `id` next to `title` in its `<Meta>`.

## Sharing the Static Build

```bash
# Build once:
cd apps/storybook && npm run build

# Serve locally:
npx serve storybook-static -p 6006

# Deploy to any static host (Vercel, Netlify, GitHub Pages, S3)
```
