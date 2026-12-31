/**
 * The digit zero of each script; the other nine follow it. A regular expression
 * for all digits would be shorter, but Hermes does not support it everywhere.
 */
const ZERO_OF_SCRIPT = {
  arabic: 0x0660,
  persianAndUrdu: 0x06f0,
  nko: 0x07c0,
  devanagari: 0x0966,
  bengali: 0x09e6,
  gurmukhi: 0x0a66,
  gujarati: 0x0ae6,
  odia: 0x0b66,
  tamil: 0x0be6,
  telugu: 0x0c66,
  kannada: 0x0ce6,
  malayalam: 0x0d66,
  thai: 0x0e50,
  lao: 0x0ed0,
  tibetan: 0x0f20,
  myanmar: 0x1040,
  khmer: 0x17e0,
  mongolian: 0x1810,
  santali: 0x1c50,
  manipuri: 0xabf0,
  fullWidth: 0xff10,
  chakma: 0x11136,
  adlam: 0x1e950,
} as const;

const SCRIPT_ZEROS = Object.values(ZERO_OF_SCRIPT);
const DIGITS_PER_SCRIPT = 10;

function toAsciiDigit(character: string): string {
  const code = character.codePointAt(0) ?? 0;
  const zero = SCRIPT_ZEROS.find((first) => code >= first && code < first + DIGITS_PER_SCRIPT);

  return zero === undefined ? character : String(code - zero);
}

export function toAsciiDigits(text: string): string {
  return Array.from(text, toAsciiDigit).join('');
}
