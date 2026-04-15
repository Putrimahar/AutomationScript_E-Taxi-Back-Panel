const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    pageLoadTimeout: 120000, // Kita naikkan jadi 120 detik
    setupNodeEvents(on, config) {
      // listeners
    },
    env: {
      baseURL: "https://etaxi-staging.transtrack.id"
    },
  },
});
