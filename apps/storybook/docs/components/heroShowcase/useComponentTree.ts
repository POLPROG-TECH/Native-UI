import { useEffect, useState, type RefObject } from 'react';
import type { ShowcaseSlot } from './showcaseConfig';
import { INSPECT_ATTRIBUTE, slotOf } from './useComponentInspector';

export interface ComponentTreeNode {
  slot: ShowcaseSlot;
  elements: ReadonlyArray<Element>;
  children: ReadonlyArray<ComponentTreeNode>;
  signature: string;
}

function slotChildren(element: Element): Element[] {
  return Array.from(element.children).flatMap((child) =>
    child.hasAttribute(INSPECT_ATTRIBUTE) ? [child] : slotChildren(child),
  );
}

function nodeOf(element: Element): ComponentTreeNode | null {
  const slot = slotOf(element);

  if (!slot) {
    return null;
  }

  const children = buildTree(element);
  const signature = `${slot}(${children.map((child) => child.signature).join(',')})`;

  return { slot, elements: [element], children, signature };
}

function groupRepeats(nodes: ReadonlyArray<ComponentTreeNode>): ComponentTreeNode[] {
  return nodes.reduce<ComponentTreeNode[]>((grouped, node) => {
    const last = grouped[grouped.length - 1];

    if (last?.signature === node.signature) {
      grouped[grouped.length - 1] = { ...last, elements: [...last.elements, ...node.elements] };

      return grouped;
    }

    return [...grouped, node];
  }, []);
}

export function buildTree(root: Element): ComponentTreeNode[] {
  const nodes = slotChildren(root)
    .map(nodeOf)
    .filter((node): node is ComponentTreeNode => node !== null);

  return groupRepeats(nodes);
}

function treeKey(nodes: ReadonlyArray<ComponentTreeNode>): string {
  return nodes.map((node) => `${node.signature}×${node.elements.length}`).join('|');
}

function isStale(nodes: ReadonlyArray<ComponentTreeNode>): boolean {
  return nodes.some(
    (node) => node.elements.some((element) => !element.isConnected) || isStale(node.children),
  );
}

export function useComponentTree(ref: RefObject<HTMLElement | null>): ComponentTreeNode[] {
  const [tree, setTree] = useState<ComponentTreeNode[]>([]);

  useEffect(() => {
    const root = ref.current;

    if (!root) {
      return undefined;
    }

    const rebuild = () => {
      const next = buildTree(root);

      setTree((current) =>
        treeKey(current) === treeKey(next) && !isStale(current) ? current : next,
      );
    };

    const observer = new MutationObserver(rebuild);

    rebuild();
    observer.observe(root, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [ref]);

  return tree;
}
