#!/usr/bin/env node
/** The zone has to be set before Node starts, so each one is its own process. */
import { spawn } from 'node:child_process';

const TIME_ZONES = ['Europe/Warsaw', 'America/New_York', 'America/Santiago'];
const DATE_TESTS = 'datePicker|rangeBounds|DatePickerInput|DateRangePickerInput|Countdown';
const NPX = process.platform === 'win32' ? 'npx.cmd' : 'npx';

function runTests(timeZone) {
  return new Promise((resolve) => {
    const child = spawn(
      NPX,
      ['jest', '--selectProjects', 'dom', '--testPathPatterns', DATE_TESTS],
      { env: { ...process.env, TZ: timeZone } },
    );
    let output = '';

    child.stdout.on('data', (chunk) => (output += chunk));
    child.stderr.on('data', (chunk) => (output += chunk));
    child.on('close', (code) => resolve({ timeZone, output, passed: code === 0 }));
  });
}

const results = await Promise.all(TIME_ZONES.map(runTests));

results.forEach(({ timeZone, output, passed }) => {
  const summary = output.split('\n').find((line) => line.startsWith('Tests:'));

  console.log(`${passed ? 'PASS' : 'FAIL'} ${timeZone}  ${summary ?? ''}`);

  if (!passed) {
    console.error(output);
  }
});

process.exit(results.every(({ passed }) => passed) ? 0 : 1);
