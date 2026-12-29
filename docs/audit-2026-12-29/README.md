# Dream On World website audit

**December 29, 2026 · Local release candidate**

The biggest risks were an expired trip collecting signups, a donation form that could select the wrong recurring plan, and a blog that failed when someone opened a shared link. The changes below are in the local project. Publishing and live account checks are still outstanding.

| View | Phone, 390 px | Desktop, 1280 px |
| --- | --- | --- |
| Missions before | [Live first screen](before-missions-390.webp) | [Live first screen](before-missions-1280.webp) |
| Missions after | [Full page](missions-390.webp) | [Full page](missions-1280.webp) |
| Home after | [Full page](home-390.webp) | [Full page](home-1280.webp) |

## What changed

| Priority | Live finding | Local change |
| --- | --- | --- |
| Critical | On [Donate](https://dreamon.world/donate), one-time and recurring gifts shared the same amount. The subscription code defaulted to the $100 plan when the selection had no match. No live transactions were inspected. | Each change of frequency clears the amount. Checkout requires a valid gift and a matching plan for monthly gifts. Separate [PayPal SDK modes](https://developer.paypal.com/sdk/js/v1/reference/) handle orders and subscriptions. The 5% operating policy remains visible before checkout. |
| High | [Missions](https://dreamon.world/missions) invited signups for July 2026 and showed $8,000 still needed. The specific application showed no trip details in the public check. | Removed the expired appeal, deadline and signup. Link directly to the [GoMethod directory](https://dreamon.gomethod.app/!/) and offer a prefilled trip inquiry. No future dates were confirmed. |
| High | A direct GET of [Blog](https://dreamon.world/blog) redirected to `/blog/` and returned 403 in Chromium and curl. The real photo directory took precedence over the app fallback. | Generate a blog index and HTML files for all five stories. Keep the photo directory intact. Both spellings of the blog URL work locally. |
| High | The [newsletter](https://dreamon.world/#newsletter) declared success after one second regardless of the Mailchimp response. | Mailchimp displays the result. The [contact form](https://dreamon.world/contact) now prevents duplicate submits, keeps failed messages and gives a direct email fallback. |
| High | [robots.txt](https://dreamon.world/robots.txt) and [sitemap.xml](https://dreamon.world/sitemap.xml) returned the app HTML. Unknown links returned 200 and an empty screen. Rendered pages lacked descriptions and canonical URLs. | Added crawl instructions, a generated 14-URL sitemap, route-specific titles, descriptions, canonical and social tags, organization and story structured data, and a 404 page with recovery links. Search and social metadata are in the initial response. Body content still requires JavaScript. |
| Medium | The [homepage](https://dreamon.world/) repeated impact figures, omitted wells from its campaign list and reported five countries while the globe named six places including the US. Several pins lacked valid destinations. The Honduras domain failed DNS lookup. | Use one dated source for all counts. Link all three campaigns. Describe where the ministry has served without asserting a disputed country total. Offer keyboard-friendly country buttons, a working Honduras story link and the optional 3D globe. |
| Medium | The [campaign list](https://dreamon.world/campaigns) relied on JavaScript click handlers. [Wells](https://dreamon.world/campaigns/wells) displayed 3% for 5 of 200. | Use ordinary links and show 2.5%. [Churches](https://dreamon.world/campaigns/churches), [people](https://dreamon.world/campaigns/people) and wells have related stories, project inquiries and a general giving link. No restricted gift designation is promised. |
| Medium | Every entry page loaded a large bundle including the globe. The PayPal provider ran globally. | Delay the globe until requested and load checkout after selection. Split article rendering and donation code from the initial download. Serve compressed WebP copies of existing photos and lazy-load below-the-fold images. |

## Story archive

The original URLs and publication dates remain. Historical accounts describe what the team reported at publication.

- [Pakistan preview](https://dreamon.world/blog/pakistan-2026-answering-the-call) now identifies the trip as past, points to the recap and no longer asks readers to fund that departure.
- [March 2026 letter](https://dreamon.world/blog/grateful-for-pakistan-believing-for-brazil) preserves the Pakistan report and gives historical context for May’s Brazil plans. Removed the expired appeal and unsupported political superlatives. Corrected photos that had been attached to the wrong sections.
- [Brazil](https://dreamon.world/blog/brazil-igniting-purpose) now links to the verified [Brazil ministry site](https://www.dreamonbrazil.com/) instead of a broken relative URL.
- [Honduras](https://dreamon.world/blog/hope-in-honduras) directs new volunteers to Missions. [Feeding the Future](https://dreamon.world/blog/feeding-the-future) describes past service without advertising an unconfirmed daily schedule.

## What to confirm before release

1. **Giving and communications.** Confirm the current check payee, Wapakoneta mailing address, 5% retention policy and six PayPal plan amounts in the merchant account. Confirm that the [Mailchimp audience](https://world.us13.list-manage.com/subscribe?u=4aef1c3aa32e524cd2e029692&id=ffbff3fa9e) is still the intended one. Its public form title is “Dream On Construction Page Signup.” Rename the hosted form if the audience is correct. Verify EmailJS delivery with an authorized test recipient. The local checks did not send or charge anything.
2. **Impact and consent.** The [June update](https://github.com/dreamonglobal/world/commit/003ab55) reported 285,000 people reached, 12 crusades, 7 churches and 5 wells. Refresh these together in `src/campaigns.ts` when an approved report arrives. Verify project cost estimates, staff roles, photo permissions and consent for named personal testimonies before promoting those stories again. No new claims, portraits or trip results were sourced externally.
3. **Hosting.** Deploy all of `dist/` including `.htaccess` and nested HTML. Verify the host allows the included Apache directives. Purge cached blog redirects and 403s. Confirm GET responses for `/blog`, `/blog/`, a story, `/donate`, `/robots.txt`, `/sitemap.xml` and a missing URL. The last should return 404. The live HTTP and www variants also served content. Configure a single redirect to the HTTPS apex at the host after checking proxy settings.
4. **Visibility.** Submit the sitemap and inspect representative URLs in Search Console. Public search results alone could not establish index coverage. No analytics, account dashboards or real-user performance measurements were available. No tracking was added.

## Highest-value next improvements

- **Publish a dated field update.** Lead with one verified outcome from Brazil or Honduras and a photo cleared for reuse. The newest published account is from March 2026. Keep projected attendance and actual attendance separate.
- **Give volunteers a trip brief when applications open.** Include dates, deadline, cost, inclusions, eligibility, a typical day, the local partner and a named contact. [Lifeline](https://lifeline.org/trips-honduras) pairs availability with preparation information. [Casas por Cristo](https://casasporcristo.org/honduras-mission-trips/) separates group and individual registration. [Heaven’s Reach](https://www.heavensreach.org/teams) describes logistics, and [World Gospel Outreach](https://www.wgoreach.org/opportunities) spells out volunteer requirements. Confirm Dream On’s own details before adding any of these.
- **Build donor confidence.** Link an approved annual impact and financial report, explain whether restricted gifts are possible, and publish an accurate privacy notice covering the contact, donation and mailing-list providers. Review the audience title and third-party handoffs quarterly.
- **Measure outcomes.** Track completed trip inquiries and confirmed gifts separately from directory clicks and checkout starts using approved aggregate reporting. Check the gap after 30 days. Avoid sharing names, email addresses, messages or payment information with analytics services.

## Verification and maintenance

Based on the [June 17 master revision](https://github.com/dreamonglobal/world/commit/a824fa65e110e21dbbf3544b817c55c875cfb9b8). The previous local audit branch was from February and lacked later updates. No live deployment was performed.

- Inspected all 14 live destinations at 390 px, with additional desktop checks of home, missions, blog and giving. Reviewed the public GoMethod, Mailchimp and Brazil destinations without submitting information.
- Tested the production build through local Apache. Chromium coverage included 320, 390, 768, 844 landscape and 1280 px, plus two missing URLs. Verified page headings, images, metadata, links, status codes and horizontal reflow. Mobile WebKit covered all 14 pages and the menu-to-campaign-to-giving journey.
- Automated axe checks covered 390 and 1280 px plus open menu and monthly giving states. No violations were reported. Keyboard checks covered skip navigation, menu focus and Escape. This was not a full screen-reader or accessibility certification.
- Locally intercepted PayPal, EmailJS and Mailchimp requests. Exercised valid and invalid amounts, frequency changes, simulated pending and completed captures, subscription approval, script failure, failed and successful contact responses, newsletter form routing, browser Back, archive links and country selection.
- Initial app JavaScript decreased from 2,702,437 to 235,327 uncompressed bytes, about 91%. These are bundle sizes. Actual load time depends on the device and network. The optional globe still downloads about 1.73 MB before compression and uses a third-party texture. The build also flags outdated browser compatibility data.
- Run `npm run dev` for development, `npm test` for the regression suite, `npm run lint` for lint, and `npx tsc --noEmit -p tsconfig.app.json` and `npx tsc --noEmit -p tsconfig.node.json` for TypeScript. Use `npx nx build --skip-nx-cache` for a fresh release build. Real service settings remain in the production source. Intercept requests for local tests.
- To add stories, follow the existing Markdown front matter format in `src/posts`. Keep dates quoted and use `YYYY-MM-DD` or `YYYY-MM` if only the month is known. Include a plain-language summary and image. The build updates the sitemap and sharing tags automatically.
