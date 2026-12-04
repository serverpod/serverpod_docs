// Title, description, and product links of the docs landing page
// (src/pages/index.js). Shared by the page and by the site config, which
// uses them for the landing page's social card and the navbar. Keep this
// module free of Node built-ins: it is bundled for the browser too.

const LANDING_TITLE = 'Serverpod documentation';
const LANDING_DESCRIPTION =
  'Build and deploy your full-stack app. Documentation for App Studio, Serverpod Framework, Serverpod Cloud, and Relic.';

const APP_STUDIO_URL = 'https://serverpod.dev/appstudio/quickstart';
const FRAMEWORK_URL = '/framework';
const CLOUD_URL = '/cloud';
const RELIC_URL = 'https://docs.dartrelic.dev/';
const API_REFERENCE_URL = 'https://pub.dev/documentation/serverpod/latest/';

module.exports = {
  LANDING_TITLE,
  LANDING_DESCRIPTION,
  APP_STUDIO_URL,
  FRAMEWORK_URL,
  CLOUD_URL,
  RELIC_URL,
  API_REFERENCE_URL,
};
