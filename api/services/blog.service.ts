import { prisma } from '../lib/prisma.js';
import type { BlogPost, Prisma } from '@prisma/client';

export interface BlogSearchParams {
  q?: string;
  tag?: string;
  category?: string;
}

export interface TagCount {
  name: string;
  count: number;
}

export interface BlogResumeContext {
  technologies: string[];
  topics: Array<{
    title: string;
    slug: string;
    keyTakeaways: string[];
  }>;
}

/**
 * Get all published blog posts, sorted by publishedAt DESC
 */
export async function getAllPublished(): Promise<BlogPost[]> {
  return await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: 'desc' },
  });
}

/**
 * Get a single blog post by slug and increment view count
 * Returns null if post doesn't exist or is not published
 */
export async function getBySlug(slug: string): Promise<BlogPost | null> {
  // First check if post exists and is published
  const post = await prisma.blogPost.findFirst({
    where: {
      slug,
      published: true,
    },
  });

  if (!post) {
    return null;
  }

  // Increment view count
  await prisma.blogPost.update({
    where: { id: post.id },
    data: { viewCount: { increment: 1 } },
  });

  // Return the post with incremented view count
  return await prisma.blogPost.findUnique({
    where: { id: post.id },
  });
}

/**
 * Search blog posts with optional filters
 * Supports full-text search, tag filtering, and category filtering
 */
export async function search(params: BlogSearchParams): Promise<BlogPost[]> {
  const { q, tag, category } = params;

  const where: Prisma.BlogPostWhereInput = {
    published: true,
  };

  // Add search query
  if (q) {
    where.OR = [
      { title: { contains: q, mode: 'insensitive' } },
      { excerpt: { contains: q, mode: 'insensitive' } },
      { mdxContent: { contains: q, mode: 'insensitive' } },
    ];
  }

  // Add tag filter
  if (tag) {
    where.tags = { has: tag };
  }

  // Add category filter
  if (category) {
    where.category = category;
  }

  return await prisma.blogPost.findMany({
    where,
    orderBy: { publishedAt: 'desc' },
  });
}

/**
 * Get all unique tags with post counts
 * Only includes tags from published posts
 * Sorted by count DESC
 */
export async function getAllTags(): Promise<TagCount[]> {
  // Get all published posts
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    select: { tags: true },
  });

  // Count tag occurrences
  const tagCounts = new Map<string, number>();

  posts.forEach((post) => {
    post.tags.forEach((tag) => {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    });
  });

  // Convert to array and sort by count DESC
  return Array.from(tagCounts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Get blog context for resume integration
 * Extracts technologies and topics from posts with agentContext=true
 */
export async function getResumeContext(): Promise<BlogResumeContext> {
  const posts = await prisma.blogPost.findMany({
    where: {
      agentContext: true,
      published: true,
    },
    select: {
      title: true,
      slug: true,
      technologies: true,
      keyTakeaways: true,
    },
    orderBy: { publishedAt: 'desc' },
  });

  // Extract unique technologies
  const technologiesSet = new Set<string>();
  posts.forEach((post) => {
    post.technologies.forEach((tech) => technologiesSet.add(tech));
  });

  // Build topics array
  const topics = posts.map((post) => ({
    title: post.title,
    slug: post.slug,
    keyTakeaways: post.keyTakeaways,
  }));

  return {
    technologies: Array.from(technologiesSet).sort(),
    topics,
  };
}
