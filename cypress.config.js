const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // ✅ Base URL for the SauceDemo website
    baseUrl: "https://www.saucedemo.com",

    // ✅ Support file where custom commands are defined
    supportFile: "cypress/support/e2e.js",

    // ✅ Test file pattern (automatically picks up test files)
    specPattern: "cypress/e2e/**/*.spec.js",

    // ✅ Viewport size for consistent UI testing
    viewportWidth: 1280,
    viewportHeight: 720,

    // ✅ Enable screenshots and video recordings
    screenshotOnRunFailure: true,
    video: false, // (you can set true if needed)

    // ✅ Node event setup (if you later add plugins)
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },

  // ✅ Optional: configure retries for flaky tests
  retries: {
    runMode: 1,
    openMode: 0,
  },

  // ✅ Default command timeout (in ms)
  defaultCommandTimeout: 8000,
});
