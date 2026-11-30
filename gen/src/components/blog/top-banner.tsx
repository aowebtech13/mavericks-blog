'use client';

import Link from 'next/link';
import { cn } from '@/src/utils/cn';
import { PrimaryButtonArrowIcon } from '@/src/components/shared/icon';
import type { BlogPost } from '@/src/interface';
import { useEffect, useState } from 'react';

interface TopBannerProps {
  posts: BlogPost[];
}

const TopBanner = ({ posts }: TopBannerProps) => {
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

  return (
    <section className="relative overflow-hidden bg-background-6 border-b border-stroke-3/25" aria-label="Breaking news banner">
      <div className="px-4 lg:px-6">
        <div className="relative flex items-center justify-between gap-4 px-4 lg:px-0 py-3 lg:py-4">
          <div className="relative z-10 flex items-center gap-2 shrink-0 transition-opacity duration-500 ease-in-out" style={{ opacity: 1 }}>
            <span className="relative z-10 inline-block px-2.5 py-[1px] rounded-full bg-opai-red/10 border border-opai-red/20 text-[10px] uppercase tracking-widest font-system font-normal text-opai-red animate-pulse">
              Breaking
            </span>
            <h2 className="relative z-10 text-tagline-3 font-normal text-white/90">
              {post.title}
            </h2>
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className={cn(
              'relative z-10 inline-flex items-center gap-1.5 rounded-full border border-stroke-3/25 bg-white/5 px-3.5 py-1.5 text-[11px] font-system font-normal text-white/70 transition-all duration-300 hover:bg-white/10 hover:border-white/30',
            )}
          >
            Read more <PrimaryButtonArrowIcon className="size-3" />
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-opai-red/30">
          <div className="h-full bg-opai-red origin-left scale-x-0 animate-[pulse_5s_infinite]" />
        </div>
        {posts.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
            {posts.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={cn(
                  'h-1.5 w-1.5 rounded-full transition-all duration-300',
                  activeIndex === i ? 'bg-white' : 'bg-white/30 hover:bg-white/60',
                )}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TopBanner;
