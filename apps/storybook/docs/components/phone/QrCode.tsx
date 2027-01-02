import { toQR } from 'toqr';

/** Readers need a light frame of four squares around the code. */
const FRAME = 4;

/** One row of dark squares after another, as the `d` of an SVG path. */
function pathOf(squares: Uint8Array, side: number): string {
  return Array.from(squares, (isDark, index) =>
    isDark ? `M${(index % side) + FRAME} ${Math.floor(index / side) + FRAME}h1v1h-1z` : '',
  ).join('');
}

/** Drawn here and never sent anywhere. Dark on light in both modes, or cameras miss it. */
export function QrCode({ text, label }: { text: string; label: string }) {
  const squares = toQR(text);
  const side = Math.sqrt(squares.length);
  const size = side + 2 * FRAME;

  return (
    <svg className="nui-phone-qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label}>
      <path d={pathOf(squares, side)} shapeRendering="crispEdges" />
    </svg>
  );
}
