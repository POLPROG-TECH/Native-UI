const FRAGMENT = 'fragment';

const TS_BLOCK_RE = /^([ \t]*)```(tsx?)([^\n]*)\n([\s\S]*?)^\1```[ \t]*$/gm;

/** An import or an export makes the file a module, so two examples never share names. */
const MODULE_RE = /^\s*(import|export)\b/m;

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

export function extractExamples(text) {
  return [...text.matchAll(TS_BLOCK_RE)].map((match) => ({
    line: lineOf(text, match.index) + 1,
    extension: match[2],
    fragment: match[3].trim().split(/\s+/).includes(FRAGMENT),
    code: match[4],
  }));
}

export function toModule(code) {
  return MODULE_RE.test(code) ? code : `${code}\nexport {};\n`;
}
