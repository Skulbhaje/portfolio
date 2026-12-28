# Shailendra Kulbhaje | Engineering portfolio

Next.js App Router · TypeScript · local fonts · custom CSS design tokens · static export.
All content is static. No backend, account, analytics, or external API is needed. Preferences are stored only on the current device.

## Local development

Requires Node.js 22+ and npm.

```bash
npm ci
npm run dev
npm run check
npm run build
```

The static production build is in `out/`. Use the build output with any static web host.

## Content updates

- `src/content/profile.ts`: name, role, headshot, email, phone, social URLs, summary, experience, skill groups, learning topics, education.
- `src/content/about.ts`: introduction video and poster paths, and LinkedIn recommendation excerpts. The MP4 and WebP poster are self-hosted in `public/media/`.
- `src/content/projects.ts`: project summaries, case study details, tags, categories, status.
- `src/content/articles.ts`: draft technical notes, sections, article URLs.
- `src/content/resources.ts`: learning PDF titles, categories, descriptions, filenames, page counts and file sizes.
- `public/learning-pdfs/`: the original PDF files used by the resource library and reader.
- `src/content/navigation.ts`: main navigation.
- `src/lib/themes.ts`: available theme and accent metadata, preference defaults.
- `src/styles/globals.css`: actual theme tokens, typography, reusable styles and responsive layouts.
- `public/headshot.webp`: professional portrait. Replace with a square WebP image if desired.
- `src/components/`: reusable visual components, global shell, accessibility settings, command palette, project catalog and interactive lab.
- `src/app/`: route entry points.

The project case study previews are concept illustrations; they do not depict actual proprietary client interfaces. Technical notes are original draft content, not claims of prior publication. No public open-source activity is claimed unless verified.

## Learning resource library

The Learning page links to `/learning/resources/`; each entry has its own static reader route and direct download. To add a document, place a PDF in `public/learning-pdfs/` with a URL-safe filename and add its metadata to `src/content/resources.ts`. The application generates the library and reader routes from the same data.

The viewer renders pages locally using PDF.js and a version-matched worker copied into `public/pdfjs/` by the prebuild/predev script. Generated reader assets are not committed. No third-party viewer or runtime service is required. The reader includes page navigation, page-number jump, zoom and extracted page text; the original document is downloadable unchanged. PDF content is published publicly through Pages, so only include files you are allowed to redistribute.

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
