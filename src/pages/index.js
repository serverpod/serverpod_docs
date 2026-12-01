import React, { useEffect } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useHistory } from '@docusaurus/router';
import {
  HtmlClassNameProvider,
  PageMetadata,
  useSearchLinkCreator,
} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import {
  CARD_HEIGHT,
  CARD_WIDTH,
  cardId,
  cardPath,
} from '@site/plugins/open-graph-images/shared';
import {
  APP_STUDIO_URL,
  CLOUD_URL,
  FRAMEWORK_URL,
  LANDING_DESCRIPTION,
  LANDING_TITLE,
  RELIC_URL,
} from '@site/src/landing/metadata';
import styles from './index.module.css';

/* global __SERVERPOD_OG_RENDER_FINGERPRINT__ */

const DISCORD_URL = 'https://serverpod.dev/discord';
const BUG_REPORT_URL = 'https://github.com/serverpod/serverpod/issues';

const SUGGESTED_QUESTIONS = [
  'How do I add authentication?',
  'How does full-stack hot reload work?',
  'How do I ship my app to the App Store?',
];

function iconProps(size) {
  return {
    'aria-hidden': true,
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };
}

function SearchIcon() {
  return (
    <svg {...iconProps(22)}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg {...iconProps(16)}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M19 17v4" />
      <path d="M17 19h4" />
    </svg>
  );
}

function AppStudioIcon() {
  return (
    <svg {...iconProps(22)}>
      <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
      <path d="M2 9h20" />
      <path d="M6 6.5h.01" />
      <path d="M9 6.5h.01" />
    </svg>
  );
}

function FrameworkIcon() {
  return (
    <svg {...iconProps(22)}>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg {...iconProps(22)}>
      <path d="M12 2v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="M20 12h2" />
      <path d="m19.07 4.93-1.41 1.41" />
      <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
      <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />
    </svg>
  );
}

function RelicIcon() {
  return (
    <img
      className={styles.relicIcon}
      src={useBaseUrl('/img/relic-icon.svg')}
      alt=""
    />
  );
}

// One entry per product. `accent` colors the icon and links, `tint` is the
// icon background, and `bar` is the gradient strip along the top of the card.
// The dark theme uses `accentDark` and derives the tint and bar from it.
const PRODUCTS = [
  {
    name: 'App Studio',
    description: 'Go from idea to a full-stack app without any setup.',
    cardLink: 'Start with App Studio',
    question: 'I have an app idea but no coding experience',
    questionLink: 'Start with App Studio',
    href: APP_STUDIO_URL,
    Icon: AppStudioIcon,
    accent: '#007f8d',
    accentDark: '#4fd1c5',
    tint: '#e3f6f7',
    bar: 'linear-gradient(to right, #5affe6, #007f8d)',
  },
  {
    name: 'Serverpod Framework',
    description:
      'Build your backend in Dart, with a database, authentication, caching, and generated client code.',
    cardLink: 'Explore the Framework',
    question: 'I have a Flutter app and need a backend',
    questionLink: 'Build with Serverpod Framework',
    href: FRAMEWORK_URL,
    Icon: FrameworkIcon,
    accent: '#3c3f8a',
    accentDark: '#a9acf2',
    tint: '#e9e9f7',
    bar: 'linear-gradient(to right, #232a6c, #5251a1)',
  },
  {
    name: 'Serverpod Cloud',
    description:
      'Deploy, monitor, and scale your Serverpod app with fully managed infrastructure.',
    cardLink: 'Deploy to Cloud',
    question: 'My app is ready to go live',
    questionLink: 'Deploy with Serverpod Cloud',
    href: CLOUD_URL,
    Icon: CloudIcon,
    accent: '#1973d6',
    accentDark: '#6cb2ff',
    tint: '#e6f0fc',
    bar: 'linear-gradient(to right, #bae6fd, #1973d6)',
  },
  {
    name: 'Relic',
    description:
      'Build fast, type-safe web servers and APIs in Dart, with routing and middleware.',
    cardLink: 'Explore Relic',
    question: 'I need a web server for my Dart project',
    questionLink: 'Start with Relic',
    href: RELIC_URL,
    Icon: RelicIcon,
    accent: '#147a34',
    accentDark: '#68e452',
    tint: '#e7f8e6',
    bar: 'linear-gradient(to right, #24b24b, #68e452)',
  },
];

function productStyle({ accent, accentDark, tint, bar }) {
  return {
    '--accent-light': accent,
    '--accent-dark': accentDark,
    '--tint-light': tint,
    '--bar-light': bar,
  };
}

// Opens the Algolia search modal by clicking the navbar search button, which
// owns the modal. The theme exposes no API to open it from another component.
function openSearch() {
  document.querySelector('.navbar .DocSearch-Button')?.click();
}

// Returns a function that opens the Kapa assistant, with the question
// submitted when one is given. When the widget script has not loaded or is
// blocked, it falls back to search and keeps the question.
function useAskAi() {
  const history = useHistory();
  const createSearchLink = useSearchLinkCreator();

  return (query) => {
    if (typeof window.Kapa?.open === 'function') {
      window.Kapa.open({ mode: 'ai', query, submit: true });
    } else if (query) {
      history.push(createSearchLink(query));
    } else {
      openSearch();
    }
  };
}

// Sends a command to the Kapa widget. Commands sent before the widget script
// has loaded wait in `window.Kapa.q`, which the widget runs when it starts.
function kapa(...command) {
  window.Kapa ??= (...queued) => {
    (window.Kapa.q ??= []).push(queued);
  };
  window.Kapa(...command);
}

// The hero has its own Ask AI button, so the widget's floating button is
// hidden while the landing page is open.
function useHiddenKapaButton() {
  useEffect(() => {
    kapa('updateConfig', { 'data-button-hide': 'true' });
    return () => kapa('updateConfig', { 'data-button-hide': 'false' });
  }, []);
}

function Hero() {
  const askAi = useAskAi();

  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <h1 className={styles.title}>
          Explore Serverpod{' '}
          <span className={styles.titleAccent}>documentation</span>
        </h1>
        <p className={styles.tagline}>Build and deploy your full-stack app</p>
        <div className={styles.searchFrame}>
          <div className={styles.searchBox} role="search">
            <button
              type="button"
              className={styles.searchField}
              onClick={openSearch}
            >
              <SearchIcon />
              <span>
                Search the docs
                <span className={styles.searchLabelRest}> and ask a question</span>
              </span>
            </button>
            <button
              type="button"
              className={styles.askAi}
              onClick={() => askAi()}
            >
              <SparkleIcon />
              Ask AI
            </button>
          </div>
        </div>
        <div className={styles.suggestions}>
          <span className={styles.suggestionsLabel}>Try asking:</span>
          {SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              className={styles.chip}
              onClick={() => askAi(question)}
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCards() {
  return (
    <section aria-label="Products" className={styles.cards}>
      {PRODUCTS.map((product) => (
        <Link
          key={product.name}
          to={product.href}
          target="_self"
          className={styles.card}
          style={productStyle(product)}
        >
          <span aria-hidden="true" className={styles.cardBar} />
          <span className={styles.cardIcon}>
            <product.Icon />
          </span>
          <h2 className={styles.cardName}>{product.name}</h2>
          <span className={styles.cardDescription}>{product.description}</span>
          <span className={styles.cardLink}>{product.cardLink}</span>
        </Link>
      ))}
    </section>
  );
}

function StartingPoints() {
  return (
    <section className={styles.start}>
      <h2 className={styles.sectionTitle}>Not sure where to start?</h2>
      <div className={styles.rows}>
        {PRODUCTS.map((product) => (
          <Link
            key={product.name}
            to={product.href}
            target="_self"
            className={styles.row}
            style={productStyle(product)}
          >
            <span className={styles.rowQuestion}>{product.question}</span>
            <span className={styles.rowLink}>
              {product.questionLink}{' '}
              <span aria-hidden="true" className={styles.rowArrow}>
                →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

// Tells screen-reader users that a link opens a new tab. Not shown on screen.
function NewTabNote() {
  return <span className={styles.screenReaderOnly}> (opens in new tab)</span>;
}

function Help() {
  return (
    <section className={styles.help}>
      <h2 className={styles.helpTitle}>
        Still have <span className={styles.helpTitleAccent}>questions?</span>
      </h2>
      <p className={styles.helpText}>
        Ask the Serverpod team and community on Discord.
      </p>
      <div className={styles.helpActions}>
        <span className={styles.helpButtonFrame}>
          <Link
            to={DISCORD_URL}
            className={`${styles.helpButton} ${styles.helpButtonPrimary}`}
          >
            Ask on Discord
            <NewTabNote />
          </Link>
        </span>
        <span className={styles.helpButtonFrame}>
          <Link to={BUG_REPORT_URL} className={styles.helpButton}>
            Report a bug
            <NewTabNote />
          </Link>
        </span>
      </div>
    </section>
  );
}

export default function LandingPage() {
  useHiddenKapaButton();
  const socialCard = cardPath(
    cardId({
      title: LANDING_TITLE,
      description: LANDING_DESCRIPTION,
      renderFingerprint: __SERVERPOD_OG_RENDER_FINGERPRINT__,
    })
  );

  return (
    <HtmlClassNameProvider className="landing-page">
      <Layout title="Documentation" description={LANDING_DESCRIPTION}>
        <PageMetadata image={socialCard}>
          <meta property="og:image:width" content={String(CARD_WIDTH)} />
          <meta property="og:image:height" content={String(CARD_HEIGHT)} />
          <meta property="og:image:type" content="image/jpeg" />
          <meta property="og:image:alt" content={LANDING_TITLE} />
          <meta name="twitter:image:alt" content={LANDING_TITLE} />
        </PageMetadata>
        <Head>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter:wght@900&display=swap"
          />
        </Head>
        <main className={styles.page}>
          <Hero />
          <div className={styles.main}>
            <ProductCards />
            <StartingPoints />
            <Help />
          </div>
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
