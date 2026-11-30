import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';
import { authors } from '../data/authors.js';
import { siteConfig } from '../data/site.js';

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = (site ? site.toString() : siteConfig.url || 'https://modestyloom.com').replace(/\/$/, '');
  
  // Dynamically load all blog posts and sort by date descending
  const allPosts = await getCollection('blogs');
  const sortedPosts = allPosts.sort(
    (a, b) => new Date(b.data.publishedDate).getTime() - new Date(a.data.publishedDate).getTime()
  );

  const lines: string[] = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `${siteConfig.tagline}. ModestyLoom bridges the elegance of high-fashion editorial journalism with modern modest silhouettes, seasonal catwalk analysis, capsule wardrobe blueprints, menswear, beauty, and craftsmanship analyses.`,
    '',
    '## Core Pages',
    `- [Home](${siteUrl}/): The main editorial showcase featuring lead stories, trending edits, and lookbooks.`,
    `- [Editorial Journal](${siteUrl}/blog/): Comprehensive archive of all ${sortedPosts.length} in-depth fashion guides, trend dissections, and styling blueprints.`,
    `- [Categories Directory](${siteUrl}/categories/): Complete index of all editorial fashion pillars and styling collections.`,
    `- [About ModestyLoom](${siteUrl}/about/): Editorial philosophy, fabric evaluation standards, and leadership team.`,
    `- [Editorial Contact](${siteUrl}/contact/): Editorial desk, story pitches, and reader correspondence.`,
    `- [Privacy Policy](${siteUrl}/privacy-policy/): Privacy terms and digital data practices.`,
    `- [Terms & Conditions](${siteUrl}/terms-and-conditions/): Copyright notices, terms of use, and editorial guidelines.`,
    '',
    '## Editorial Categories',
    ...categories.map(cat => 
      `- [${cat.name}](${siteUrl}/categories/${cat.slug}/): ${cat.description} (Topics: ${cat.subcategories.slice(0, 5).join(', ')})`
    ),
    '',
    '## In-Depth Fashion Articles & Styling Guides',
    ...sortedPosts.map(post => {
      const authorName = post.data.author === 'shivam' ? 'Shivam' : 'Tanisha';
      return `- [${post.data.title}](${siteUrl}/blog/${post.slug}/): ${post.data.description || post.data.excerpt} (Category: ${post.data.category} | Author: ${authorName} | Published: ${post.data.publishedDate} | Reading Time: ${post.data.readingTime})`;
    }),
    '',
    '## Curated Wardrobe Edits & Garment Analyses',
    ...products.map(prod => 
      `- [${prod.title}](${siteUrl}/products/${prod.slug}/): ${prod.description} (Brand: ${prod.brand} | Category: ${prod.category})`
    ),
    '',
    '## Editorial Leadership & Contributors',
    ...authors.map(author => 
      `- [${author.name}](${siteUrl}/authors/${author.slug}/): ${author.role}. ${author.bio}`
    ),
    '',
    '## Machine-Readable Resources',
    `- [Full LLM Knowledge Base](${siteUrl}/llms-full.txt): Complete full-text markdown of all editorial articles.`,
    `- [XML Sitemap Index](${siteUrl}/sitemap-index.xml): Main XML sitemap index.`,
    `- [XML Sitemap](${siteUrl}/sitemap.xml): Direct XML sitemap.`,
    `- [RSS Feed](${siteUrl}/rss.xml): RSS 2.0 publication feed of latest articles.`
  ];

  const content = lines.join('\n');

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
