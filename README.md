# Serverpod documentation website

This is the code for Serverpod's official documentation. If you are contributing, please only edit files in the `docs` directory. The Serverpod team will handle any updates to existing versions if necessary. You can view the updated documentation by choosing the _Next_ option in the top menu bar.

We have a Makefile with all the common commands, but you can also work with npm directly.

Before contributing to our documentation, please read our [style guide](STYLE_GUIDE.md).

### Using the Makefile

The project includes a Makefile that provides shortcuts for common tasks. You can see all available commands by running:

```bash
$ make help
```

This will display a list of all available commands and their descriptions. The Makefile includes commands for installation, starting the development server, creating versions, formatting markdown files, and cleaning build artifacts.

### Install

Make sure that you have Node.js installed on your computer.

```bash
$ cd serverpod_docs

# Using npm
$ npm install

# Or if you have Make installed, use this make command
$ make install
```

### Local Development

```bash
# Using npm
$ npm start

# Or if you have Make installed, use this make command
$ make start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Versions

The site keeps one docs version per major release. The latest release is served at the site root. Each older major keeps only its last minor, labeled with its major, such as 2.x. `docusaurus.config.js` derives the labels from `versions.json`, so a cut needs no config edits.

Patch releases do not require a new docs version. Before you cut a version, make sure the documentation is up to date. The steps below use Make. Without Make, run `npm run docusaurus docs:version X.X.X` instead of `make version VERSION=X.X.X`.

The redirects for removed versions live in `removed-version-redirects.json`. The script `util/redirect_removed_versions.js` generates the file, so don't edit it by hand.

#### Cut a minor version

Cut minors only for the latest major. `make version` copies the `docs/` folder, which holds the latest major's docs.

To cut a new minor, such as 4.3.0:

1. Cut the version with `make version VERSION=4.3.0`.
2. In the same PR, delete the previous minor (4.2.0 in this example). Remove its entry in `versions.json`, its `versioned_docs/version-4.2.0/` folder, and its `versioned_sidebars/version-4.2.0-sidebars.json` file. You don't need redirects for 4.2.0, because its pages were served at the site root and 4.3.0 now serves that path.
3. For each page whose path changed between 4.2.0 and 4.3.0, add a redirect to `redirects.js`.
4. Run `npm run build`, then `node util/redirect_removed_versions.js`. The script updates the redirects of removed versions whose target page moved. If the build stops with "These paths are redirected to but do not exist", run the script anyway, because it fixes those entries.
5. Run `npm run build` again, then `node util/verify_markdown_export.js`.

#### Cut a major version

To cut a new major, such as 5.0.0:

1. Cut the version with `make version VERSION=5.0.0`. The last 4.x minor stays as the 4.x version and moves from the site root to its own path, such as `/4.3.0`.
2. For each page whose path changed between 4.3.0 and 5.0.0, add a redirect to `redirects.js`.
3. Run `npm run build`, then `node util/redirect_removed_versions.js`. The script points the redirects of removed 4.x versions at the kept 4.x version instead of the site root.
4. Run `npm run build` again, then `node util/verify_markdown_export.js`.

#### Amend the latest version

If you need to make changes to the latest version, you can do so by removing the latest version from `versions.json` and adding it again running the create version command with the same version number.

```bash
# Using npm
$ npm run docusaurus docs:version X.X.X

# Or if you have Make installed, use this make command
$ make version VERSION=X.X.X
```

### Add redirects

To maintain link integrity when relocating or renaming documentation pages, it's recommended to implement redirects. This is facilitated by the `@docusaurus/plugin-client-redirects` plugin. Redirects are configured in `redirects.js`.

### Deploy

Once a PR is merged into the `main` branch of this repository, a GitHub action is triggered that builds the documentation and pushes the build to the `docs` directory within the `serverpod.github.io` repository. The built documentation is committed as a new commit to the `main` branch and is then deployed to Github pages by the `serverpod.github.io` repository.

### Markdown export (llms.txt and per-page .md)

The local plugin in `plugins/markdown-export` publishes a clean markdown version of every doc page at its page URL with `.md` appended, plus `llms.txt`, `llms-full.txt`, and `cloud/llms-full.txt` at the site root. The "Copy as Markdown" button on every page fetches these files. Things to know:

- The llms files always describe the current stable version, derived from `versions.json`; nothing needs updating when a new version is cut. The plugin logs the export size and duration on every build.
- Links between doc pages inside the exports point at the target's `.md` version, so an agent reading one page can follow links to more markdown.
- Renamed pages keep their HTML redirect only. The old `.md` URL becomes a one-line "moved to" stub, generated from `redirects.js`.
- `static/robots.txt` disallows crawling of `*.md` to keep the duplicates out of search engines; `llms.txt` stays crawlable on purpose.
- `node util/verify_markdown_export.js` checks the export after a build. CI runs it on every PR.
- GitHub Pages only serves the `.md` files raw because Jekyll is disabled via `.nojekyll`; the deploy workflow copies that file explicitly.

### Formatting

To ensure consistent formatting, we use markdownlint [(VS Code Extension)](https://marketplace.visualstudio.com/items?itemName=DavidAnson.vscode-markdownlint)

Install the `markdownlint-cli` globally, by running the following command from your terminal:

```bash
# Using npm
$ npm install -g markdownlint-cli

# Or if you have Make installed, use this make command
$ make install-linter
```

Formatting is only enforced in `/serverpod_docs/docs/` directory so therefore you only need to run the markdownlint-cli in this folder with:

```bash
# Using npm
$ markdownlint './docs/**/*.md'

# Or if you have Make installed, use this make command
$ make format
```

### Manual build and deploy

To do this you need access to the Serverpod Github `serverpod.github.io` repository. Clone it next to the `serverpod_web` repo.

```bash
$ util/deploy
```
