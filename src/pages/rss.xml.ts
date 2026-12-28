import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async (context) => {
  const posts = (await getCollection('actualites', ({ data }) => data.published)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  return rss({
    title: 'Stellar Project - Actualités',
    description: 'Suivez l’avancement de la traduction française d’Inazuma Eleven GO Galaxy.',
    site: context.site || 'https://iegogalaxy.fr',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.excerpt ?? '',
      link: `/actualites/${post.id}/`,
    })),
    customData: `<language>fr-fr</language>`,
  });
};