#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { APP_ID, Device, findNode, pause } from './motion/device.mjs';
import { missedBudgets } from './motion/budget.mjs';
import { median, readFrames, summarize } from './motion/frames.mjs';
import { leastMs, REST_MS, SCENES } from './motion/scenes.mjs';

const USAGE = `Measures how smoothly the components follow a finger on Android.

  npm run measure --workspace=@polprog/example -- --serial emulator-5554 [--all] [--check]

The release build of the example app has to be installed. JavaScript is kept busy, which
is the hard case; --all adds an idle one and the built-in gestures. --check fails when a
scene is under scripts/motion/budget.json, --rounds and --out <file> are optional.`;

const BUDGET_FILE = new URL('./motion/budget.json', import.meta.url);
const MEASURES = ['perSecond', 'longestPause', 'slowFrame'];
const MAX_SCROLLS = 12;
const ENTRY = 'product-performance';
const OTHER_SCENE = 'list';
/** Each run presses the `switches` that lead to it from the run before. */
const RUNS = [
  { engine: 'gesture-handler', javaScript: 'busy', switches: ['perf-busy'] },
  { engine: 'built-in', javaScript: 'busy', switches: ['perf-engine'] },
  { engine: 'built-in', javaScript: 'idle', switches: ['perf-busy'] },
  { engine: 'gesture-handler', javaScript: 'idle', switches: ['perf-engine'] },
];

const { values: options } = parseArgs({
  options: {
    serial: { type: 'string' },
    rounds: { type: 'string', default: '3' },
    out: { type: 'string' },
    all: { type: 'boolean', default: false },
    check: { type: 'boolean', default: false },
  },
});

async function openPerformance(device) {
  await device.shell('am', 'force-stop', APP_ID);
  await device.shell('am', 'start', '-W', '-n', `${APP_ID}/.MainActivity`);
  await pause(REST_MS);

  for (let scroll = 0; scroll < MAX_SCROLLS; scroll += 1) {
    const entry = (await device.nodes()).find(({ id }) => id === ENTRY);

    if (entry && entry.bottom > entry.top) {
      await device.tap(entry);
      await pause(REST_MS);

      return device.nodes();
    }

    await device.drag({ from: [540, 1900], to: [540, 500], durationMs: 250 });
    await pause(REST_MS / 2);
  }

  throw new Error('The row "Performance" was not found in the gallery.');
}

async function record(device, scene, box) {
  await device.forgetFrames();

  if (scene.press) {
    await device.tap(box);
    await pause(REST_MS / 2);
  } else {
    await device.drag(scene.move(box));
  }

  return summarize(readFrames(await device.frameStats()), leastMs(scene));
}

async function openScene(device, scene, controls) {
  if (scene.startsAgain) {
    await device.tap(findNode(controls, `perf-scene-${OTHER_SCENE}`));
  }

  await device.tap(findNode(controls, `perf-scene-${scene.id}`));
  await pause(REST_MS / 2);
}

/** Reading the screen takes seconds, so it happens once and not in every round. */
async function measureScene(device, scene, { controls, rounds }) {
  const results = [];
  let box = null;

  await openScene(device, scene, controls);

  const start = scene.open ? findNode(await device.nodes(), scene.open) : null;

  for (let round = 0; round < rounds; round += 1) {
    if (start) {
      await device.tap(start);
      await pause(REST_MS);
    }

    box ??= findNode(await device.nodes(), scene.target);
    results.push(await record(device, scene, box));
    await pause(REST_MS);
    await scene.undo?.(device, box);
    await pause(REST_MS);

    if (scene.startsAgain) {
      await openScene(device, scene, controls);
    }
  }

  return Object.fromEntries(
    MEASURES.map((name) => [name, Math.round(median(results.map((result) => result[name])))]),
  );
}

async function measureScenes(device, { engine, javaScript, ...round }) {
  const rows = [];

  for (const scene of SCENES) {
    console.log(`${scene.id}, ${engine}, ${javaScript} JavaScript`);
    rows.push({
      scene: scene.id,
      engine,
      javaScript,
      ...(await measureScene(device, scene, round)),
    });
  }

  return rows;
}

async function pressAll(device, boxes) {
  for (const box of boxes) {
    await device.tap(box);
  }
}

async function measureAll(device, rounds) {
  const rows = [];
  const controls = await openPerformance(device);

  for (const { switches, ...run } of options.all ? RUNS : RUNS.slice(0, 1)) {
    await pressAll(
      device,
      switches.map((id) => findNode(controls, id)),
    );
    rows.push(...(await measureScenes(device, { ...run, controls, rounds })));
  }

  return rows;
}

async function check(rows) {
  const missed = missedBudgets(rows, JSON.parse(await readFile(BUDGET_FILE, 'utf8')));

  missed.forEach((message) => console.error(message));
  process.exitCode = missed.length > 0 ? 1 : 0;
}

async function main() {
  if (!options.serial) {
    console.error(USAGE);
    process.exitCode = 1;

    return;
  }

  const rows = await measureAll(new Device(options.serial), Number(options.rounds));

  console.table(rows);

  if (options.out) {
    await writeFile(options.out, `${JSON.stringify(rows, null, 2)}\n`);
  }

  if (options.check) {
    await check(rows);
  }
}

await main();
