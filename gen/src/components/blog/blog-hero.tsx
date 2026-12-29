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

  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (isHovering) return undefined;
    if (posts.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % posts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isHovering, posts.length]);

  const total = posts.length;
  const nextIndex = activeIndex + 1 >= total ? 0 : activeIndex + 1;
  const post = posts[activeIndex];
  if (!post) return null;

  const handleSlideChange = (newIndex: number) => {
    setActiveIndex(newIndex);
  };

  return (
    <section
      className="relative overflow-hidden py-16 lg:py-24"
      data-opai-animate
      data-delay="0.05"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="px-4 lg:px-6">
        <article className="group mx-auto max-w-[1200px]">
          <Link href={post.href}>
            <figure
              key={`hero-image-${activeIndex}`}
              className={cn(
                'animate-slide-in mb-6 h-[520px] w-full overflow-hidden rounded-[3px] lg:mb-8'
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
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-8">
            <div
              key={`hero-meta-${activeIndex}`}
              className="animate-slide-in flex items-center gap-2"
            >
              <span className="bg-opai-red/10 border-opai-red/20 font-system text-opai-red inline-block rounded-full border px-2 py-[1px] text-[10px] font-normal tracking-widest uppercase">
                {post.category}
              </span>
              <span className="bg-stroke-3/25 h-3 w-[1px]"></span>
              <span className="font-system text-[11px] font-normal text-white/50">
                {formatDisplayDate(post.date)}
              </span>
            </div>
            <TextReveal>
              <Link
                key={`hero-title-${activeIndex}`}
                href={post.href}
                className="animate-slide-in mt-2 block lg:mt-0"
              >
                <h1 className="text-sora-heading-4 lg:text-sora-heading-2 leading-[110%] font-normal tracking-tight text-white">
                  {post.title}
                </h1>
              </Link>
            </TextReveal>
          </div>
          <div
            key={`hero-author-${activeIndex}`}
            className="animate-slide-in mt-6 flex items-center gap-4 text-white/60 lg:mt-8"
          >
            <figure className="border-stroke-3/25 size-7 shrink-0 overflow-hidden rounded-full border">
              <SafeImage
                src={post.authorImageSrc}
                alt={post.author}
                width={44}
                height={44}
                className="size-full object-cover"
              />
            </figure>
            <div className="flex-grow space-y-0.5">
              <h4 className="font-system text-tagline-3 font-normal text-white/90">
                {post.author}
              </h4>
              <p className="font-system text-tagline-4 font-normal text-white/50">{post.excerpt}</p>
            </div>
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => handleSlideChange(nextIndex)}
                aria-label="Next slide"
                className="border-stroke-3/25 bg-background-4/70 hover:bg-background-7 absolute top-1/2 right-4 z-20 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border text-white/80 backdrop-blur transition-colors hover:text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M6 3.5L10.5 8L6 12.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleSlideChange(activeIndex === 0 ? total - 1 : activeIndex - 1)}
                aria-label="Previous slide"
                className="border-stroke-3/25 bg-background-4/70 hover:bg-background-7 absolute top-1/2 left-4 z-20 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border text-white/80 backdrop-blur transition-colors hover:text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M10 3.5L5.5 8L10 12.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div className="absolute bottom-6 left-1/2 z-20 flex gap-2">
                {posts.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleSlideChange(i)}
                    className={cn(
                      'h-2 w-2 rounded-full transition-all duration-300',
                      activeIndex === i ? 'bg-white' : 'bg-white/30 hover:bg-white/60'
                    )}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </article>
      </div>
    </section>
  );
};

export default BlogHero;
