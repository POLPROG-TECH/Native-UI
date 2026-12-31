export const noLineComments = {
  meta: {
    type: 'suggestion',
    docs: { description: 'Forbid // comments' },
    messages: { line: 'Use a block comment (/* */ or /** */) instead of //.' },
    schema: [],
  },
  create(context) {
    return {
      Program() {
        context.sourceCode
          .getAllComments()
          .filter(({ type }) => type === 'Line')
          .forEach(({ loc }) => context.report({ loc, messageId: 'line' }));
      },
    };
  },
};
