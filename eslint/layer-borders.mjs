import path from 'node:path';

/**
 * A tool that looks for import cycles finds an upward import only once
 * something closes the circle.
 */
export const layerBorders = {
  meta: {
    type: 'problem',
    docs: { description: 'Forbid imports from a higher layer' },
    messages: { upward: "'{{own}}' must not import from '{{target}}', a layer above it." },
    schema: [
      {
        type: 'object',
        properties: {
          root: { type: 'string', description: 'Folder that holds the layers' },
          layers: { type: 'array', items: { type: 'string' }, description: 'Lowest layer first' },
        },
        required: ['root', 'layers'],
        additionalProperties: false,
      },
    ],
  },
  create({ filename, options: [{ root, layers }], report }) {
    const levelOf = (file) => layers.indexOf(path.relative(root, file).split(path.sep)[0]);
    const own = levelOf(filename);

    if (own === -1) {
      return {};
    }

    const checkImport = (node) => {
      const source = node.source?.value;

      if (!source?.startsWith('.')) {
        return;
      }

      const target = levelOf(path.resolve(path.dirname(filename), source));

      if (target > own) {
        report({ node, messageId: 'upward', data: { own: layers[own], target: layers[target] } });
      }
    };

    return {
      ImportDeclaration: checkImport,
      ExportNamedDeclaration: checkImport,
      ExportAllDeclaration: checkImport,
    };
  },
};
