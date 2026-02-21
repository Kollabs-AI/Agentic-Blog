import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Clock, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { buildBlogPath, parseLocaleFromPath } from '@/lib/blog-url';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

interface RelatedPostCardProps {
  slug: string;
}

interface PostMeta {
  id: string;
  slug: string;
  slugEs?: string;
  locale: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  publishedAt: string;
  readingTime: string;
  tags?: string[];
}

export function RelatedPostCard({ slug }: RelatedPostCardProps) {
  useTranslation();
  const location = useLocation();
  const currentLocale = parseLocaleFromPath(location.pathname) as 'en' | 'es';

  const [post, setPost] = useState<PostMeta | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPost = async () => {
      try {
        // Fetch from API
        const response = await fetch(`${API_BASE_URL}/api/blog/posts/${slug}?locale=${currentLocale}`);
        if (!response.ok) throw new Error('Failed to fetch post');

        const data = await response.json();
        setPost(data.data);
      } catch (err) {
        console.error(`Failed to load related post: ${slug}`, err);
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [slug, currentLocale]);

  if (loading) {
    return (
      <div className="rounded-xl border bg-card p-6 animate-pulse">
        <div className="h-4 bg-muted rounded w-3/4 mb-4"></div>
        <div className="h-3 bg-muted rounded w-full mb-2"></div>
        <div className="h-3 bg-muted rounded w-2/3"></div>
      </div>
    );
  }

  if (!post) {
    return null;
  }

  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link
      to={buildBlogPath(post, currentLocale)}
      className="group block rounded-xl border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg overflow-hidden"
    >
      {/* Cover Image */}
      {post.coverImage && (
        <div className="aspect-video overflow-hidden bg-muted">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        <h4 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {post.title}
        </h4>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{post.readingTime}</span>
          </div>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {post.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
