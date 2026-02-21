import type { BlogPost } from '@prisma/client';

export interface BlogPostDTO {
  id: string;
  slug: string;

  // English content (required)
  title: string;
  excerpt: string;

  // Spanish content (optional)
  titleEs?: string;
  excerptEs?: string;

  // Shared metadata
  author: string;
  publishedAt: Date;
  coverImage: string | null;
  tags: string[];
  category: string;
  readingTime: string;
  viewCount: number;
  url: string; // Frontend URL: https://kuality.design/blog/{slug}
}

export interface BlogPostDetailDTO extends BlogPostDTO {
  // English content
  mdxContent: string;
  keyTakeaways: string[];

  // Spanish content (optional)
  mdxContentEs?: string;
  keyTakeawaysEs?: string[];

  // Shared metadata
  technologies: string[];
  complexity: string | null;
  relatedProjects: string[];
}

export interface TagDTO {
  name: string;
  count: number;
}

export interface BlogResumeContextDTO {
  technologies: string[];
  topics: Array<{
    title: string;
    slug: string;
    url: string;
    keyTakeaways: string[];
  }>;
}

export function toBlogPostDTO(post: BlogPost, frontendUrl: string): BlogPostDTO {
  return {
    id: post.id,
    slug: post.slug,

    // English content
    title: post.title,
    excerpt: post.excerpt,

    // Spanish content (optional)
    titleEs: post.titleEs ?? undefined,
    excerptEs: post.excerptEs ?? undefined,

    // Shared metadata
    author: post.author,
    publishedAt: post.publishedAt,
    coverImage: post.coverImage,
    tags: post.tags,
    category: post.category,
    readingTime: post.readingTime,
    viewCount: post.viewCount,
    url: `${frontendUrl}/blog/${post.slug}`,
  };
}

export function toBlogPostDetailDTO(post: BlogPost, frontendUrl: string): BlogPostDetailDTO {
  return {
    ...toBlogPostDTO(post, frontendUrl),

    // English content
    mdxContent: post.mdxContent,
    keyTakeaways: post.keyTakeaways,

    // Spanish content (optional)
    mdxContentEs: post.mdxContentEs ?? undefined,
    keyTakeawaysEs: post.keyTakeawaysEs ?? undefined,

    // Shared metadata
    technologies: post.technologies,
    complexity: post.complexity,
    relatedProjects: post.relatedProjects,
  };
}

export function toBlogResumeContextDTO(
  context: {
    technologies: string[];
    topics: Array<{
      title: string;
      slug: string;
      keyTakeaways: string[];
    }>;
  },
  frontendUrl: string
): BlogResumeContextDTO {
  return {
    technologies: context.technologies,
    topics: context.topics.map((topic) => ({
      ...topic,
      url: `${frontendUrl}/blog/${topic.slug}`,
    })),
  };
}
