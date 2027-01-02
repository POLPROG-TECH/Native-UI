/** jsdom has no layout, so `layOut` in the tests calls this in its place. */
function keepLayoutHandler(node, onLayout) {
  node.reportLayout = (layout) => onLayout?.({ nativeEvent: { layout } });
}

function forwardNode(ref, node) {
  if (typeof ref === 'function') {
    ref(node);

    return;
  }

  if (ref) {
    ref.current = node;
  }
}

module.exports = { forwardNode, keepLayoutHandler };
