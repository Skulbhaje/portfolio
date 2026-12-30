# Shailendra Kulbhaje | Engineering portfolio

Next.js App Router · TypeScript · local fonts · custom CSS design tokens · static export.
All content is static. No backend, account or analytics is required. Preferences are stored on the current device. Optional machine translation uses an external service only when enabled.

## Local development

Requires Node.js 22+ and npm.

```bash
npm ci
npm run dev
npm run check
npm run build
```

The static production build is in `out/`. Use the build output with any static web host.
For a local static preview with `npm run start`, build without `NEXT_PUBLIC_BASE_PATH`; the `/portfolio` base path is only for the GitHub Pages deployment.

## Engineering harness & validation

The portfolio uses GitHub Spec Kit and a lightweight engineering harness to guide
human and AI-assisted changes. Start with [AGENTS.md](AGENTS.md) and the
[constitution](.specify/memory/constitution.md), then read:

- [Architecture](docs/architecture.md)
- [Coding standards](docs/coding-standards.md)
- [Security guidelines](docs/security-guidelines.md)
- [Harness workflow and release controls](docs/harness.md)

Run the same complete local gate as CI:

```bash
npm ci
npm run browser:install
npm run validate
```

Validation includes policy lint (not a full ESLint suite), strict TypeScript,
Node unit tests, production static export, integration verification and Chromium
browser smoke tests. PR CI is read-only; Pages deployment is separate and uses
the same checks. The owner must configure required PR checks/review and Pages
environment approvals in GitHub settings where available (see harness guide).

## Content updates

- `src/content/profile.ts`: name, role, headshot, email, phone, social URLs, summary, experience, skill groups, learning topics, education.
- `src/content/about.ts`: introduction video and poster paths, and LinkedIn recommendation excerpts. The MP4 and WebP poster are self-hosted in `public/media/`.
- `src/content/projects.ts`: project summaries, case study details, tags, categories, status.
- `src/content/articles.ts`: draft technical notes, sections, article URLs. The order controls Writing and the first three Home notes. The long-form SDD note lives in `src/content/sdd-article.ts`; optional typed content blocks are rendered by `src/components/article-content.tsx`.
- `src/content/resources.ts`: learning PDF titles, categories, descriptions, filenames, page counts and file sizes.
- `public/learning-pdfs/`: the original PDF files used by the resource library and reader.
- `src/content/navigation.ts`: main navigation.
- `src/content/languages.ts`: supported translation languages, right-to-left language metadata and additional language links.
- `src/components/language-selector.tsx`: opt-in, site-wide translation control and fallback.
- `src/lib/themes.ts`: available theme and accent metadata, preference defaults.
- `src/styles/globals.css`: actual theme tokens, typography, reusable styles and responsive layouts.
- `public/headshot.webp`: professional portrait. Replace with a square WebP image if desired.
- `src/components/`: reusable visual components, global shell, accessibility settings, command palette, project catalog and interactive lab.
- `src/app/`: route entry points.

The project case study previews are concept illustrations; they do not depict actual proprietary client interfaces. Technical notes are original draft content, not claims of prior publication. No public open-source activity is claimed unless verified.

## Learning resource library

The Learning page links to `/learning/resources/`; each entry has its own static reader route and direct download. To add a document, place a PDF in `public/learning-pdfs/` with a URL-safe filename and add its metadata to `src/content/resources.ts`. The application generates the library and reader routes from the same data.

The viewer renders pages locally using PDF.js and a version-matched worker copied into `public/pdfjs/` by the prebuild/predev script. Generated reader assets are not committed. No third-party viewer or runtime service is required. The reader includes page navigation, page-number jump, zoom and extracted page text; the original document is downloadable unchanged. PDF content is published publicly through Pages, so only include files you are allowed to redistribute.

## Website translation

The globe button is available on every route. English is the original language. The visitor may enable the [GTranslate free website widget](https://gtranslate.io/website-translator-widget), which loads its JavaScript from `cdn.gtranslate.net` and requests machine translations of page text via Google. This integration is intended for the eligible, personal non-commercial portfolio; review the provider's terms before using it for commercial sites. The language preference and opt-in are stored locally; disabling translation reloads the original English page without the widget. Internal links in translated mode use full document navigation to allow the widget to load on a clean page. RTL languages set the document direction. No API key is included.

The widget is configured with 103 target language codes plus English, based on the provider’s published language list; the provider controls actual availability. These languages include European, East Asian, Arabic and main Indian languages. More languages (including Assamese, Odia, Konkani and Sanskrit) use a Google-translated copy of the current public route in a new tab. This fallback depends on the external service; navigation and interactive functionality on the proxy may not work. Machine translations are not human-reviewed and are not independent localized SEO routes. PDFs, the introduction video, text inside images and code assets remain their original versions. External scripts can be blocked by the visitor's network or privacy settings, in which case the original English site remains available.

## GitHub Pages

The intended public URL is https://skulbhaje.github.io/portfolio/.

1. Create a repository named `portfolio` under your GitHub account.
2. Push the source code to its `main` branch.
3. Open Settings → Pages, then choose **GitHub Actions** as the source.
4. The included `.github/workflows/pages.yml` builds and deploys the static site, using `NEXT_PUBLIC_BASE_PATH=/portfolio`.
5. To change the repository name, update the base path in the workflow. For a username.github.io root repository remove this environment variable.

The GitHub Pages workflow uses static export, so no server-side API routes or middleware should be added. Use email links or a deliberately configured external service for contact.

### Optional Docker export

The Dockerfile builds the same `/portfolio` static export for GitHub Pages; it does not run a web server or deploy the site. Export the files locally with Docker Buildx:

```bash
docker buildx build --target github-pages --output type=local,dest=./out .
```

GitHub Actions remains the deployment path described above.

## Check before publishing

Review the portrait, contact details, project descriptions and draft technical notes. The site includes email, phone, LinkedIn and GitHub per the owner’s chosen contact preferences. Verify any new article or project claims before publishing.

## Accessibility

Global preferences include 12 themes, accent colors, text size, contrast, readable font, link highlights, spacing, and reduced motion. Command palette, native dialogs, keyboard shortcuts, responsive navigation, and independent demo settings are provided. Automated TypeScript checks do not certify WCAG conformance.
