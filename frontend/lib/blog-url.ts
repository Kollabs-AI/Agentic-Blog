/**
 * Blog URL Building Utilities
 *
 * Locale-aware URL generation for blog posts to avoid race conditions
 * with global i18n state changes.
 *
 * Based on KodeArk Pattern: Locale-Aware URL Building
 */

export interface BlogPost {
  slug: string;
  slugEs?: string;
  locale?: string;
}

/**
 * Generate slug from text with transliteration
 * Removes accents and special characters before slugifying
 *
 * Based on KodeArk Lesson: Slug Cross-Contamination in Multi-Language
 */
export function generateSlug(text: string): string {
  // Normalize and remove accents (e.g., "José" → "Jose")
  const transliterated = text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  // Create URL-safe slug
  return transliterated
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Build locale-aware blog list URL
 *
 * @param language - Explicit language parameter (NOT global i18n.language)
 * @returns Blog list URL for the specified language
 */
export function buildBlogListPath(language?: string): string {
  const lang = language || 'en';
  return `/${lang}/blog`;
}

/**
 * Build locale-aware blog post URL
 *
 * IMPORTANT: Pass language explicitly to avoid race conditions!
 * Don't rely on global i18n.language which may update mid-render.
 *
 * @param post - Blog post with slug and slugEs
 * @param language - Explicit language parameter (NOT global i18n.language)
 * @returns Blog post URL for the specified language
 */
export function buildBlogPath(post: BlogPost, language?: string): string {
  const lang = language || post.locale || 'en';
  const slug = lang === 'es' ? (post.slugEs || post.slug) : post.slug;
  return `/${lang}/blog/${slug}`;
}

/**
 * Parse locale from blog URL path
 *
 * @param pathname - Current URL pathname
 * @returns Detected locale or 'en' as default
 */
export function parseLocaleFromPath(pathname: string): 'en' | 'es' {
  const match = pathname.match(/^\/(en|es)(?:\/|$)/);
  return (match?.[1] as 'en' | 'es') || 'en';
}
