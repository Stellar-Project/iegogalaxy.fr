import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async (context) => {
  const posts = await getCollection('actualites');

  return rss({
    title: 'Stellar Project - Actualités',
    description: 'Suivez l’avancement de la traduction française d’Inazuma Eleven GO Galaxy.',
    site: context.site || 'https://iegogalaxy.fr',
    items: posts.map((post) => ({
      title: 'data' in post && post.data && 'title' in post.data ? (post.data.title as string) : post.id,
      pubDate: 'data' in post && post.data && 'date' in post.data ? (post.data.date as Date) : new Date(),
      description: 'data' in post && post.data && 'excerpt' in post.data ? (post.data.excerpt as string) : '',
      link: `/actualites/${post.id}/`,
    })),
    customData: `<language>fr-fr</language>`,
  });
};