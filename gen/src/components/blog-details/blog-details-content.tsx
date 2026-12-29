import RevealAnimation from '@/src/components/animation/reveal-animation';
import ShareSection from '@/src/components/blog-details/share-section';
import ViewTracker from '@/src/components/blog-details/view-tracker';
import SafeImage from '@/src/components/shared/ui/safe-image';
import { getCountryByCode } from '@/src/data/countries';
import type { FC } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import Link from 'next/link';

export interface BlogDetailsContentProps {
  blog: { data: Record<string, unknown>; content: string };
}

const formatDisplayDate = (dateStr: string) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
};

const BlogDetailsContent: FC<BlogDetailsContentProps> = ({ blog }) => {
  const data = blog?.data ?? {};
  const title = (data?.title as string) ?? '';
  const author = (data?.author as string) ?? '';
  const authorImage = (data?.authorImage as string) ?? '';
  const publishDate = (data?.publishDate as string) ?? '';
  const readTime = (data?.readTime as string) ?? '';
  const thumbnail = (data?.thumbnail as string) ?? '';
  const description = (data?.description as string) ?? '';
  const countryCode = (data?.country as string | null) ?? null;
  const country = countryCode ? getCountryByCode(countryCode) : undefined;
  const slug = (data?.slug as string) ?? '';
  const views = Number((data?.views_count as number) ?? 0);

  return (
    <section className="pt-32 xl:pt-40 2xl:pt-50">
      <div className="main-container">
        <div className="mx-auto mb-28 w-full max-w-[1050px] flex-auto space-y-[70px]">
          <div className="space-y-12 lg:space-y-20">
            <RevealAnimation delay={0.1}>
              <figure className="h-[600px] overflow-hidden rounded-lg">
                <SafeImage
                  src={thumbnail}
                  alt={title || 'blog'}
                  width={1200}
                  height={640}
                  className="w-full object-cover"
                />
              </figure>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <div className="blog-details-markdown prose prose-invert max-w-none">
                <ReactMarkdown rehypePlugins={[rehypeRaw, [rehypeSlug]]}>{blog?.content ?? ''}</ReactMarkdown>
              </div>
            </RevealAnimation>
          </div>

          <RevealAnimation delay={0.3}>
            <div>
              <ShareSection
                title={title}
                description={description}
                imageUrl={thumbnail}
                shareLabel="Share this post"
              />
              <div className="flex items-center gap-3">
                <figure className="size-12 overflow-hidden rounded-full">
                  <SafeImage
                    src={authorImage}
                    alt={author}
                    width={48}
                    height={48}
                    className="size-full object-cover"
                  />
                </figure>
                <div>
                  <p className="text-tagline-2 font-medium text-white/80">{author}</p>
                  <p className="flex items-center gap-2">
                    <span className="text-tagline-3 font-normal text-white/60">
                      {formatDisplayDate(publishDate)}
                    </span>
                    <span className="block size-1.5 rounded-full bg-white/60" />
                    <span className="text-tagline-3 font-normal text-white/60">{readTime}</span>
                    {slug && (
                      <>
                        <span className="block size-1.5 rounded-full bg-white/60" />
                        <ViewTracker
                          slug={slug}
                          initialViews={views}
                          className="text-tagline-3 font-normal text-white/60"
                        />
                      </>
                    )}
                    {country && (
                      <>
                        <span className="block size-1.5 rounded-full bg-white/60" />
                        <Link
                          href={`/blog?country=${country.code}`}
                          className="flex items-center gap-1.5 text-tagline-3 font-normal text-white/60 hover:text-white transition-colors"
                        >
                          <span className="relative inline-flex size-5 overflow-hidden rounded-sm">
                            <img src={country.flag} alt={country.name} className="object-cover" />
                          </span>
                          <span>{country.name}</span>
                        </Link>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default BlogDetailsContent;
