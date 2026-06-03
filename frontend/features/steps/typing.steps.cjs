require('../support/babel-register.cjs');

const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert/strict');
const { render, screen, waitFor } = require('@testing-library/react');
const userEvent = require('@testing-library/user-event').default;
const { qwertyLayout } = require('../../src/lib/layout.js');
const { buildKeyPressSequence, accumulateOutput } = require('../../src/lib/typingEngine.js');

let layout;
let sequence;
let accumulated;

Given('an empty keyboard with the qwerty layout', () => {
  layout = qwertyLayout;
});

When('I build a key press sequence for {string}', (text) => {
  sequence = buildKeyPressSequence(text, layout);
});

Then('the sequence has {int} press events for {string} and {string} in order', (count, c1, c2) => {
  assert.equal(sequence.length, count);
  assert.equal(sequence[0].char, c1);
  assert.equal(sequence[1].char, c2);
  assert.equal(sequence[0].type, 'press');
  assert.equal(sequence[1].type, 'press');
});

Then('the sequence is empty', () => {
  assert.deepEqual(sequence, []);
});

Then('both events target the same key {string}', (keyId) => {
  assert.equal(sequence[0].keyId, keyId);
  assert.equal(sequence[1].keyId, keyId);
});

Then('the space event targets {string}', (keyId) => {
  const spaceEvent = sequence.find((e) => e.char === ' ');
  assert.equal(spaceEvent.keyId, keyId);
});

Then('the second event is a skip for {string}', (char) => {
  assert.equal(sequence[1].type, 'skip');
  assert.equal(sequence[1].char, char);
});

Then('the first event has char {string} and keyId {string}', (char, keyId) => {
  assert.equal(sequence[0].char, char);
  assert.equal(sequence[0].keyId, keyId);
});

When('I accumulate output from no events', () => {
  accumulated = accumulateOutput([]);
});

Then('the output is empty with no skipped characters', () => {
  assert.equal(accumulated.output, '');
  assert.deepEqual(accumulated.skipped, []);
});

Given('press events for {string}', (text) => {
  sequence = buildKeyPressSequence(text, qwertyLayout);
});

When('I accumulate the output', () => {
  accumulated = accumulateOutput(sequence);
});

Then('the output reads {string}', (expected) => {
  assert.equal(accumulated.output, expected);
});

Given('a press for {string} and a skip for {string}', (pressChar, skipChar) => {
  sequence = [
    { char: pressChar, type: 'press' },
    { char: skipChar, type: 'skip' },
  ];
});

Then('the output reads {string} and skipped contains {string}', (output, skippedChar) => {
  assert.equal(accumulated.output, output);
  assert.deepEqual(accumulated.skipped, [skippedChar]);
});

When('the user enters {string} and starts playback', async (text) => {
  const user = userEvent.setup();
  await user.type(screen.getByTestId('input-field'), text);
  await user.click(screen.getByTestId('start-button'));
});

Then('the output eventually reads {string}', async (expected) => {
  await waitFor(
    () => {
      assert.equal(screen.getByTestId('output-text').textContent, expected);
    },
    { timeout: 5000 },
  );
});
