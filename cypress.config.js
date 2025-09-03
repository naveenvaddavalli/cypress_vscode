const { defineConfig } = require('cypress');
const ci = require('ci-info');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      return config;
    },
  },
  env: {
    ciName: ci.name,
    isCI: ci.isCI,
  },
});
