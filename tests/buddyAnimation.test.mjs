import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

// Use the project's compiler so this test also runs on Node 18/20 without
// introducing a TS test runner or requiring native TypeScript support.
const source = await readFile(new URL('../src/components/buddyAnimation.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
});
const {
  animationDuration, animationFrame, BUDDY_ANIMATIONS,
  lookFrame, NEUTRAL_FRAME, spritePosition,
} = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

test('all nine animation states use precisely the populated atlas cells', () => {
  assert.deepEqual(Object.values(BUDDY_ANIMATIONS).map(({ durations }) => durations.length),
    [6, 8, 8, 4, 5, 8, 6, 6, 6]);
  for (const [name, config] of Object.entries(BUDDY_ANIMATIONS)) {
    let offset = 0;
    for (const [column, duration] of config.durations.entries()) {
      assert.deepEqual(animationFrame(name, offset), { row: config.row, column });
      assert.deepEqual(animationFrame(name, offset + duration - 1), { row: config.row, column });
      offset += duration;
    }
    assert.deepEqual(animationFrame(name, animationDuration(name)), { row: config.row, column: 0 });
    assert.deepEqual(animationFrame(name, 1000, true), { row: config.row, column: config.representative });
  }
});

test('clockwise gaze maps all sixteen directions and center to the correct sprite cells', () => {
  assert.deepEqual(lookFrame(0, 0), NEUTRAL_FRAME);
  for (let i = 0; i < 16; i++) {
    const angle = i * Math.PI / 8;
    assert.deepEqual(lookFrame(100 * Math.sin(angle), -100 * Math.cos(angle)),
      { row: 9 + Math.floor(i / 8), column: i % 8 });
  }
});

test('background positions map the first and last atlas cells', () => {
  assert.equal(spritePosition({ row: 0, column: 0 }), '0% 0%');
  assert.equal(spritePosition({ row: 10, column: 7 }), '100% 100%');
  assert.equal(spritePosition({ row: 5, column: 0 }), '0% 50%');
});
