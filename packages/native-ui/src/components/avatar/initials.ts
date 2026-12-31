const MAX_INITIALS = 2;
const UNKNOWN_INITIALS = '?';

/** `charAt` would cut an emoji in half and drop the accent of a decomposed letter. */
function firstLetter(word: string): string {
  const [letter = ''] = Array.from(word.normalize('NFC').toUpperCase());

  return letter;
}

function initialsOf(name: string): string {
  return name.trim().split(/\s+/).slice(0, MAX_INITIALS).map(firstLetter).join('');
}

export function resolveInitials(initials: string | undefined, name: string | undefined): string {
  const explicit = Array.from((initials ?? '').trim().normalize('NFC').toUpperCase())
    .slice(0, MAX_INITIALS)
    .join('');

  return explicit || initialsOf(name ?? '') || UNKNOWN_INITIALS;
}
