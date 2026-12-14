import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  // Carga todos los archivos .md o .mdx dentro de src/content/projects/
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(3),
      description: z.string().max(160),
      publishDate: z.coerce.date(),
      featured: z.boolean().default(false),
      stack: z.array(z.string()), // Ej: ["TypeScript", "Next.js", "PostgreSQL"]
      repoUrl: z.string().url().optional(),
      liveUrl: z.string().url().optional(),
      cover: image(), // Valida que la imagen exista y la optimiza a WebP
    }),
});

export const collections = { projects };