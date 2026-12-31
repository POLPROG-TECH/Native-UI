const COMPARISONS = new Set(['===', '!==', '==', '!=']);

/** Their second argument names keys of another type, not values of a set. */
const KEY_SELECTING_TYPES = new Set(['Pick', 'Omit', 'Exclude', 'Extract']);

/** An empty string stands for "nothing entered" and needs no name. */
function isNamedValue(node) {
  return node?.type === 'Literal' && typeof node.value === 'string' && node.value !== '';
}

function isTypeofExpression(node) {
  return node.type === 'UnaryExpression' && node.operator === 'typeof';
}

function isStringLiteralType(node) {
  return node.type === 'TSLiteralType' && isNamedValue(node.literal);
}

function isKeySelection({ parent }) {
  const user = parent.type === 'TSTypeParameterInstantiation' ? parent.parent : null;
  const name = user?.typeName ?? user?.expression;

  return KEY_SELECTING_TYPES.has(name?.name);
}

export const namedVocabulary = {
  meta: {
    type: 'suggestion',
    docs: { description: 'Require a named constant for each closed set of string values' },
    messages: {
      comparison: "Compare with a named constant instead of the bare value '{{value}}'.",
      union: 'Derive this type from an `as const` object instead of listing the values here.',
    },
    schema: [],
  },
  create(context) {
    const reportComparison = (node) =>
      context.report({ node, messageId: 'comparison', data: { value: node.value } });

    return {
      BinaryExpression({ operator, left, right }) {
        if (!COMPARISONS.has(operator) || isTypeofExpression(left) || isTypeofExpression(right)) {
          return;
        }

        [left, right].filter(isNamedValue).forEach(reportComparison);
      },
      SwitchCase(node) {
        if (isNamedValue(node.test) && !isTypeofExpression(node.parent.discriminant)) {
          reportComparison(node.test);
        }
      },
      TSUnionType(node) {
        if (node.types.filter(isStringLiteralType).length > 1 && !isKeySelection(node)) {
          context.report({ node, messageId: 'union' });
        }
      },
    };
  },
};
