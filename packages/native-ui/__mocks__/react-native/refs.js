function forwardNode(ref, node) {
  if (typeof ref === 'function') {
    ref(node);

    return;
  }

  if (ref) {
    ref.current = node;
  }
}

module.exports = { forwardNode };
