module.exports = {
  paths: ['features/**/*.feature'],
  require: ['features/support/babel-register.cjs', 'features/steps/common.steps.cjs', 'features/steps/typing.steps.cjs', 'features/steps/keyboard-render.steps.cjs'],
  format: ['progress-bar'],
};
