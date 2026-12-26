# Changelog

All notable changes to this project are documented here. This project uses date-based versions.

## [Unreleased]

### Added

- Google Analytics, through the shared `doctorlai.github.io/ga.js` script, and Google AdSense in production builds. Each can be switched on or off in `site.config.json`, which also sets the AdSense client ID.
- Canonical URL, and a static heading and summary in `index.html`, whose source previously contained no page text.
- A [tutorial](https://doctorlai.github.io/markdown-html-converter/docs/), published with the app and linked from its footer.
- A privacy notice link in the app, and Google's advertising cookie notice and opt-out links in `PRIVACY.md`.
- `sitemap.xml`, listing the app and the tutorial.

### Changed

- Updated the privacy notice to describe the Google Analytics and AdSense scripts on the deployed site, and the images that the preview loads from other sites.
- Rewrote the page description and keywords to describe what the converter does.
- Replaced the broken DeepWiki badge in the README with a text link.
- Folded the README badges for repository activity and languages, and replaced the outdated screenshot.

### Fixed

- Shift+Tab now moves focus out of the Markdown editor instead of inserting spaces, which had trapped keyboard users.
- The app no longer turns into a blank page when browser storage is blocked, or when the text is too long to store.
- Markdown with a `<style>` tag or fixed-position content can no longer restyle or cover the app, which a saved draft repeated on every visit. `<style>` tags are now always removed from the generated HTML.
- Removed the white border around the page in dark mode.
- The preview no longer centers top-level headings, which the generated HTML does not do.
- Darkened the blue of the buttons and footer links, which was too light to read easily (WCAG AA contrast).

## [2026.7.17] - 2026-07-17

### Added

- GitHub Pages deployment with visible build date and commit metadata.
- Pull request coverage reporting and 80% minimum coverage thresholds.
- ESLint, aggregate quality checks, Dependabot, and repository community files.
- Dynamic JavaScript percentage badge generated from GitHub language data.
- Responsive editor layout and interaction tests.
- Sanitization of generated HTML before rendering the live preview.
- Local draft persistence and copy controls for both editors.

### Changed

- Namespaced the dark-mode preference in local storage.
- Updated dark-mode link and footer colors for improved visibility.
- Removed unused browser crypto and obsolete Jest/Babel dependencies.
- Consolidated deployment on a checked, least-privilege GitHub Actions workflow.
