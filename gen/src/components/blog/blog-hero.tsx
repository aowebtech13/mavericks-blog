'use client';

import { TextReveal } from '@/src/components/animation/text-reveal-animation';
import SafeImage from '@/src/components/shared/ui/safe-image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/src/utils/cn';

interface BlogHeroPost {
  title: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
  author: string;
  authorImageSrc: string;
  date: string;
  excerpt: string;
  href: string;
}

interface BlogHeroProps {
  posts: BlogHeroPost[];
}

const formatDisplayDate = (isoDate: string) => {
  const d = new Date(isoDate);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

const BlogHero = ({ posts }: BlogHeroProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (posts.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % posts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [posts.length]);

  const post = posts[activeIndex];
  if (!post) return null;

  const handleSlideChange = (newIndex: number) => {
    setActiveIndex(newIndex);
  };

  return (
    <section className="relative overflow-hidden py-16 lg:py-24" data-opai-animate data-delay="0.05">
      <div className="px-4 lg:px-6">
        <article className="max-w-[1200px] mx-auto group">
          <Link href={post.href}>
            <figure
              key={`hero-image-${activeIndex}`}
              className={cn(
                'h-[520px] w-full overflow-hidden rounded-[3px] mb-6 lg:mb-8 animate-slide-in',
              )}
            >
              <SafeImage
                src={post.imageSrc}
                alt={post.imageAlt}
                width={1200}
                height={630}
                className="h-full w-full object-cover transition-all duration-700 ease-in-out group-hover:scale-105"
              />
            </figure>
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8">
            <div
              key={`hero-meta-${activeIndex}`}
              className="flex items-center gap-2 animate-slide-in"
            >
              <span className="inline-block px-2 py-[1px] rounded-full bg-opai-red/10 border border-opai-red/20 text-[10px] uppercase tracking-widest font-system font-normal text-opai-red">
                {post.category}
              </span>
              <span className="h-3 w-[1px] bg-stroke-3/25"></span>
              <span className="text-[11px] font-system font-normal text-white/50">
                {formatDisplayDate(post.date)}
              </span>
            </div>
            <TextReveal>
              <Link
                key={`hero-title-${activeIndex}`}
                href={post.href}
                className="mt-2 lg:mt-0 block animate-slide-in"
              >
                <h1 className="text-sora-heading-4 lg:text-sora-heading-2 font-normal text-white tracking-tight leading-[110%]">
                  {post.title}
                </h1>
              </Link>
            </TextReveal>
          </div>
          <div
            key={`hero-author-${activeIndex}`}
            className="mt-6 lg:mt-8 flex items-center gap-4 text-white/60 animate-slide-in"
          >
            <figure className="size-7 overflow-hidden rounded-full border border-stroke-3/25 shrink-0">
              <SafeImage
                src={post.authorImageSrc}
                alt={post.author}
                width={44}
                height={44}
                className="size-full object-cover"
              />
            </figure>
            <div className="space-y-0.5 flex-grow">
              <h4 className="font-system text-tagline-3 font-normal text-white/90">{post.author}</h4>
              <p className="font-system text-tagline-4 font-normal text-white/50">
                {post.excerpt}
              </p>
            </div>
          </div>

          {posts.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {posts.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleSlideChange(i)}
                  className={cn(
                    'h-2 w-2 rounded-full transition-all duration-300',
                    activeIndex === i ? 'bg-white' : 'bg-white/30 hover:bg-white/60',
                  )}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </article>
      </div>
    </section>
  );
};

export default BlogHero;