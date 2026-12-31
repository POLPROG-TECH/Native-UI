import ts from 'typescript';

/**
 * `{count && <Badge />}` renders `count` itself when it is `0`, and React
 * Native stops the app when a number stands outside of <Text>.
 */

const TEXT =
  ts.TypeFlags.StringLike |
  ts.TypeFlags.NumberLike |
  ts.TypeFlags.BigIntLike |
  ts.TypeFlags.Any |
  ts.TypeFlags.Unknown;

const JSX_NODES = new Set(['JSXElement', 'JSXFragment']);

function canBeFalsyText(type) {
  const isTruthyLiteral = type.isLiteral() && Boolean(type.value);

  return (type.flags & TEXT) !== 0 && !isTruthyLiteral;
}

function isRendered({ parent, right }) {
  const isChild = parent.type === 'JSXExpressionContainer' && parent.parent.type !== 'JSXAttribute';

  return isChild || JSX_NODES.has(right.type);
}

export const noLeakedRender = {
  meta: {
    type: 'problem',
    docs: { description: 'Forbid `&&` that can render an empty string or a zero' },
    messages: {
      leak: 'This renders the left side when it is an empty string or 0. Use `? … : null` or compare first.',
    },
    schema: [],
  },
  create(context) {
    const { getTypeAtLocation } = context.sourceCode.parserServices;

    return {
      'LogicalExpression[operator="&&"]'(node) {
        const type = getTypeAtLocation(node.left);
        const parts = type.isUnion() ? type.types : [type];

        if (isRendered(node) && parts.some(canBeFalsyText)) {
          context.report({ node, messageId: 'leak' });
        }
      },
    };
  },
};
