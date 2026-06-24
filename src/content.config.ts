import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(), // Название направления/статьи
    description: z.string(), // описание статьи
    image: z.string(), // Путь к фото
    order: z.number(), // сортировка по номеру
  }),
});

export const collections = { blog };
