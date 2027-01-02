/**
 * What was worse than the budget, as sentences. The budget holds for the engine it
 * names, also while JavaScript is busy: that is the promise of moving on the UI thread.
 */
export function missedBudgets(rows, { engine, minPerSecond, maxPauseMs }) {
  const measured = rows.filter((row) => row.engine === engine);

  if (measured.length === 0) {
    return [`No scene was measured with the engine "${engine}".`];
  }

  return measured.flatMap((row) => {
    const place = `${row.scene} with ${row.javaScript} JavaScript`;

    return [
      row.perSecond < minPerSecond &&
        `${place}: ${row.perSecond} frames per second, at least ${minPerSecond} expected.`,
      row.longestPause > maxPauseMs &&
        `${place}: stood still for ${row.longestPause} ms, at most ${maxPauseMs} expected.`,
    ].filter(Boolean);
  });
}
