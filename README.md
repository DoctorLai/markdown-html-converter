# Markdown to HTML Converter

[![CI](https://github.com/DoctorLai/markdown-html-converter/actions/workflows/ci.yaml/badge.svg)](https://github.com/DoctorLai/markdown-html-converter/actions/workflows/ci.yaml)
[![Coverage](https://github.com/DoctorLai/markdown-html-converter/actions/workflows/coverage.yaml/badge.svg)](https://github.com/DoctorLai/markdown-html-converter/actions/workflows/coverage.yaml)
[![License](https://img.shields.io/github/license/DoctorLai/markdown-html-converter)](LICENSE)
[![Node.js 24](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white)](.nvmrc)
[![Code style: Prettier](https://img.shields.io/badge/code_style-Prettier-f7b93e?logo=prettier&logoColor=black)](https://prettier.io/)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

<details>
<summary>Repository activity and languages</summary>

[![Last commit](https://img.shields.io/github/last-commit/DoctorLai/markdown-html-converter)](https://github.com/DoctorLai/markdown-html-converter/commits/main)
[![Stars](https://img.shields.io/github/stars/DoctorLai/markdown-html-converter)](https://github.com/DoctorLai/markdown-html-converter/stargazers)
[![Watchers](https://img.shields.io/github/watchers/DoctorLai/markdown-html-converter)](https://github.com/DoctorLai/markdown-html-converter/watchers)
[![Forks](https://img.shields.io/github/forks/DoctorLai/markdown-html-converter)](https://github.com/DoctorLai/markdown-html-converter/forks)
[![Open issues](https://img.shields.io/github/issues/DoctorLai/markdown-html-converter)](https://github.com/DoctorLai/markdown-html-converter/issues)
[![Open pull requests](https://img.shields.io/github/issues-pr/DoctorLai/markdown-html-converter)](https://github.com/DoctorLai/markdown-html-converter/pulls)
[![Commit activity](https://img.shields.io/github/commit-activity/m/DoctorLai/markdown-html-converter)](https://github.com/DoctorLai/markdown-html-converter/graphs/commit-activity)
[![Repository size](https://img.shields.io/github/repo-size/DoctorLai/markdown-html-converter)](https://github.com/DoctorLai/markdown-html-converter)
[![Top language](https://img.shields.io/github/languages/top/DoctorLai/markdown-html-converter)](https://github.com/DoctorLai/markdown-html-converter)
[![JavaScript percentage](https://img.shields.io/endpoint?url=https%3A%2F%2Fdoctorlai.github.io%2Fmarkdown-html-converter%2Flanguage-badge.json)](https://github.com/DoctorLai/markdown-html-converter)

</details>

[Ask DeepWiki](https://deepwiki.com/DoctorLai/markdown-html-converter)

A browser-based React application that converts Markdown to HTML and displays the generated markup alongside a rendered preview. Conversion stays in the browser.

![Screenshot of the Markdown to HTML Converter](docs/screenshot.png)

## Features

- Convert Markdown to HTML with `marked` and sanitize it with DOMPurify.
- Inspect generated HTML and a rendered preview together.
- Keep Markdown and generated HTML drafts in browser local storage.
- Copy either the Markdown source or HTML output with one button.
- Use Tab indentation inside the Markdown editor, and Shift+Tab to leave it.
- Persist a namespaced light or dark theme preference.
- Use the responsive interface on desktop and mobile browsers.

## Live Demo

Use the [live GitHub Pages application](https://doctorlai.github.io/markdown-html-converter/). New to Markdown? Read the [tutorial](https://doctorlai.github.io/markdown-html-converter/docs/).

For an alternative with a Markdown API, see this [online Markdown/HTML previewer](https://helloacm.com/markdown/).

## Local Development

Use Node.js 24.15.0 or later in the 24.x series to match CI. See `engines.node` in `package.json` for all supported versions.

```bash
git clone https://github.com/doctorlai/markdown-html-converter.git
cd markdown-html-converter
npm ci
npm run dev
```

Open the URL printed by Vite. The configured base path is `/markdown-html-converter/`, and the tutorial, [docs/index.html](docs/index.html), is at `/markdown-html-converter/docs/`. To deploy at another URL, update `base` in `vite.config.js` and the site URL in `index.html`, `docs/index.html`, `public/sitemap.xml`, and `tests/Build.test.js`.

## Usage

1. Enter Markdown in the left editor.
2. Select **Convert to HTML**.
3. Read or copy the generated HTML from the right editor and inspect the preview below.

The application restores both editors when you return in the same browser. Use **Clear** to empty the editors and their saved drafts.

The generated HTML is sanitized before it is shown or previewed. Continue to treat unknown Markdown carefully when copying its generated output elsewhere.

## Quality Commands

| Command              | Purpose                                       |
| -------------------- | --------------------------------------------- |
| `npm run format`     | Check formatting with Prettier                |
| `npm run format:fix` | Apply Prettier formatting                     |
| `npm run lint`       | Run ESLint                                    |
| `npm run test`       | Run the Vitest suite once                     |
| `npm run test:watch` | Run Vitest in watch mode                      |
| `npm run coverage`   | Test and enforce 80% coverage thresholds      |
| `npm run build`      | Create the production build                   |
| `npm run check`      | Run formatting, lint, coverage, and the build |

GitHub Actions runs `npm run check` for pushes and pull requests targeting `main`. A separate, least-privilege coverage workflow posts a Vitest coverage report on pull requests. Pushes to `main` pass the same checks before deploying to GitHub Pages and include the build date and short commit hash in the footer.

## Analytics and Ads

Production builds add two Google scripts to the `<head>` of every page: the [shared Google Analytics script](https://doctorlai.github.io/ga.js) for `doctorlai.github.io` and the Google AdSense loader. The deployed site and `npm run preview` include them; `npm run dev` does not. Configure them in [site.config.json](site.config.json):

| Key                      | Purpose                                                                                        |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| `googleAnalyticsEnabled` | Load the shared Google Analytics script.                                                       |
| `adsenseEnabled`         | Load Google AdSense.                                                                           |
| `adsenseClient`          | AdSense client ID (`ca-pub-` followed by 16 digits); required when `adsenseEnabled` is `true`. |

Set a switch to `false` to remove that script; the two are independent. The build fails if a switch is not `true` or `false`, or if AdSense is enabled without a valid client ID. Changes reach the live site on the next deployment from `main`. See the [Privacy Notice](PRIVACY.md) for what these services may collect and how visitors can opt out. If you turn a service off, update the notice and the tutorial's footer to match.

## Project Policies

- [Contributing Guide](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)
- [Support](SUPPORT.md)
- [Privacy Notice](PRIVACY.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Changelog](CHANGELOG.md)

## License

This project is licensed under the [MIT License](LICENSE).

## Acknowledgments

- Built by [@justyy](https://github.com/doctorlai).
- If you found this tool useful, consider buying me a [coffee](https://www.buymeacoffee.com/y0BtG5R).
