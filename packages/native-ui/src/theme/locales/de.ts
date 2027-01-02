import { defaultLabels, type NativeUILabels } from '../labels';

/**
 * German (`de-DE`) translation of every string the library renders. Pass it
 * as `NativeUIConfig.labels`, together with `locale: 'de-DE'` for dates.
 * Countdown appends units straight to the number, so spelled-out units carry
 * their own leading space ("2 Std. 14 Min.").
 */
export const deLabels: NativeUILabels = {
  close: 'Schließen',
  cancel: 'Abbrechen',
  confirm: 'OK',
  clear: 'Löschen',
  clearSearch: 'Suche löschen',
  goBack: 'Zurück',
  loading: 'Inhalt wird geladen',
  loadingIndicator: 'Wird geladen',
  avatar: 'Avatar',
  requiredMarker: defaultLabels.requiredMarker,
  required: 'erforderlich',
  rangeSeparator: defaultLabels.rangeSeparator,
  selectPlaceholder: 'Auswählen...',
  rangeStart: 'Beginn',
  rangeEnd: 'Ende',
  cardHint: 'Für Details tippen',
  errorMessage: 'Etwas ist schiefgelaufen.',
  errorRetry: 'Erneut versuchen',
  dismiss: 'Ausblenden',
  increase: 'Erhöhen',
  decrease: 'Verringern',
  resizeSheet: 'Größe ändern',
  reorder: (row) => `${row} verschieben`,
  moveUp: 'Nach oben',
  moveDown: 'Nach unten',
  movedTo: (row, position, total) => `${row}, Position ${position} von ${total}`,
  search: 'Suchen',
  noResults: 'Keine Ergebnisse',
  selectedCount: (count) => `${count} ausgewählt`,
  selectionLimit: (max) => `Höchstens ${max} auswählbar`,
  numberInvalid: 'Zahl eingeben',
  numberTooSmall: (min) => `Mindestens ${min} eingeben`,
  numberTooLarge: (max) => `Höchstens ${max} eingeben`,
  numberTooPrecise: (digits) =>
    digits === 0 ? 'Ganze Zahl eingeben' : `Erlaubte Nachkommastellen: ${digits}`,
  pinProgress: (entered, total) => `${entered} von ${total} Ziffern eingegeben`,
  stepOf: (current, total) => `Schritt ${current} von ${total}`,
  countOverflow: defaultLabels.countOverflow,
  statValue: defaultLabels.statValue,
  countdownUnits: { hours: ' Std.', minutes: ' Min.', seconds: ' Sek.' },
};
