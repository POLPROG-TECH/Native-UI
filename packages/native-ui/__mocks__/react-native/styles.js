const StyleSheet = {
  create: (styles) => styles,
  hairlineWidth: 0.5,
  flatten: (style) => {
    if (Array.isArray(style)) {
      return Object.assign({}, ...style.filter(Boolean));
    }

    return style || {};
  },
};

function flattenDeep(style) {
  if (Array.isArray(style)) {
    return Object.assign({}, ...style.map(flattenDeep));
  }

  return style && typeof style === 'object' ? { ...style } : {};
}

const AXIS_SHORTHANDS = [
  ['paddingHorizontal', 'paddingLeft', 'paddingRight'],
  ['paddingVertical', 'paddingTop', 'paddingBottom'],
  ['marginHorizontal', 'marginLeft', 'marginRight'],
  ['marginVertical', 'marginTop', 'marginBottom'],
];

function expandAxisShorthands(flat) {
  for (const [shorthand, start, end] of AXIS_SHORTHANDS) {
    if (flat[shorthand] === undefined) {
      continue;
    }

    flat[start] = flat[shorthand];
    flat[end] = flat[shorthand];
    delete flat[shorthand];
  }
}

function transformEntryToCss(entry) {
  return Object.entries(entry)
    .map(([fn, value]) =>
      typeof value === 'number' && fn.startsWith('translate')
        ? `${fn}(${value}px)`
        : `${fn}(${value})`,
    )
    .join(' ');
}

function flattenAndTranslate(style) {
  const flat = flattenDeep(style);
  expandAxisShorthands(flat);

  if (Array.isArray(flat.transform)) {
    flat.transform = flat.transform.map(transformEntryToCss).join(' ');
  }

  return flat;
}

module.exports = { StyleSheet, flattenAndTranslate };
