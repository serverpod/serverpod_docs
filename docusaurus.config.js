// @ts-check

import {
  themes
} from 'prism-react-renderer';
import {SITE_URL, BASE_URL} from './plugins/markdown-export/urls.js';
import {shipItAnnouncementBar} from './plugins/ship-it-banner/index.js';
import {
  LANDING_TITLE,
  LANDING_DESCRIPTION,
  RELIC_URL,
  API_REFERENCE_URL,
} from './src/landing/metadata.js';
const lightCodeTheme = themes.github;
const darkCodeTheme = themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Serverpod',
  tagline: 'The missing server for Flutter',
  url: SITE_URL,
  baseUrl: BASE_URL,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  favicon: 'img/favicon.png',
  organizationName: 'serverpod',
  projectName: 'serverpod.github.io',
  trailingSlash: false,

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    }
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/serverpod/serverpod_docs/tree/main/',
          breadcrumbs: false,
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        gtag: {
          trackingID: 'G-0EYLJMP04H',
          anonymizeIP: true,
        },
        googleTagManager: {
          containerId: 'GTM-WG5VRRKX',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
        disableSwitch: true,
      },
      // Ship it with Serverpod banner. Switch, copy, and dates live in
      // plugins/ship-it-banner/index.js.
      announcementBar: shipItAnnouncementBar(),
      navbar: {
        logo: {
          alt: 'Serverpod Logo',
          src: 'img/logo-horizontal.svg',
          srcDark: 'img/logo-horizontal-dark.svg',
          href: 'https://serverpod.dev',
          target: '_self',
        },
        // The same navbar shows on every page. The "Docs" link beside the
        // logo is added in src/theme/Navbar/Logo, and the Framework version
        // picker lives in the docs sidebar.
        //
        // `doc` items are highlighted on every page of their docs. Outside
        // the Framework docs, the Framework link opens the version the
        // reader last picked, or the latest version.
        items: [{
            type: 'doc',
            docId: 'index',
            docsPluginId: 'app-studio',
            label: 'App Studio',
            position: 'right',
          },
          {
            type: 'doc',
            docId: 'index',
            label: 'Serverpod Framework',
            position: 'right',
          },
          {
            type: 'doc',
            docId: 'index',
            docsPluginId: 'cloud',
            label: 'Serverpod Cloud',
            position: 'right',
          },
          {
            href: RELIC_URL,
            label: 'Relic',
            target: '_self',
            position: 'right',
          },
          {
            href: API_REFERENCE_URL,
            label: 'API reference',
            target: '_self',
            position: 'right',
          },
          {
            type: 'search',
            position: 'right',
          },
        ],
      },
      algolia: {
        // The search-only `apiKey` is safe to commit.
        appId: '6LZRX3JBXY',
        indexName: 'Serverpod docs',
        apiKey: '2f0125e1ff6fe9469eac332ea47423d6',
        contextualSearch: true,
        // The index also holds the Relic docs from docs.dartrelic.dev. Their
        // results open there instead of as a path on this site.
        externalUrlRegex: 'docs\\.dartrelic\\.dev',
      },
      footer: {
        copyright: `Copyright © ${new Date().getFullYear()} Serverpod authors · Using an AI agent? Start from <a href="${SITE_URL}/llms.txt">llms.txt</a>.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ['dart', 'bash'],
      },
    }),
  scripts: [{
    src: 'https://widget.kapa.ai/kapa-widget.bundle.js',
    'data-website-id': '9ae02024-c2cf-4f58-b2d9-7ca3961dc1ef',
    'data-project-name': 'Serverpod',
    'data-project-color': '#020F24',
    'data-project-logo': 'https://avatars.githubusercontent.com/u/48181558?s=200&v=4',
    async: true,
  }, ],
  plugins: [
    [
      './plugins/open-graph-images',
      {
        // Social card for the landing page, which is not a doc.
        extraCards: [{title: LANDING_TITLE, description: LANDING_DESCRIPTION}],
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'cloud',
        path: 'cloud_docs',
        routeBasePath: 'cloud',
        sidebarPath: require.resolve('./sidebarsCloud.js'),
        editUrl: 'https://github.com/serverpod/serverpod_cloud/tree/main/docs/docs/',
        breadcrumbs: false,
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'app-studio',
        path: 'app_studio_docs',
        routeBasePath: 'appstudio',
        sidebarPath: require.resolve('./sidebarsAppStudio.js'),
        editUrl: 'https://github.com/serverpod/serverpod_docs/tree/main/',
        breadcrumbs: false,
      },
    ],
    './plugins/markdown-export',
    './plugins/ship-it-banner',
    [
      'docusaurus-plugin-snipsync',
      {
        origins: [{
            files: {
              pattern: '../serverpod/examples/**/*.{dart,yaml}',
            },
          },
          {
            owner: 'serverpod',
            repo: 'serverpod',
            files: {
              pattern: 'examples/**/*.{dart,yaml}',
            },
          },
          {
            owner: 'serverpod',
            repo: 'serverpod',
            ref: 'feat/add-getting-started-examples',
            files: {
              pattern: 'examples/**/*.{dart,yaml}',
            },
          },
        ],
        targets: ['docs'],
        features: {
          enable_source_link: false,
          allowed_target_extensions: ['.md', '.mdx'],
          enable_code_block: true,
        },
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: require('./redirects'),
      },
    ],
  ],
};

module.exports = config;
