require('../support/babel-register.cjs');

const { Given, Before } = require('@cucumber/cucumber');
const { render, cleanup } = require('@testing-library/react');
const React = require('react');
const App = require('../../src/App.jsx').default;

Before(() => {
  cleanup();
  document.body.innerHTML = '';
});

Given('the application is loaded', () => {
  render(React.createElement(App));
});
