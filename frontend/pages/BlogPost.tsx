import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { evaluate } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import { BlurFade } from '@/components/magicui/blur-fade';
import { Navbar } from '@/components/navbar';
import { FloatingDock } from '@/components/floating-dock';
import { personalInfo } from '@/data/resume';
import { ArrowLeft } from 'lucide-react';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrism from 'rehype-prism-plus';
import {
  BlogPostHero,
  BlogPostContent,
  BlogPostGitHubSection,
  BlogPostRelated,
} from './blog-post/index';

const BLUR_FADE_DELAY = 0.04;
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

interface BlogPostData {
  id: string;
  slug: string;
  title: string;
  titleEs?: string;
  excerpt: string;
  excerptEs?: string;
  mdxContent: string;
  mdxContentEs?: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  coverImage?: string;
  author: string;
  githubRepo?: string;
  relatedProjects?: string[];
}

export default function BlogPost() {
  const { locale, slug } = useParams<{ locale: string; slug: string }>();
  const { t, i18n } = useTranslation(['blog', 'common']);
  const currentLang = locale || i18n.language || 'en';

  const [post, setPost] = useState<BlogPostData | null>(null);
  const [MDXContent, setMDXContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  // Fetch post from database and compile MDX
  useEffect(() => {
    if (!slug) return;

    const fetchAndCompileMDX = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch post from database
        const response = await fetch(`${API_BASE_URL}/api/blog/posts/${slug}`);
        if (!response.ok) throw new Error('Failed to fetch post');

        const data = await response.json();
        const fetchedPost = data.data;
        setPost(fetchedPost);

        // Get the appropriate MDX content based on language
        const mdxSource =
          currentLang === 'es' && fetchedPost.mdxContentEs
            ? fetchedPost.mdxContentEs
            : fetchedPost.mdxContent;

        // Compile MDX at runtime
        const { default: MDXComponent } = await evaluate(mdxSource, {
          ...runtime,
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
            rehypeSlug,
            [rehypeAutolinkHeadings, { behavior: 'wrap' }],
            rehypePrism,
          ],
        });

        setMDXContent(() => MDXComponent);
      } catch (err) {
        console.error('Failed to load blog post:', err);
        setError('Blog post not found');
      } finally {
        setLoading(false);
      }
    };

    fetchAndCompileMDX();
  }, [slug, currentLang]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (error || !MDXContent || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">{t('blog:post.notFound')}</h1>
          <Link to={`/${currentLang}/blog`} className="text-primary hover:underline">
            Back to blog
          </Link>
        </div>
      </div>
    );
  }

  // Get display content based on current language
  const displayTitle = currentLang === 'es' && post.titleEs ? post.titleEs : post.title;
  const displayExcerpt = currentLang === 'es' && post.excerptEs ? post.excerptEs : post.excerpt;

  // Format date
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      {/* Sticky Navbar */}
      <Navbar name={personalInfo.name} />

      {/* Floating Dock */}
      <FloatingDock />

      <article className="min-h-screen">
        {/* Hero Section with Cover Image - Full Width */}
        <BlogPostHero
          coverImage={post.coverImage}
          displayTitle={displayTitle}
          displayExcerpt={displayExcerpt}
          publishedAt={post.publishedAt}
          formattedDate={formattedDate}
          readingTime={post.readingTime}
          author={post.author}
          tags={post.tags}
          currentLang={currentLang}
          blurFadeDelay={BLUR_FADE_DELAY}
        />

        {/* Content Container - Narrow width for readability */}
        <div className="px-4 sm:px-6 lg:px-8 pb-16 max-w-2xl mx-auto">
          {/* MDX Content - Rendered from Database */}
          <BlogPostContent MDXContent={MDXContent} blurFadeDelay={BLUR_FADE_DELAY} />

          {/* GitHub Repository Link */}
          <BlogPostGitHubSection githubRepo={post.githubRepo} blurFadeDelay={BLUR_FADE_DELAY} />

          {/* Related Posts Cards */}
          <BlogPostRelated relatedProjects={post.relatedProjects} blurFadeDelay={BLUR_FADE_DELAY} />

          {/* Back to blog link */}
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <div className="mt-12 pt-8 border-t">
              <Link
                to={`/${currentLang}/blog`}
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                {t('common:actions.readMorePosts')}
              </Link>
            </div>
          </BlurFade>
        </div>
      </article>
    </>
  );
}
