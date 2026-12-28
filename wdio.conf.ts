import { existsSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const APK = resolve('app/OmniNotes-6.3.1.apk');

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./test/specs/**/*.spec.ts'],

  // One emulator, so one spec file at a time.
  maxInstances: 1,

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:platformVersion': '13',
      'appium:app': APK,
      // Appium only installs the app; openCleanApp() opens it before each test. Appium's own launch
      // waits for the first screen to report that it is ready, which this app never does on first run.
      'appium:autoLaunch': false,
      'appium:disableWindowAnimation': true,
      'appium:newCommandTimeout': 120,
    },
  ],

  // Starts and stops the Appium server for us.
  services: [['appium', { args: { log: './logs/appium.log' } }]],

  framework: 'mocha',
  mochaOpts: { ui: 'bdd', timeout: 120_000 },

  reporters: [
    'spec',
    ['allure', { outputDir: 'allure-results', disableWebdriverStepsReporting: true }],
  ],

  logLevel: 'warn',
  waitforTimeout: 10_000,
  connectionRetryTimeout: 180_000,
  connectionRetryCount: 1,

  onPrepare: () => {
    if (!existsSync(APK)) throw new Error('APK not found. Run "npm run apk" first.');
    // The report shows only the latest run.
    rmSync('allure-results', { recursive: true, force: true });
  },

  // The Allure reporter attaches this screenshot to the failed test.
  afterTest: async (_test, _context, { passed }) => {
    if (!passed) await browser.takeScreenshot();
  },
  afterHook: async (_test, _context, { passed }) => {
    if (!passed) await browser.takeScreenshot();
  },
};
