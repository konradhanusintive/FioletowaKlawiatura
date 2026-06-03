require('../support/babel-register.cjs');

const { Given, Then } = require('@cucumber/cucumber');
const assert = require('node:assert/strict');
const { screen } = require('@testing-library/react');
const { qwertyLayout } = require('../../src/lib/layout.js');

Then('all letter keys are visible', () => {
  for (let c = 97; c <= 122; c += 1) {
    const letter = String.fromCharCode(c);
    assert.ok(screen.getByTestId(`key-key-${letter}`));
  }
});

Then('the space bar is visible', () => {
  assert.ok(screen.getByTestId('key-key-space'));
});

Then('no keys are highlighted', () => {
  for (const k of qwertyLayout.keys) {
    assert.ok(!screen.getByTestId(`key-${k.id}`).classList.contains('key--highlighted'));
  }
});

Then('the output area is empty', () => {
  assert.equal(screen.getByTestId('output-text').textContent, '');
});
