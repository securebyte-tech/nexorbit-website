# Search engine setup — NexOrbit

After deploying this update:

1. Open https://search.google.com/search-console and add the Domain property nexorbit.tech. Copy the exact Google-provided TXT record into Hostinger DNS (do not replace existing MX, SPF, DKIM, DMARC or website records). If already verified, reuse the existing property.
2. Submit https://nexorbit.tech/sitemap.xml in Sitemaps and inspect the homepage and six service URLs. Request indexing for important new or changed URLs if appropriate.
3. Open https://www.bing.com/webmasters/ and import the verified Google Search Console property or verify directly. Submit the same sitemap.
4. Test the homepage and service pages using https://search.google.com/test/rich-results and https://validator.schema.org/ . Structured data does not guarantee rich results.
5. Check https://pagespeed.web.dev/ for mobile and desktop after deployment. Record actual results before claiming performance gains.
6. Verify public HTTP responses for all sitemap URLs, icons, logo files and redirects; check index coverage and search performance in both dashboards.

Do not add fabricated ratings, physical office locations, prices, verification codes or client reviews. This change does not modify the Content-Security-Policy or DNS. Search ranking and indexing are not guaranteed.
