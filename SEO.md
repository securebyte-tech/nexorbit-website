# Search engine setup — NexOrbit

After deploying this update:

1. Open https://search.google.com/search-console and add the Domain property nexorbit.tech. Copy the exact Google-provided TXT record into Hostinger DNS (do not replace existing MX, SPF, DKIM, DMARC or website records). If already verified, reuse the existing property.
2. Submit https://nexorbit.tech/sitemap.xml in Sitemaps and inspect the homepage and six service URLs. Request indexing for important new or changed URLs if appropriate.
3. Open https://www.bing.com/webmasters/ and import the verified Google Search Console property or verify directly. Submit the same sitemap.
4. Test the homepage and service pages using https://search.google.com/test/rich-results and https://validator.schema.org/ . Structured data does not guarantee rich results.
5. Check https://pagespeed.web.dev/ for mobile and desktop after deployment. Record actual results before claiming performance gains.
6. Verify public HTTP responses for all sitemap URLs, icons, logo files and redirects; check index coverage and search performance in both dashboards.

Do not add fabricated ratings, physical office locations, prices, verification codes or client reviews. This change does not modify the Content-Security-Policy or DNS. Search ranking and indexing are not guaranteed.

## Service content review — 14 December 2026

The six service pages explain common project scenarios, possible deliverables and the information needed to prepare a quotation. Scopes remain subject to agreement. Their existing concept demos illustrate features; they are not evidence of client work or measured business results.

The following are editorial search themes based on the actual service scopes. They are not measured keyword volumes or ranking forecasts.

| Service page | Relevant search themes | Information a prospective client needs |
| --- | --- | --- |
| Web development | Business websites, academy websites, landing pages | Page scope, content, inquiry flow, domain and hosting responsibilities |
| Graphic design | Logo design, brand identity, social media design | Asset list, intended use, dimensions, revision scope and export formats |
| AI automation | Business workflow automation, data processing, AI assistants | Existing workflow, data inputs, app compatibility, human review and running costs |
| Software development | Custom business software, dashboards, management systems | Users, workflows, records, integrations, acceptance criteria and handover |
| Cybersecurity | Website security review, account protection, security hardening | Authorized assets, review boundaries, access arrangements and actionable findings |
| IT support | Computer troubleshooting, software setup, remote IT support | Device and system details, symptoms, prior troubleshooting and session scope |

Pakistan and international availability reflect the existing site positioning. Do not add city-specific offices, local business schema or location landing pages without verified business details and useful distinct content.

### Review after publication

- Check the published pages, package inquiry links and mobile layout before requesting another crawl.
- Use Search Console URL Inspection to distinguish a page being accessible from it being indexed. Avoid repeatedly resubmitting the same URL.
- Review indexing and page/query impressions after roughly one week, then compare longer periods as data accumulates. A week is a review interval, not an indexing or ranking deadline.
- Separate branded searches for NexOrbit from service-related searches. Compare clicks, impressions and actual inquiries; do not claim improvement based only on a few impressions or an isolated average position.
- Keep fictional `/demos/` pages excluded with their existing `noindex` directives. Correct redirect sources and canonical variants do not need separate indexing.

References: [Helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [page titles](https://developers.google.com/search/docs/appearance/title-link), [search snippets](https://developers.google.com/search/docs/appearance/snippet), [recrawl requests](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
