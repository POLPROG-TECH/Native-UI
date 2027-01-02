import { defaultLabels, type NativeUILabels } from '../labels';

/**
 * Spanish (`es-ES`) translation of every string the library renders. Pass it
 * as `NativeUIConfig.labels`, together with `locale: 'es-ES'` for dates.
 */
export const esLabels: NativeUILabels = {
  close: 'Cerrar',
  cancel: 'Cancelar',
  confirm: 'Aceptar',
  clear: 'Borrar',
  clearSearch: 'Borrar búsqueda',
  goBack: 'Volver',
  loading: 'Cargando contenido',
  loadingIndicator: 'Cargando',
  avatar: 'Avatar',
  requiredMarker: defaultLabels.requiredMarker,
  required: 'obligatorio',
  rangeSeparator: defaultLabels.rangeSeparator,
  selectPlaceholder: 'Seleccionar...',
  rangeStart: 'Inicio',
  rangeEnd: 'Fin',
  cardHint: 'Toca para ver los detalles',
  errorMessage: 'Algo salió mal.',
  errorRetry: 'Reintentar',
  dismiss: 'Descartar',
  increase: 'Aumentar',
  decrease: 'Disminuir',
  resizeSheet: 'Cambiar tamaño',
  reorder: (row) => `Reordenar ${row}`,
  moveUp: 'Subir',
  moveDown: 'Bajar',
  movedTo: (row, position, total) => `${row}, posición ${position} de ${total}`,
  search: 'Buscar',
  noResults: 'Sin resultados',
  selectedCount: (count) => `${count} seleccionados`,
  selectionLimit: (max) => `Elige hasta ${max}`,
  numberInvalid: 'Introduce un número',
  numberTooSmall: (min) => `Introduce ${min} o más`,
  numberTooLarge: (max) => `Introduce ${max} o menos`,
  numberTooPrecise: (digits) =>
    digits === 0 ? 'Introduce un número entero' : `Decimales permitidos: ${digits}`,
  pinProgress: (entered, total) => `${entered} de ${total} dígitos introducidos`,
  stepOf: (current, total) => `Paso ${current} de ${total}`,
  countOverflow: defaultLabels.countOverflow,
  statValue: defaultLabels.statValue,
  countdownUnits: defaultLabels.countdownUnits,
};
