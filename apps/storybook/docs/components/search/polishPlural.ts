export interface PolishNounForms {
  one: string;
  few: string;
  many: string;
}

const POLISH_PLURALS = new Intl.PluralRules('pl-PL');

/** `other` is for fractions, which a count never is, so it shares the form of `many`. */
export function polishNoun(count: number, forms: PolishNounForms): string {
  const byRule: Partial<Record<Intl.LDMLPluralRule, string>> = forms;

  return byRule[POLISH_PLURALS.select(count)] ?? forms.many;
}
