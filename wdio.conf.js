export const config = {
    // runner: 'local',
    // port: 4723,

  user: 'oauth-nicolas19388108-5f3ad',
  key: 'eef1b224-5bc7-4bc3-8b18-31db59d0d910',
  hostname: 'ondemand.us-west-1.saucelabs.com',
  port: 443,
  baseUrl: 'wd/hub',

    specs: [
        './test/specs/**/*.js'
    ],
    maxInstances: 1,
    capabilities: [
        // {
        // platformName: 'Android',
        // 'appium:deviceName': 'ebac',
        // 'appium:platformVersion': '9',
        // 'appium:automationName': 'UiAutomator2',
        // 'appium:app': `${process.cwd()}/app/ebacshop.apks`,
        // 'appium:appWaitActivity': '.MainActivity',
        // 'appium:disableIdLocatorAutocompletion': true
        // }

    {
    platformName: 'Android',
    'appium:app': 'storage:filename=ebacshop.aab', 
    'appium:deviceName': 'Samsung.*',
    'appium:platformVersion': '13',
    'appium:automationName': 'UiAutomator2',
    "appium:disableIdLocatorautocompletion": true,
    'sauce:options': {
    build: 'appium-build-cadastro-ebac',
    name: 'Ebac shop cadastro',
    deviceOrientation: 'PORTRAIT',
    appiumVersion: 'latest'
                    },
    },
],
    logLevel: 'info',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    framework: 'mocha',
    reporters: ['spec',
            ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false
            }]
    ],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    afterTest: async function(test, context, { error, result, duration, passed, retries }) {
        await driver.takeScreenshot();
    }
};
