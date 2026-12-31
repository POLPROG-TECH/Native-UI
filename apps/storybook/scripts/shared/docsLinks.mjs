const LINK_RE = /[?&]path=\/(docs|story)\/([\w-]+)/g;

/** `**Components / Button**` and `` `Patterns/Forms` ``: a page named by its sidebar path. */
const PAGE_NAME_RE =
  /(?:\*\*|`)((?:Components|Primitives|Tokens|Modules|Patterns|Guides|Project) ?\/ ?[^*`\n]+?)(?:\*\*|`)/g;

/** The list that closes a guide: `- **Theming** - ...`. */
const NEXT_READS_RE =
  /^## (?:What to read next|Co czytać dalej)\n([\s\S]*?)(?=^## |<\/Translated>|(?![\s\S]))/gm;
const NEXT_READ_NAMES_RE = /^- ((?:\*\*[^*]+\*\*(?:, )?)+)/gm;
const BOLD_RE = /\*\*([^*]+)\*\*/g;

function normalizeTitle(title) {
  return title.replace(/\s*\/\s*/g, '/').trim();
}

function matches(text, pattern) {
  return [...text.matchAll(pattern)].map((match) => match[1]);
}

function nextReads(text) {
  return matches(text, NEXT_READS_RE)
    .flatMap((list) => matches(list, NEXT_READ_NAMES_RE))
    .flatMap((names) => matches(names, BOLD_RE));
}

export function findBrokenReferences(text, { ids, titles }) {
  const links = [...text.matchAll(LINK_RE)]
    .map(([, view, id]) => ({ view, id }))
    .filter(({ id }) => !ids.has(id))
    .map(({ view, id }) => `/${view}/${id} does not exist`);
  const names = [...matches(text, PAGE_NAME_RE), ...nextReads(text)]
    .map(normalizeTitle)
    .filter((title) => !titles.has(title))
    .map((title) => `there is no page "${title}"`);

  return [...new Set([...links, ...names])];
}
