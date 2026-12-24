# Legendary Mobile Detailing SEO Audit

**Reviewed:** December 24, 2026 · **Site:** [https://lmd.autos](https://lmd.autos)

## Summary

The site had useful service and pricing content, but its production HTML gave crawlers the same JavaScript app shell on every route. Canonicals and social URLs pointed to the temporary Vercel hostname, and requests for `robots.txt` and `sitemap.xml` also returned that shell. These issues are fixed and deployed.

The current site is technically easier for search engines and AI crawlers to read. Rankings and AI citations cannot be guaranteed; they depend on competition, business profile quality, customer evidence, links, and ongoing site performance.

## Changes deployed

- Pre-rendered the home, services, about, service-area, gallery, and quote pages as separate HTML documents. Each page now has its own title, description, canonical, Open Graph, and Twitter metadata.
- Replaced temporary Vercel URLs with `https://lmd.autos`.
- Added permanent Vercel redirects from `www.lmd.autos` and the production `.vercel.app` hostname to `lmd.autos`, preserving page paths.
- Added a public `robots.txt` and an XML sitemap listing the five indexable pages.
- Added conservative Organization structured data with the business name, published phone and email, services, and the three stated service areas.
- Added service and area-served structured data to the services page.
- Added resized WebP versions of the on-page logos and reserved the originals for social previews and schema.
- Made the home hero a high-priority responsive image with smaller width and quality variants, instead of a single 2200-pixel CSS background request.
- Added a real custom 404 page and removed the catch-all rewrite that made unknown URLs look like successful pages.
- Removed sample-looking empty gallery cards. The gallery is marked `noindex` until real work photos are available.

## Verification

- `pnpm build` completed successfully.
- Live checks after deployment returned HTTP 200 and server-rendered page content for all six site routes.
- Live `robots.txt` and `sitemap.xml` returned HTTP 200.
- A nonexistent URL returned HTTP 404 with the custom not-found page.
- Page canonicals point to `lmd.autos`; the gallery is `noindex,follow` while it has no real portfolio photos.

## Remaining priorities

1. **Connect the quote form.** The form is currently disabled and tells visitors that online requests are not sending. It is the clearest conversion issue. Finish the email service connection and verify a real request end to end.
2. **Add real portfolio evidence.** Add genuine before/after photos with accurate descriptions and useful alt text. Then remove `noindex` from the gallery and add it back to the sitemap.
3. **Complete local business signals.** Confirm the Google Business Profile is verified, accurately categorized as a mobile detailing service, and uses the same name, phone, site URL, and service areas as the site. Keep the address hidden if this is a home-based service-area business. Ask for genuine customer reviews and respond to them.
4. **Keep business facts current.** Publish service hours, the exact service radius or additional areas, and any business address only after the owner confirms what should be public. The site currently names Beaufort, Port Royal, and Lady’s Island.
5. **Measure search and performance.** Verify the domain in Google Search Console, submit `https://lmd.autos/sitemap.xml`, and review indexing and queries after Google recrawls. No Search Console data or Core Web Vitals measurements were available in this audit.
6. **Reduce image weight.** The two current logo PNG files are about 875 KB and 600 KB. Produce smaller WebP/AVIF derivatives for on-page use while retaining a suitable social preview image, then measure mobile Core Web Vitals.

## Structured data note

The site does not publish a physical business address. The markup therefore describes the organization and service areas without inventing a street address. Google’s LocalBusiness rich-result documentation lists a PostalAddress as required for that result type; an Organization entity is safer until there is an owner-approved address appropriate to publish. Do not add fabricated ratings, reviews, hours, or service locations.

## Search and AI guidance

There is no reliable “AI ranking” switch or guaranteed markup. Google says its generative search features use core Search systems and recommends useful, original information, clear pages, and standard technical SEO. The pre-rendered route content and accurate entity details support that foundation; real work photos, customer evidence, and a working quote path are the most valuable remaining improvements.

## References

- [Google Search guidance for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google Local Business structured data requirements](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Vercel custom 404 pages](https://vercel.com/docs/routing/custom-404-pages)
