require.extensions['.css'] = function cssExtension(module) {
  module.exports = {};
};

const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!doctype html><html><body></body></html>');
global.document = dom.window.document;
global.window = dom.window;
global.navigator = dom.window.navigator;

require('@babel/register')({
  extensions: ['.js', '.jsx', '.cjs'],
  ignore: [/node_modules/],
});
