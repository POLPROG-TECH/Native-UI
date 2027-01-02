/**
 * Runs inside the story page (Playwright serialises it, so it may not use
 * anything from this module's scope). Returns the box around everything the
 * story actually paints, in page coordinates, so a preview shows the component
 * and not the mostly empty canvas around it.
 *
 * The theme canvas and its ancestors are skipped: they paint the background
 * the component sits on. A portaled overlay (Modal, BottomSheet, Toast) paints
 * outside the canvas, which widens the box to the whole viewport.
 */
export function paintedBounds({ canvasSelector, padding }) {
  const canvas = document.querySelector(canvasSelector);
  const REPLACED = new Set(['IMG', 'SVG', 'INPUT', 'TEXTAREA', 'CANVAS']);
  const CLEAR = /^(transparent|rgba\(0, 0, 0, 0\))$/;

  const hasText = ({ childNodes }) =>
    [...childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
  const hasBorder = ({ borderTopWidth, borderTopColor }) =>
    parseFloat(borderTopWidth) > 0 && !CLEAR.test(borderTopColor);
  const hasFill = ({ backgroundColor, backgroundImage }) =>
    backgroundImage !== 'none' || !CLEAR.test(backgroundColor);
  const paints = (element, style) =>
    REPLACED.has(element.tagName.toUpperCase()) ||
    hasText(element) ||
    hasBorder(style) ||
    hasFill(style);

  const visibleBox = (element) => {
    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    const isHidden = style.visibility === 'hidden' || Number(style.opacity) === 0;
    const isEmpty = box.width === 0 || box.height === 0;

    return !isHidden && !isEmpty && paints(element, style) ? box : null;
  };

  const boxes = [...document.body.querySelectorAll('*')]
    .filter((element) => !element.contains(canvas))
    .map(visibleBox)
    .filter((box) => box !== null);

  if (boxes.length === 0) {
    return null;
  }

  /*
   * The page shows through the rounded corners of the canvas; match it so a
   * clip that reaches a corner stays one colour.
   */
  document.body.style.backgroundColor = getComputedStyle(canvas).backgroundColor;

  const frame = canvas.getBoundingClientRect();
  const left = Math.min(...boxes.map((box) => box.left)) - padding;
  const top = Math.min(...boxes.map((box) => box.top)) - padding;
  const right = Math.max(...boxes.map((box) => box.right)) + padding;
  const bottom = Math.max(...boxes.map((box) => box.bottom)) + padding;
  /* Inside the canvas the padding must not reach past its edge. */
  const inside = left >= frame.left - padding && right <= frame.right + padding;
  const limit = inside
    ? frame
    : { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
  const x = Math.max(left, limit.left);
  const y = Math.max(top, limit.top);

  return {
    x: x + window.scrollX,
    y: y + window.scrollY,
    width: Math.min(right, limit.right) - x,
    height: Math.min(bottom, limit.bottom) - y,
  };
}
