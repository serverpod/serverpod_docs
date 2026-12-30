// Builders for the llms.txt index and the per-instance llms-full.txt files,
// following the llmstxt.org shape: H1 title, blockquote summary, then
// H2-delimited link-list sections, with an Optional section for the
// full-content files.

const { SITE_URL, mdUrl } = require('./urls');

const SITE_SUMMARY =
  'Serverpod is an open-source backend framework for Flutter, written in Dart. ' +
  "Serverpod Cloud is managed hosting for Serverpod apps, run by the Serverpod team, so you don't have to set up or maintain servers yourself. " +
  'You can also self-host Serverpod anywhere that runs Docker. ' +
  'App Studio is a development environment for building full-stack Flutter and Serverpod apps with the AI coding editor of your choice. ' +
  'Every documentation page is also available as markdown at its page URL with `.md` appended. ' +
  'This index covers the App Studio docs, the current stable framework docs, and the Serverpod Cloud docs.';

function escapeTitle(title) {
  return title.replace(/[\[\]]/g, '');
}

function linkLine(doc) {
  const title = escapeTitle(doc.title || doc.id);
  const description =
    typeof doc.description === 'string' && doc.description.trim()
      ? `: ${doc.description.trim().replace(/\s+/g, ' ')}`
      : '';
  return `- [${title}](${mdUrl(doc.permalink)})${description}`;
}

function buildLlmsTxt({ appStudioDocs, frameworkDocs, cloudDocs }) {
  const lines = [
    '# Serverpod documentation',
    '',
    `> ${SITE_SUMMARY}`,
    '',
    '## App Studio documentation',
    '',
    ...appStudioDocs.map(linkLine),
    '',
    '## Framework documentation',
    '',
    ...frameworkDocs.map(linkLine),
    '',
    '## Serverpod Cloud documentation',
    '',
    ...cloudDocs.map(linkLine),
    '',
    '## Optional',
    '',
    `- [App Studio documentation as a single file](${SITE_URL}/appstudio/llms-full.txt)`,
    `- [Framework documentation as a single file](${SITE_URL}/llms-full.txt)`,
    `- [Serverpod Cloud documentation as a single file](${SITE_URL}/cloud/llms-full.txt)`,
    '',
  ];
  return lines.join('\n');
}

function buildLlmsFullTxt({ title, summary, docs, rendered }) {
  const parts = [`# ${title}\n\n> ${summary}`];
  for (const doc of docs) {
    const markdown = rendered.get(doc.permalink);
    if (!markdown) {
      // A silent skip would ship a partial single-file export that still
      // passes every link check.
      throw new Error(`llms-full: no rendered markdown for ${doc.permalink}`);
    }
    parts.push(markdown.trim());
  }
  return `${parts.join('\n\n---\n\n')}\n`;
}

module.exports = { buildLlmsTxt, buildLlmsFullTxt };
