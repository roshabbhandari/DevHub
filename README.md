# DevHub

DevHub is a responsive browser-based workspace of developer utilities. It is intended to be useful without a DevHub account: ordinary tool inputs are processed by client-side code, while theme, favorite tool IDs, and recent tool IDs are stored in the current browser.

## Tools

DevHub currently includes 17 tools across six categories:

- **Code engineering:** JSON formatter and validator, Base64 encoder/decoder, regular-expression tester, text case toolkit, XML formatter, Markdown preview, and SQL formatter
- **Web development:** HTML/CSS/JavaScript playground and color converter with RGB/HSL and black/white contrast calculations
- **API workspace:** URL component encoder/decoder and HTTP status reference
- **Data utilities:** CSV ↔ JSON converter and Unix timestamp/date converter
- **Security utilities:** UUID v4 generator and SHA-256/SHA-384/SHA-512 digest generator
- **DevOps toolkit:** YAML validator/converter and cron expression explainer with upcoming run previews

Every tool page includes an overview, steps, a practical example, and limitations. The app also includes search, categories, favorites, recent tools, dark/light theme, and About, Contact, Privacy, Terms, Disclaimer, and Cookies & Advertising pages.

## How processing and storage work

The ordinary formatting, conversion, hashing, and reference utilities run in the visitor's browser. DevHub does not submit ordinary tool inputs to a DevHub application API. The Web Playground uses a sandboxed iframe, and the Markdown preview is also isolated in a sandboxed iframe.

The app stores theme preference, favorite tool IDs, and recent tool IDs in browser localStorage. These values are local to the current browser and are not synchronized to a DevHub account. The Google AdSense and Funding Choices scripts are loaded from the document head on page visits, even when no manual ad slot is configured. The hosting provider, Google scripts, and any other external browser services have separate data practices. Visitors should not paste secrets or sensitive personal information into public web tools.

## Google AdSense: account and site requirements

The repository contains an AdSense verification meta tag and loader in `index.html`, a Funding Choices script, and an authorized-seller declaration in `public/ads.txt`. The same publisher identifier must be used consistently in the verification tag, script URL, ads.txt line, and any manual ad-unit configuration.

**Account eligibility is separate from website code.** Google requires an AdSense account holder to be at least 18. If the website owner is under 18, a parent or legal guardian must apply using their own Google Account; if approved, Google pays that adult. Do not use a minor's account or create another account to bypass an age or duplicate-account restriction. Confirm that the publisher ID in this repository belongs to the eligible adult who manages the account.

The presence of verification code, a loader script, or an ads.txt line does not guarantee approval or mean ads are being served. Before ads can be served:

1. Deploy the latest approved source to the final HTTPS domain.
2. Add that exact production domain to the eligible adult account and complete Google's site review.
3. Confirm that the root `/ads.txt` URL returns the authorized-seller line for the account's publisher ID.
4. Configure and publish the appropriate privacy/consent messages under AdSense **Privacy & messaging**. The Funding Choices script alone does not publish a message.
5. Wait until AdSense shows the site as eligible/ready before enabling Auto ads or using real manual ad-unit slots.

For the dashboard's manual ad unit, configure these Vercel project environment variables, then redeploy:

```env
VITE_ADSENSE_CLIENT_ID=ca-pub-1030876896435364
VITE_ADSENSE_ENABLED=false
VITE_ADSENSE_HEADER_SLOT=YOUR_REAL_AD_UNIT_SLOT_ID
VITE_SITE_URL=https://dev-hub-nu-nine.vercel.app
VITE_SUPPORT_EMAIL=YOUR_MONITORED_SUPPORT_EMAIL
```

The manual `AdSlot` is rendered only when a real client ID and slot ID are configured. The verification/loader script in `index.html` is separate and is loaded on page visits. If the adult account uses a different publisher ID, update the verification tag, script URL, ads.txt, and manual-ad configuration together. If using Auto ads only, the manual slot variable can remain empty. Never commit `.env.local`, account passwords, or private credentials. Never click your own ads or encourage visitors to click them.

## Public routes

Tool routes:

`/tools/json-formatter`, `/tools/base64`, `/tools/regex-tester`, `/tools/text-toolkit`, `/tools/url-encoder`, `/tools/uuid-generator`, `/tools/hash-generator`, `/tools/code-playground`, `/tools/csv-json`, `/tools/timestamp-converter`, `/tools/yaml-validator`, `/tools/color-converter`, `/tools/xml-formatter`, `/tools/markdown`, `/tools/sql-formatter`, `/tools/http-status`, and `/tools/cron`.

Information pages: `/about`, `/contact`, `/privacy`, `/terms`, `/disclaimer`, and `/cookies`.

Private browser workspace pages such as favorites, history, and settings are marked noindex and excluded from the sitemap.

## Local development

Requirements: Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

Validation commands:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run preview
npm run test:e2e
```

Install Playwright Chromium once before running end-to-end tests:

```bash
npx playwright install chromium
```

GitHub Actions runs lint, type-checking, unit tests, a production build, and Playwright end-to-end tests on pushes and pull requests to `main`.

## Deploy to Vercel

This repository is a Vite single-page application configured for Vercel.

- Framework preset: **Vite**
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`

The root `vercel.json` rewrites browser routes to `/index.html`, so direct visits and page refreshes on tool and information routes reach the client-side router. Existing static files are served from the build output.

Connect the repository to Vercel and set the following project environment variables for **Production**, then redeploy:

- `VITE_SITE_URL`: the canonical HTTPS origin, without a trailing slash
- `VITE_SUPPORT_EMAIL`: an email address that the owner actually monitors (optional; the public GitHub issue tracker remains available)
- `VITE_ADSENSE_CLIENT_ID`: only the eligible adult account's real public publisher identifier
- `VITE_ADSENSE_ENABLED`: keep `false` until AdSense shows the site as Ready; set `true` only when a manual placement is approved and configured
- `VITE_ADSENSE_HEADER_SLOT`: the eligible adult account's real ad-unit slot identifier; leave empty when manual ads are not used

After deployment, verify these URLs directly:

- `/ads.txt`
- `/robots.txt`
- `/sitemap.xml`
- `/about`
- `/contact`
- `/privacy`
- At least one `/tools/*` route

The runtime canonical metadata uses `VITE_SITE_URL`. The static canonical/social URLs in `index.html` and absolute URLs in `public/robots.txt` and `public/sitemap.xml` currently use `https://dev-hub-nu-nine.vercel.app`; if the production origin changes, update those files too before rebuilding and deploying.

## Scope and limitations

DevHub is currently a client-side tool collection. It does not provide a database, user accounts, cloud synchronization, a server-side code execution environment, database connectivity, project hosting, or production security certification. Formatting and conversion tools do not guarantee that output is correct or safe for every platform. Test important output in its target environment.
