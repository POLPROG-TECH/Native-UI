/** Letters that Unicode does not split into a base letter and a mark. */
const BASE_LETTERS: Readonly<Record<string, string>> = {
  ł: 'l',
  đ: 'd',
  ø: 'o',
  ß: 'ss',
  æ: 'ae',
  œ: 'oe',
  ı: 'i',
};
const INSEPARABLE_LETTERS_RE = /[łđøßæœı]/g;
const COMBINING_MARKS_RE = /[\u0300-\u036f]/g;
const WHITESPACE_RE = /\s+/;

export function foldText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(COMBINING_MARKS_RE, '')
    .replace(INSEPARABLE_LETTERS_RE, (letter) => BASE_LETTERS[letter] ?? letter);
}

export function createTextMatcher(query: string): (text: string) => boolean {
  const words = foldText(query).split(WHITESPACE_RE).filter(Boolean);

  return (text) => {
    const folded = foldText(text);

    return words.every((word) => folded.includes(word));
  };
}
