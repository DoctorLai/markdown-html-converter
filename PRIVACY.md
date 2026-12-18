# Privacy Notice

Last updated: 2026-12-18

Markdown conversion runs entirely in your browser. The application does not send Markdown input or generated HTML to a project-operated server. The deployed site also loads Google Analytics and Google AdSense; see [Analytics and Advertising](#analytics-and-advertising).

The application stores the following data in browser local storage:

- `markdown-html-converter:dark-mode`: whether dark mode is enabled.
- `markdown-html-converter:markdown`: the Markdown source draft.
- `markdown-html-converter:html`: the generated HTML draft.

Use the application's **Clear** button to empty both saved drafts. Clear the site's browser data to remove all stored application data, including the theme preference.

The site is hosted by GitHub Pages. GitHub may process technical information such as IP addresses and request logs under the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). External links are governed by their respective privacy policies.

Do not enter confidential content on a device or browser profile you do not trust. This notice will be updated when the application's data handling changes.

## Analytics and Advertising

The deployed site loads two Google services. Each can be turned off in [site.config.json](site.config.json):

- **Google Analytics** measures visits. The [shared script](https://doctorlai.github.io/ga.js) from `doctorlai.github.io` loads Google Tag Manager from `www.googletagmanager.com` on HTTPS pages.
- **Google AdSense** shows ads using Google's script from `pagead2.googlesyndication.com`.

Google may receive your IP address, browser and device details, and the page URL. It may use cookies or similar technologies to measure visits and to deliver, measure, and personalize ads, subject to applicable consent choices. The application does not pass your Markdown or generated HTML to these services, but Google's scripts run on the same page and may record interactions such as clicks on links in the preview. See [how Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites), [Google's advertising privacy information](https://policies.google.com/technologies/ads), and the [Google Privacy Policy](https://policies.google.com/privacy).
