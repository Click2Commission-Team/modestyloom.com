import type { APIRoute } from 'astro';

const getRobotsTxt = (sitemapURL: string, sitemapIndexURL: string) => `User-agent: *
Allow: /

# Disallow Tag Archives
Disallow: /tag/
Disallow: /tags/
Disallow: /tag/*
Disallow: /tags/*

# Disallow Query Pages and URLs containing or ending with ?
Disallow: /*?*
Disallow: /*?
Disallow: /?*
Disallow: /?

# Disallow Internal Search
Disallow: /search/
Disallow: /search/*

# Allow Categories, Blog, and Machine Discovery
Allow: /categories/
Allow: /categories/*
Allow: /blog/
Allow: /blog/*
Allow: /llms.txt
Allow: /llms-full.txt

Sitemap: ${sitemapURL}
Sitemap: ${sitemapIndexURL}
`.trim();

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site ? site.toString() : 'https://modestyloom.com/';
  const sitemapURL = new URL('sitemap.xml', siteUrl).href;
  const sitemapIndexURL = new URL('sitemap-index.xml', siteUrl).href;

  return new Response(getRobotsTxt(sitemapURL, sitemapIndexURL), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

