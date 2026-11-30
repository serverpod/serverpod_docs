// Title and description of the docs landing page (src/pages/index.js).
// Shared by the page and by the site config, which passes them to the
// Open Graph plugin so the landing page gets a social card. Keep this
// module free of Node built-ins: it is bundled for the browser too.

const LANDING_TITLE = 'Serverpod documentation';
const LANDING_DESCRIPTION =
  'Build and deploy your full-stack app. Documentation for App Studio, Serverpod Framework, Serverpod Cloud, and Relic.';

module.exports = { LANDING_TITLE, LANDING_DESCRIPTION };
