# Impact maintenance

This is a local review draft. Do not deploy until the supplied recovery directory has been imported and the counselling URL has been confirmed. The homepage remains the artist website; only an Impact disclosure menu and its supporting files were added.

## Pages and configuration

- `impact/mission.html`: supplied story and mission. Only this page can show a fundraising button.
- `impact/recovery.html`: supplied introduction and searchable/collapsible recovery directory.
- `impact/mental-health.html`: supplied introduction, counselling link and immediate help.
- `data/impact-config.json`: set `backaBuddyCampaignUrl` to the final HTTPS campaign URL. Blank, invalid, non-BackaBuddy, credential-bearing and non-campaign links keep the button hidden. No payment service is created. Supported paths are `/campaign/<slug>` and `/champion/project/<slug>`; confirm the final campaign before changing configuration.
- `data/recovery-resources.json`: the seven categories are fixed by the brief. `organisations` is empty because the source attachment was missing. No fictional entries are shipped. Set `sourceStatus` to `imported` only after importing/reviewing the supplied source. Do not set `lastReviewed` until that review actually happens.

## Organisation schema

Each entry needs a unique `id`, `name`, and valid `categoryId`. Optional fields (omit missing information): `location`, `phones` (array), `emails` (array), `meetings` (text including timezone when supplied), `website`, `contactForm`, `costEligibility`, `notes`, `whatsapp`, `whatsappConfirmed` (true only with explicit confirmation), `reviewedAt` (YYYY-MM-DD), `reviewMethod` and `sourceUrl`.

Search covers name, location and the category name, ignoring letter case and accents. Search and category filters combine. Browser rendering uses text nodes rather than HTML for source fields. Unapproved URL schemes are not linked. WhatsApp links require both a confirmed flag and a valid number. Invalid directory structure fails closed with an accessible message and the separate immediate-help contacts remain visible.

Maintain the distinctions between free rehabilitation, subsidised services, private treatment and peer support. Never infer meeting costs, eligibility, available beds, professional credentials or missing contact details.

## Online review on 8 December 2026

- Cellphone emergency 112 and ambulance 10177: https://www.westerncape.gov.za/health-wellness/know-who-you-can-call-emergency
- SADAG Suicide Crisis Line: checked with the local helpline lookup tool and SADAG's official site https://www.sadag.org/ . The explicit lookup links are retained in the HTML.
- These were researched online, not confirmed by telephone. Recheck the sources before any future publication/update and update the visible review date only after doing so.
- User-supplied counselling destination `https://kaylinnelcouncelling.co.za` failed DNS lookup during this review. Retained exactly as instructed; requires user confirmation before deployment. No replacement URL has been guessed.

## Review and deployment

Baseline tag: `impact-baseline-20261208`. Work branch: `impact-review-20261208`. Existing GitHub Pages deployment is based on `main`. This work has not been pushed or deployed. No new Site, domain, donation provider, or account was created.

Local test fixtures and preview/test utilities live outside this repository. Do not copy synthetic fixture entries into the production directory.

## Validation completed on 8 December 2026

Automated checks pass for structured search/filter combinations, case/accent matching, safe contact/URL rendering, campaign gating, local links/anchors, page metadata and preservation of the existing homepage main/footer and original stylesheet. Browser checks covered the native Impact menu, keyboard Tab/Enter/Escape, mobile navigation, collapsible categories, combined search/filter and no-result/clear states, explicit-only WhatsApp, harmless rendering of untrusted text, hidden campaign button, return to music/platform chooser, and the existing Follow menu.

Layouts were checked at measured CSS widths of 390, 768 and 1280 pixels, with no horizontal document overflow. Core text and disclosure links use high-contrast colours with visible keyboard focus. This is a targeted accessibility check, not a formal accessibility certification. No test email or telephone call was sent or placed.

HTTP link checks returned 200 for YouTube, Spotify, Apple Music, Facebook, Instagram, Western Cape Government and SADAG. The supplied counselling hostname returned ENOTFOUND. A successful HTTP response does not confirm an organisation's current services or account content.
