import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://modestyloom.com',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        // Exclude search pages, 404, or internal utility pages from the sitemap
        const url = page.toLowerCase();
        return !url.includes('/search') && !url.includes('/404');
      },
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        // Ensure category pages and core hub pages have high priority
        if (item.url === 'https://modestyloom.com/') {
          item.changefreq = 'daily';
          item.priority = 1.0;
        } else if (item.url.includes('/categories/')) {
          item.changefreq = 'weekly';
          item.priority = 0.8;
        } else if (item.url.includes('/blog/')) {
          item.changefreq = 'weekly';
          item.priority = 0.7;
        }
        return item;
      }
    })
  ],
  output: 'static'
});
