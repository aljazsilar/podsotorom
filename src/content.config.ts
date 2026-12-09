import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const tents = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/tents' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    size_label: z.string(),
    dimensions: z.string(),
    price_day: z.number(),
    price_weekend: z.number(),
    capacity_intro: z.string().optional(),
    capacity_options: z.array(z.string()).optional(),
    description: z.string(),
    images: z.array(z.string()),
    order: z.number().default(0),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    description: z.string(),
    images: z.array(z.string()),
    price_note: z.string().optional(),
    order: z.number().default(0),
  }),
});

const settings = defineCollection({
  loader: file('./src/content/settings/site.json'),
  schema: z.object({
    hero_title: z.string(),
    hero_subtitle: z.string(),
    hero_tagline: z.string(),
    intro_text: z.string(),
    intro_text_2: z.string(),
    services_title: z.string(),
    services: z.array(z.string()),
    process_title: z.string(),
    process_steps: z.array(z.string()),
    closing_tagline: z.string(),
    delivery_note: z.string(),
    tent_included_note: z.string(),
    contact: z.object({
      aljaz_name: z.string(),
      aljaz_phone: z.string(),
      tina_name: z.string(),
      tina_phone: z.string(),
      email: z.string(),
      instagram_handle: z.string(),
      instagram_url: z.string(),
      location_name: z.string(),
      location_map_url: z.string(),
    }),
  }),
});

export const collections = { tents, products, settings };
