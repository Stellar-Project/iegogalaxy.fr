import type { CollectionEntry } from 'astro:content';
import { newsThumbs } from './media';

type Post = CollectionEntry<'actualites'>;

export function formatNewsDate(date: Date): string {
  return new Intl.DateTimeFormat('fr-FR', { year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(date)
    .replace(/\//g, '.');
}

export function formatLongDate(date: Date): string {
  return new Intl.DateTimeFormat('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }).format(date);
}

/** Articles publiés, du plus récent au plus ancien. */
export async function getPublishedPosts(): Promise<Post[]> {
  const { getCollection } = await import('astro:content');
  return (await getCollection('actualites'))
    .filter((post) => post.data.published)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Vignette d'un article : fixe par article, la plus récente en premier. */
export function getPostThumb(post: Post, index: number): string {
  return newsThumbs[index % newsThumbs.length];
}
