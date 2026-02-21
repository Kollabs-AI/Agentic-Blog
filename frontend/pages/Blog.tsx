import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BlurFade } from '@/components/magicui/blur-fade';
import { ProjectCard } from '@/components/project-card';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { FloatingDock } from '@/components/floating-dock';
import { DATA } from '@/data/resume';

const BLUR_FADE_DELAY = 0.04;
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  titleEs?: string;
  excerpt: string;
  excerptEs?: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  coverImage?: string;
}

export default function Blog() {
  const { locale } = useParams<{ locale: string }>();
  const { t, i18n } = useTranslation(['blog', 'common']);
  const currentLang = locale || i18n.language || 'en';

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [availableTags, setAvailableTags] = useState<{ name: string; count: number }[]>([]);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (searchQuery) params.append('q', searchQuery);
        if (selectedTag) params.append('tag', selectedTag);

        const endpoint = searchQuery || selectedTag
          ? `/api/blog/search?${params}`
          : `/api/blog/feed?${params}`;

        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) throw new Error('Failed to fetch posts');

        const data = await response.json();
        setPosts(data.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [searchQuery, selectedTag]);

  // Fetch tags
  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/blog/tags`);
        if (!response.ok) throw new Error('Failed to fetch tags');

        const data = await response.json();
        setAvailableTags(data.data);
      } catch (err) {
        console.error('Failed to load tags:', err);
      }
    };

    fetchTags();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">{t('common:loading.posts')}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <Link to={`/${currentLang}`} className="text-primary hover:underline">
            {t('common:actions.backToHome')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Sticky Navbar */}
      <Navbar name={DATA.name} />

      {/* Floating Dock */}
      <FloatingDock />

      <div className="min-h-screen py-8">
        {/* Header */}
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="mb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to={`/${currentLang}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              {t('common:actions.backToPortfolio')}
            </Link>
            <h1 className="text-4xl font-bold mb-2">{t('blog:title')}</h1>
            <p className="text-muted-foreground">
              {t('blog:subtitle')}
            </p>
          </div>
        </BlurFade>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search */}
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <div className="mb-6 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder={t('blog:search.placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </BlurFade>

          {/* Tags */}
          {availableTags.length > 0 && (
            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <div className="mb-8">
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant={selectedTag === null ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => setSelectedTag(null)}
                  >
                    {t('blog:filters.all')}
                  </Badge>
                  {availableTags.map((tag) => (
                    <Badge
                      key={tag.name}
                      variant={selectedTag === tag.name ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => setSelectedTag(tag.name)}
                    >
                      {tag.name} ({tag.count})
                    </Badge>
                  ))}
                </div>
              </div>
            </BlurFade>
          )}

          {/* Posts Grid - Full Width */}
          {posts.length === 0 ? (
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <div className="text-center py-12 text-muted-foreground">
                {t('blog:search.noResults')}
              </div>
            </BlurFade>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post, index) => {
                // Display content based on current language
                const displayTitle = currentLang === 'es' && post.titleEs ? post.titleEs : post.title;
                const displayExcerpt = currentLang === 'es' && post.excerptEs ? post.excerptEs : post.excerpt;

                // Format date based on language (es-UY for Uruguay/Rio de la Plata Spanish)
                const dateLocale = currentLang === 'es' ? 'es-UY' : 'en-US';
                const formattedDate = new Date(post.publishedAt).toLocaleDateString(dateLocale, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                });

                return (
                  <BlurFade key={post.id} delay={BLUR_FADE_DELAY * (4 + index * 0.05)}>
                    <ProjectCard
                      href={`/${currentLang}/blog/${post.slug}`}
                      title={displayTitle}
                      description={displayExcerpt}
                      dates={formattedDate}
                      tags={post.tags}
                      image={post.coverImage}
                      isBlogPost={true}
                    />
                  </BlurFade>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
