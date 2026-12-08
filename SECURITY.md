# Security notes

## Current implementation

- DevHub does not send ordinary tool inputs to a DevHub application API. Browser extensions, hosting infrastructure, and third-party scripts have separate data practices.
- Hashing and UUID generation use the browser Web Crypto API.
- The web playground uses an iframe with `sandbox="allow-scripts"` and does not grant same-origin or form permissions.
- The Markdown preview is also rendered in a sandboxed iframe.
- The app does not execute shell commands or arbitrary code on an application server.
- Sensitive values should not be placed in browser local storage; the app persists only theme preference, favorite tool IDs, and recent tool IDs.
- CSV, YAML, timestamp, and color utility processing happens in browser code and does not call a DevHub application API.
- The Google AdSense and Funding Choices scripts are included in `index.html` and are requested when a visitor loads the site, even when no manual ad slot is configured. The dashboard's manual `AdSlot` component stays hidden unless `VITE_ADSENSE_ENABLED=true`, a publisher client ID, and a real slot ID are configured. Keep this flag disabled until AdSense marks the site Ready. Script presence does not mean the site is approved or that ads are being served.
- Publisher IDs and `VITE_*` values are public client-side configuration, not secrets. Never place passwords, private API keys, or other credentials in `VITE_*` variables.

## Third-party requests and privacy

Because the AdSense and Funding Choices scripts are loaded from Google domains, a visitor's browser makes requests to Google when loading DevHub. Google processes those requests under its own terms and privacy documentation; cookies, similar identifiers, and advertising behavior depend on Google's configuration, consent choices, region, and browser settings. The site's Privacy and Cookies pages must be kept consistent with the live account configuration.

The hosting provider also receives ordinary web requests and may retain operational logs. Do not describe DevHub as a site that makes no third-party requests or collects no information.

## Before adding network features

Any API request proxy must validate URLs, resolve and block private/link-local addresses, restrict redirects, enforce timeouts and response-size limits, authenticate where required, and apply rate limits. Never expose server credentials in client bundles.

Any account system must use a maintained password hashing library, secure HTTP-only sessions, CSRF protection where applicable, explicit authorization checks, and verified email/reset flows only when a real email provider is configured.

## Static deployment

The production build is a client-side Vite application. The Vercel configuration must rewrite browser routes to `/index.html` while allowing actual static files to be served. Netlify and other static hosts need their own SPA fallback configuration; `public/_redirects` provides the Netlify-style fallback.
