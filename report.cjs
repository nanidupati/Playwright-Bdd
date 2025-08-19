const reporter = require('cucumber-html-reporter');

const options = {
  theme: 'bootstrap',
  jsonFile: 'test-results/cucumber-report.json',
  output: 'reports/html-report/index.html',
  reportSuiteAsScenarios: true,
  launchReport: true,
  metadata: {
    "App Version":"1.0.0",
    "Test Environment": "STAGING",
    "Browser": "Chrome",
    "Platform": "Windows 11",
    "Parallel": "Scenarios",
    "Executed": "Local"
  }
};

reporter.generate(options);


multiple.generate({
  jsonDir: 'reports/',
  reportPath: 'reports/multi-html/',
  metadata: {
    browser: { name: 'chrome', version: 'latest' },
    device: 'Local test machine',
    platform: { name: 'windows', version: '10' }
  }
});