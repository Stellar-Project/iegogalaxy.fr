import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const actualites = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/actualites' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    excerpt: z.string().optional(),
    category: z.string().default('non-classé'),
    /** Vignette de l'article. À défaut, une image du jeu est utilisée en secours. */
    thumb: z.string().optional(),
    published: z.boolean().default(false),
    date: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
  }),
});

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/wiki' }),
  schema: z.object({
    title: z.string(),
    tool: z.string().optional(),
    published: z.boolean().default(false),
    date: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
  }),
});

const games = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/games' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    imageUrl: z.string().optional(),
    status: z.string().default('0%'),
    releaseDate: z.string().optional(),
    downloadUrl: z.string().optional(),
    fileSize: z.string().optional(),
    sortOrder: z.number().default(0),
    published: z.boolean().default(false),
    date: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
  }),
});

export const collections = {
  actualites,
  wiki,
  games,
};