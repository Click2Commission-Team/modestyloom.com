import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../data/site.js';

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = (site ? site.toString() : siteConfig.url || 'https://modestyloom.com').replace(/\/$/, '');
  const allPosts = await getCollection('blogs');
  const sortedPosts = allPosts.sort(
    (a, b) => new Date(b.data.publishedDate).getTime() - new Date(a.data.publishedDate).getTime()
  );

  const sections: string[] = [
    `# ${siteConfig.name} — Full Knowledge Base`,
    '',
    `> ${siteConfig.description}`,
    '',
    `This file contains the complete markdown text of all ${sortedPosts.length} editorial articles published on ModestyLoom (${siteUrl}).`,
    ''
  ];

  for (const post of sortedPosts) {
    const authorName = post.data.author === 'shivam' ? 'Shivam' : 'Tanisha';
    sections.push('---');
    sections.push(`## ${post.data.title}`);
    sections.push(`- **URL:** ${siteUrl}/blog/${post.slug}/`);
    sections.push(`- **Author:** ${authorName}`);
    sections.push(`- **Category:** ${post.data.category}`);
    sections.push(`- **Published Date:** ${post.data.publishedDate}`);
    sections.push(`- **Reading Time:** ${post.data.readingTime}`);
    if (post.data.tags?.length) {
      sections.push(`- **Tags:** ${post.data.tags.join(', ')}`);
    }
    sections.push('');
    sections.push(post.body.trim());
    sections.push('');
  }

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
