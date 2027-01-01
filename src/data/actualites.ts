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

/**
 * Vignette d'un article : celle déclarée dans son en-tête MDX. À défaut, une
 * image du jeu est choisie de façon déterministe d'après l'identifiant de
 * l'article — ainsi la vignette ne change pas quand une nouvelle actualité
 * est publiée.
 */
export function getPostThumb(post: Post): string {
  if (post.data.thumb) return post.data.thumb;
  const key = post.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return newsThumbs[key % newsThumbs.length];
}
