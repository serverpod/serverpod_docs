import React from 'react';
import { PageMetadata } from '@docusaurus/theme-common';
import {
  useDoc,
  useDocsVersion,
} from '@docusaurus/plugin-content-docs/client';
import {
  cardMetaTags,
  openGraphImageForDoc,
} from '@site/plugins/open-graph-images/shared';

/* global __SERVERPOD_OG_RENDER_FINGERPRINT__ */

export default function DocItemMetadata() {
  const { metadata, frontMatter, assets } = useDoc();
  // Keep search engines on the latest version; older and unreleased versions are noindexed.
  const { isLast } = useDocsVersion();
  const { generatedImage, image } = openGraphImageForDoc({
    assetImage: assets.image,
    frontMatterImage: frontMatter.image,
    title: metadata.title,
    description: metadata.description,
    renderFingerprint: __SERVERPOD_OG_RENDER_FINGERPRINT__,
  });

  return (
    <PageMetadata
      title={metadata.title}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={image}
    >
      {!isLast && <meta name="robots" content="noindex" />}
      {generatedImage &&
        cardMetaTags(`${metadata.title}, Serverpod documentation`).map(
          (tag) => <meta key={tag.property ?? tag.name} {...tag} />
        )}
    </PageMetadata>
  );
}
