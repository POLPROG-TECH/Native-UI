/**
 * Storybook adds rules to <head> on every navigation between docs pages. At
 * equal specificity the later rule wins, so the override is moved back to the
 * end.
 */
const OVERRIDE_STYLE_ID = 'native-ui-docs-overflow-fix';
const OVERRIDE_CSS = `
  .sb-show-main .docs-story,
  .sb-show-main .docs-story > div,
  .sb-show-main .sbdocs-preview { overflow: visible !important; }
`;

function getOrCreateOverrideStyle(): HTMLStyleElement {
  const existing = document.getElementById(OVERRIDE_STYLE_ID);

  if (existing instanceof HTMLStyleElement) {
    return existing;
  }

  const created = document.createElement('style');
  created.id = OVERRIDE_STYLE_ID;
  created.textContent = OVERRIDE_CSS;
  document.head.appendChild(created);

  return created;
}

export function keepOverrideStyleLast(): void {
  if (typeof document === 'undefined') {
    return;
  }

  const overrideEl = getOrCreateOverrideStyle();
  let reAppending = false;
  const observer = new MutationObserver(() => {
    if (reAppending || document.head.lastElementChild === overrideEl) {
      return;
    }

    reAppending = true;
    document.head.appendChild(overrideEl);
    reAppending = false;
  });
  observer.observe(document.head, { childList: true });
}
