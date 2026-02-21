import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Clock, Calendar } from "lucide-react";
import { buildBlogPath, parseLocaleFromPath } from '@/lib/blog-url';

interface BlogCardProps {
  slug: string;
  slugEs?: string;
  locale?: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  coverImage?: string;
  className?: string;
}

export function BlogCard({
  slug,
  slugEs,
  locale,
  title,
  excerpt,
  publishedAt,
  readingTime,
  tags,
  coverImage,
  className,
}: BlogCardProps) {
  useTranslation();
  const location = useLocation();
  const currentLocale = parseLocaleFromPath(location.pathname) as 'en' | 'es';

  // Format date
  const formattedDate = new Date(publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link to={buildBlogPath({ slug, slugEs, locale }, currentLocale)}>
      <Card
        className={cn(
          "flex flex-col overflow-hidden border hover:shadow-lg hover:-translate-y-1 hover:border-primary/20 transition-all duration-300 ease-out h-full cursor-pointer",
          className
        )}
      >
        {coverImage && (
          <img
            src={coverImage}
            alt={title}
            loading="lazy"
            className="h-48 w-full object-cover"
          />
        )}
        <CardHeader className="px-4 pb-3">
          <div className="space-y-2">
            <CardTitle className="text-xl font-bold hover:text-primary transition-colors">
              {title}
            </CardTitle>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <time dateTime={publishedAt}>{formattedDate}</time>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{readingTime}</span>
              </div>
            </div>
            <CardDescription className="prose max-w-full text-pretty text-sm text-muted-foreground dark:prose-invert line-clamp-3">
              {excerpt}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="mt-auto px-4 pb-4">
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-xs"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
