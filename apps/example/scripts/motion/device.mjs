import { execFile } from 'node:child_process';
import path from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const MAX_OUTPUT_BYTES = 32 * 1024 * 1024;
const DUMP_FILE = '/data/local/tmp/native-ui-window.xml';
const NODE = /<node [^>]*>/g;
const BOUNDS = /bounds="\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]"/;

export const APP_ID = 'pl.polprog.nativeui.example';

export const pause = (durationMs) => new Promise((resolve) => setTimeout(resolve, durationMs));

function adbPath() {
  const sdk = process.env.ANDROID_HOME ?? process.env.ANDROID_SDK_ROOT;

  return sdk ? path.join(sdk, 'platform-tools', 'adb') : 'adb';
}

function readNode(tag) {
  const read = (name) => tag.match(new RegExp(` ${name}="([^"]*)"`))?.[1] ?? '';
  const [, left, top, right, bottom] = (tag.match(BOUNDS) ?? []).map(Number);

  return { id: read('resource-id'), label: read('content-desc'), left, top, right, bottom };
}

/** Talks to one device, so another one that is connected is never touched. */
export class Device {
  constructor(serial) {
    this.serial = serial;
  }

  async shell(...command) {
    const { stdout } = await run(adbPath(), ['-s', this.serial, 'shell', ...command], {
      maxBuffer: MAX_OUTPUT_BYTES,
    });

    return stdout;
  }

  async nodes() {
    await this.shell('uiautomator', 'dump', DUMP_FILE);

    return ((await this.shell('cat', DUMP_FILE)).match(NODE) ?? []).map(readNode);
  }

  tap({ left, top, right, bottom }) {
    return this.shell('input', 'tap', String(middle(left, right)), String(middle(top, bottom)));
  }

  drag({ from, to, durationMs }) {
    return this.shell('input', 'swipe', ...[...from, ...to, durationMs].map(String));
  }

  back() {
    return this.shell('input', 'keyevent', 'KEYCODE_BACK');
  }

  forgetFrames() {
    return this.shell('dumpsys', 'gfxinfo', APP_ID, 'reset');
  }

  frameStats() {
    return this.shell('dumpsys', 'gfxinfo', APP_ID, 'framestats');
  }
}

/** Looks for a `testID` or for an accessibility label. */
export function findNode(nodes, name) {
  const found = nodes.find(({ id, label }) => id === name || label === name);

  if (!found) {
    throw new Error(`"${name}" is not on the screen.`);
  }

  return found;
}

export const middle = (start, end) => Math.round((start + end) / 2);
