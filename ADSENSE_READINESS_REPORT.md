# DevHub AdSense Readiness Report

**This is a repository/code audit, not an AdSense approval.** Google makes the final site and account decision independently. No code change can guarantee approval.

## Rejection diagnosis

**Exact rejection reason: UNKNOWN.** The project owner supplied Google's general “Your AdSense account wasn't approved” help article, not the specific status shown in the AdSense Sites page or the rejection email. That article lists several different causes; it does not establish which one applies to DevHub.

The owner must check the exact AdSense Sites status and the rejection email. A duplicate-account or age-eligibility issue is account-level and cannot be repaired by changing website code.

## Repository findings

| Area | Status | Evidence / remaining action |
| --- | --- | --- |
| Developer utilities | IMPLEMENTED | The repository lists 17 browser-based tools across six categories. Review the live experience manually. |
| Tool-specific guidance | IMPLEMENTED | Each tool has an overview, instructions, example, and limitations note in `src/components/ToolGuide.tsx`. |
| Essential information pages | IMPLEMENTED | About, Contact, Privacy, Terms, Disclaimer, and Cookies & Advertising pages are linked in the footer. Owner must confirm accuracy and supply a monitored email if desired. |
| AdSense verification | CODE PRESENT | Verification meta tag and loader are in `index.html`. Confirm publisher ownership and the live page source. |
| AdSense script behavior | VERIFIED IN SOURCE | The AdSense and Funding Choices scripts in `index.html` load on page visits. Manual ad placements are opt-in, visibly labelled, separated from the tool grid, and remain hidden unless `VITE_ADSENSE_ENABLED=true` plus valid publisher and slot IDs are configured. |
| ads.txt | FILE PRESENT | `public/ads.txt` contains a publisher line. Confirm it matches the eligible adult account holder's publisher ID and is reachable at the production root. |
| Consent configuration | ACCOUNT ACTION REQUIRED | A Funding Choices script is present, but the script alone does not publish a consent message. Configure and publish the applicable message in AdSense Privacy & messaging. |
| Search metadata | IMPLEMENTED | Runtime route metadata exists. The Vercel origin is currently hardcoded as the canonical origin unless updated in configuration. |
| Sitemap and robots.txt | IMPLEMENTED | Public files exist and list public tools/information pages. Verify the live files and domain before review. |
| Vercel deep links | HARDENED IN THIS CHANGE | A root `vercel.json` SPA rewrite is added so browser routes are served through `index.html`. Confirm after deployment. |
| Automated CI | CONFIGURED | `.github/workflows/ci.yml` defines lint, typecheck, unit tests, build, and Playwright checks. Verify the current branch's actual Actions run before release. |
| Vercel deployment | STATUS CHECK PRESENT | The latest main commit had a successful Vercel status check. This audit did not independently verify live page content, direct tool-route responses, or root crawler files. |
| Accessibility audit | NOT VERIFIED | Run Lighthouse and axe on the deployed site and record actual results. |
| AdSense site approval | NOT VERIFIED | Check the AdSense Sites page; only Google can mark the site Ready. |

## Content and navigation review

DevHub includes 17 browser-based utilities across six categories. Each tool page displays a specific guide with an overview, usage steps, an example, and a note about limitations. The homepage explains the scope of the workspace, browser-side processing, and local preferences. Public information pages are linked in the footer.

The private favorites, history, and settings pages are marked noindex. Public tool pages should be reachable without account registration. The application uses client-side routing; the Vercel rewrite is required for direct visits and refreshes on nested paths.

These are repository observations. They do not prove that Google has crawled or accepted the live content.

## Privacy and processing

The application stores theme preference, favorite tool IDs, and recent tool IDs in browser localStorage. Ordinary formatting, conversion, hashing, and reference-tool inputs are processed by client-side code and are not submitted to a DevHub application API. The Web Playground and Markdown preview use sandboxed iframes.

The AdSense and Funding Choices scripts are present in the document head and load on page visits, independently of whether a manual ad slot is configured. Therefore, the site makes third-party requests to Google. Google's own terms and privacy documentation govern the data it processes. The hosting provider also receives ordinary web requests and may maintain operational logs. The public Privacy and Cookies pages must match the live account, consent, regional, and advertising configuration.

## Publisher/account checks — owner required

- Google requires the AdSense account holder to be at least 18. If the site owner is under 18, a parent or legal guardian must apply using their own Google Account; Google pays the adult account holder if approved.
- Confirm that the publisher ID in `index.html`, `public/ads.txt`, and any manual ad configuration belongs to that eligible adult account holder.
- Do not create another AdSense account to work around a duplicate-account restriction.
- The exact account rejection reason must be read in AdSense or from Google's email.
- A site code update cannot resolve account identity, age, duplicate-account, payment-profile, or account-termination issues.

## Deployment checklist

1. Confirm the actual AdSense account holder is eligible and that the publisher ID belongs to that adult account.
2. Deploy the intended branch to the final HTTPS domain.
3. Set `VITE_SITE_URL` to the canonical production origin and rebuild.
4. Verify the production homepage and several direct tool routes, including refresh behavior.
5. Verify `/ads.txt`, `/robots.txt`, and `/sitemap.xml` at the exact production origin.
6. Verify the publisher verification meta tag in the live HTML source.
7. Confirm Google advertising crawlers are not blocked by robots rules or hosting access controls.
8. Configure and publish the appropriate consent messages in AdSense Privacy & messaging.
9. Confirm the Privacy and Cookies pages accurately describe the live scripts and consent setup.
10. Run Lighthouse and axe; inspect real mobile and desktop behavior.
11. Read the actual rejection status, fix that specific issue, and request review only after the live site is complete.

## Verification commands

Run these from the repository root before deployment:

```bash
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
npm run preview
npm run test:e2e
```

The current source includes a CI workflow for the same core checks. Report a check as passed only when its workflow run completed successfully for the release commit.

## Official references

- [AdSense eligibility requirements](https://support.google.com/adsense/answer/9724)
- [Your AdSense account wasn't approved](https://support.google.com/adsense/answer/81904)
- [Pages ready for AdSense](https://support.google.com/adsense/answer/7299563)
- [What to do when your site is not ready to show ads](https://support.google.com/adsense/answer/12176698)
- [AdSense program policies](https://support.google.com/adsense/answer/48182)
- [Connecting a site to AdSense](https://support.google.com/adsense/answer/7584263)
