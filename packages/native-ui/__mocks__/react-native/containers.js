const React = require('react');
const { flattenAndTranslate } = require('./styles');
const { domProps } = require('./accessibility');
const { forwardNode } = require('./refs');

function renderSlot(Slot) {
  if (!Slot || React.isValidElement(Slot)) {
    return Slot;
  }

  return React.createElement(typeof Slot === 'function' ? Slot : 'div', null);
}

function addScroll(node) {
  node.scrollToOffset = ({ offset }) => {
    node.scrollTop = offset;
  };
}

function withScroll(ref) {
  return (node) => {
    if (node) {
      addScroll(node);
    }

    forwardNode(ref, node);
  };
}

const FlatList = React.forwardRef(function FlatList(
  {
    data,
    renderItem,
    keyExtractor,
    ListHeaderComponent,
    ListFooterComponent,
    ItemSeparatorComponent,
    accessibilityRole,
    style,
    initialScrollIndex: _isi,
    getItemLayout: _gil,
    maintainVisibleContentPosition: _mvcp,
    onEndReached: _oer,
    keyboardShouldPersistTaps: _kspt,
    ...props
  },
  ref,
) {
  const items = Array.isArray(data) ? data : [];

  return React.createElement(
    'div',
    {
      ref: withScroll(ref),
      role: accessibilityRole,
      style: flattenAndTranslate(style),
      ...domProps(props),
    },
    renderSlot(ListHeaderComponent),
    items.map((item, index) => {
      const key = keyExtractor ? keyExtractor(item, index) : String(index);

      const separator =
        ItemSeparatorComponent && index > 0 ? React.createElement(ItemSeparatorComponent) : null;

      return React.createElement(React.Fragment, { key }, separator, renderItem({ item, index }));
    }),
    renderSlot(ListFooterComponent),
  );
});

const Modal = function Modal({
  visible,
  children,
  onRequestClose,
  transparent: _t,
  animationType,
  ...props
}) {
  if (!visible) {
    return null;
  }

  return React.createElement(
    'div',
    {
      role: 'dialog',
      'data-onrequestclose': onRequestClose ? 'true' : undefined,
      'data-animation': animationType,
      ...domProps(props),
    },
    children,
  );
};

module.exports = { FlatList, Modal };
