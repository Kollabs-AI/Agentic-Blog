import { z } from 'zod';

// Search query validation
export const SearchQuerySchema = z.object({
  q: z.string().max(200).optional(),
  tag: z.string().max(100).optional(),
  category: z.string().max(100).optional(),
});

// Slug param validation
export const SlugParamSchema = z.object({
  slug: z.string().min(1).max(200),
});

// Types
export type SearchQuery = z.infer<typeof SearchQuerySchema>;
export type SlugParam = z.infer<typeof SlugParamSchema>;
