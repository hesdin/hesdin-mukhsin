import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categorySlugs } from './data/categories.js';

const blogSchema = z.object({
  title: z.string(),
  date: z.date(),
  excerpt: z.string(),
  category: z.enum(categorySlugs as [string, ...string[]]),
  tags: z.array(z.string()),
  image: z.string().optional(),
});

const blogEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog/en' }),
  schema: blogSchema,
});

const blogId = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog/id' }),
  schema: blogSchema,
});

export const collections = { blogEn, blogId };
