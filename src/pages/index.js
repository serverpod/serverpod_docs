import React, { useEffect } from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useHistory } from '@docusaurus/router';
import {
  PageMetadata,
  useSearchLinkCreator,
} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import {
  cardMetaTags,
  openGraphImageForDoc,
} from '@site/plugins/open-graph-images/shared';
import {
  APP_STUDIO_URL,
  CLOUD_URL,
  FRAMEWORK_URL,
  LANDING_DESCRIPTION,
  LANDING_TITLE,
  RELIC_URL,
} from '@site/src/landing/metadata';
import { SITE_URL } from '@site/plugins/markdown-export/urls';
import styles from './index.module.css';

/* global __SERVERPOD_OG_RENDER_FINGERPRINT__ */

const DISCORD_URL = 'https://serverpod.dev/discord';
const BUG_REPORT_URL = 'https://github.com/serverpod/serverpod/issues';
const LLMS_TXT_URL = `${SITE_URL}/llms.txt`;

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

function SparkleIcon() {
  return (
    <svg {...iconProps(16)}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M19 17v4" />
      <path d="M17 19h4" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg {...iconProps('1em')} strokeWidth={3} className={styles.arrow}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

function AppStudioIcon() {
  return (
    <img
      className={styles.appStudioIcon}
      src={useBaseUrl('/img/app-studio-icon.webp')}
      width="44"
      height="44"
      alt=""
    />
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
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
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

// One entry per product. Cards are blue unless `className` says otherwise.
const PRODUCTS = [
  {
    name: 'App Studio',
    description: 'Go from idea to a full-stack app without any setup.',
    cardLink: 'Start with App Studio',
    question: 'I have an app idea but no coding experience',
    questionLink: 'Start with App Studio',
    href: APP_STUDIO_URL,
    Icon: AppStudioIcon,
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
    className: styles.relic,
  },
];

// Opens the Algolia search modal by clicking the navbar search button, which
// owns the modal. The theme exposes no API to open it from another component.
function openSearch() {
  document.querySelector('.navbar .DocSearch-Button')?.click();
}

// Returns a function that opens the Kapa assistant. A question, when given,
// is submitted as a new conversation: the widget has no reset command, so it
// is remounted to clear the previous one. When the widget script has not
// loaded or is blocked, it falls back to search and keeps the question.
function useAskAi() {
  const history = useHistory();
  const createSearchLink = useSearchLinkCreator();

  return (query) => {
    if (typeof window.Kapa?.open !== 'function') {
      if (query) history.push(createSearchLink(query));
      else openSearch();
    } else if (query) {
      window.Kapa.unmount();
      window.Kapa.render({
        onRender: () => window.Kapa.open({ mode: 'ai', query, submit: true }),
      });
    } else {
      window.Kapa.open({ mode: 'ai' });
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

  // Sends the typed question to the assistant and empties the box.
  const submit = (event) => {
    event.preventDefault();
    askAi(new FormData(event.currentTarget).get('question').trim() || undefined);
    event.currentTarget.reset();
  };

  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <h1 className={styles.title}>
          Explore Serverpod{' '}
          <span className={styles.titleAccent}>documentation</span>
        </h1>
        <p className={styles.tagline}>Build and deploy your full-stack app.</p>
        <div className={styles.searchFrame}>
          <form className={styles.searchBox} role="search" onSubmit={submit}>
            <label className={styles.searchField}>
              <input
                name="question"
                placeholder="Ask a question"
                aria-label="Ask a question about Serverpod"
                autoComplete="off"
              />
            </label>
            <button type="submit" className={styles.askAi}>
              <SparkleIcon />
              Ask AI
            </button>
          </form>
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
          className={clsx(styles.card, product.className)}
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
          >
            <span className={styles.rowQuestion}>{product.question}</span>
            <span className={styles.rowLink}>
              {product.questionLink}
              <ArrowIcon />
            </span>
          </Link>
        ))}
        <Link to={LLMS_TXT_URL} target="_self" className={styles.row}>
          <span className={styles.rowQuestion}>
            I want my AI agent to read the docs
          </span>
          <span className={styles.rowLink}>
            Give it llms.txt
            <ArrowIcon />
          </span>
        </Link>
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
      <h2 className={styles.helpTitle}>Still have questions?</h2>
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
  const { image } = openGraphImageForDoc({
    title: LANDING_TITLE,
    description: LANDING_DESCRIPTION,
    renderFingerprint: __SERVERPOD_OG_RENDER_FINGERPRINT__,
  });

  return (
    <Layout title="Documentation" description={LANDING_DESCRIPTION}>
      <PageMetadata image={image}>
        {cardMetaTags(LANDING_TITLE).map((tag) => (
          <meta key={tag.property ?? tag.name} {...tag} />
        ))}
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
  );
}
