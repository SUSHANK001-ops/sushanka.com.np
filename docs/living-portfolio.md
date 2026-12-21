# Updating the portfolio

- Publish a personal entry with the existing blog editor. Enter Journal in Category. The entry appears in /journal, /life, the RSS feed and the existing blog. The homepage combines the three newest journal entries and milestones. Use the editor only for material you want to publish.
- Other published categories appear under Writing on /life and in the homepage blog section. Dates come from dateposted, with createdAt as fallback. The dashboard and /now use the latest published entry across categories.
- Edit focus and its date in data/journey.ts when your priorities change. The GitHub date on /now is fetched separately for CloudNativeOps and omitted if unavailable.
- Add milestones to the same file with a unique id and a date (YYYY, YYYY-MM or YYYY-MM-DD). Use a public source or an internal page as the link. Avoid private details and check permissions before sharing personal stories.
- The first four entries in data/config.ts are featured on the homepage. Existing projects remain on /projects.
- RSS is at /feed.xml and the sitemap is at /sitemap.xml. Cached pages may take a minute to refresh after publication, the sitemap up to an hour. Check the dates, first-person copy, links, mobile navigation and an actual published Journal entry in preview before merging.
