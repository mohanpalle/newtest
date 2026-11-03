module.exports = {
  default: {
    requireModule: ['tsx/cjs'],
    require: [
      'src/support/env-setup.ts',
      'src/support/world.ts',
      'src/support/hooks.ts',
      'src/steps/**/*.ts',
    ],
    paths: ['features/**/*.feature'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
    ],
    formatOptions: { snippetInterface: 'async-await' },
  },
};
