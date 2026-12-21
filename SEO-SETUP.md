# SEO and Cloudflare Pages setup

## Domain configuration

The custom domain is not set yet. `seo-config.js` contains the marked `https://YOUR_CUSTOM_DOMAIN` placeholder. Leave it unchanged until the domain is connected; runtime canonical and social URLs then use the hostname serving the site. After buying and connecting the domain, replace the placeholder with the exact HTTPS origin, for example `https://www.example.com` (no path or trailing slash).

Before go-live, use Find/Replace All across the project to replace the token `YOUR_CUSTOM_DOMAIN` with your actual hostname (for example, `www.example.com`, without `https://`). This updates the static HTML social/canonical/JSON-LD values, the SEO config, `robots.txt`, and `sitemap.xml`. The sitemap intentionally lists only `/`: this project currently renders one homepage, while the many nested HTML files are identical shell pages, not separate content pages. Cloudflare redirects route those legacy URLs to the matching homepage section or the homepage. Add a URL to the sitemap only after it has its own unique, useful page content and canonical URL.

## Cloudflare Pages

1. In Cloudflare, create a Pages project and connect the repository (or upload the site).
2. Use the repository root as the output directory. No build command is required; this is a static site. `package.json` and `server.js` are only for local preview.
3. Deploy, then add the purchased domain in Pages ? Custom domains and follow Cloudflare's DNS instructions. Keep HTTPS enabled.
4. Replace the sitemap and robots placeholders, and optionally set `seo-config.js` to the exact custom HTTPS origin. Redeploy.
5. Check `/`, `/robots.txt`, `/sitemap.xml`, `/404.html`, and a legacy route after deployment.

## Google Search Console

1. Add the custom domain property in Google Search Console and complete DNS verification.
2. Open Sitemaps, enter `sitemap.xml`, and submit it.
3. Use URL Inspection on the homepage to request indexing after the live canonical and sitemap use the real domain.

## Business information and schema

The organization data uses only information present in the project: SRS Engineering, its supplied email and phone, July 2017 founding date, and Ambernath address. No reviews, certifications or client claims are added. The homepage is the only current service page, so service structured data is attached there; add breadcrumbs when standalone pages with real unique content are created.

## Security

Cloudflare Pages serves static files and does not need the local Node preview server. `_headers` enables basic browser security headers. Keep form submissions client-side through WhatsApp unless a secure, maintained backend is introduced; never put API secrets in frontend files.

## Existing animation asset host

The hero animation currently requests its numbered WebP frames from the existing `https://fabtechcleanroom.com/hero/v3-2k/` host; those numbered frames are not present in this repository (only the poster is local). Confirm that this host will remain available after deployment. If it will not, copy the desktop and mobile frame sets into the project or provide the future HTTPS asset origin before changing the animation URL. The local poster remains available as a fallback.
