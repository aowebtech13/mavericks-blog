import { cn } from '@/src/utils/cn';
import SafeImage from '@/src/components/shared/ui/safe-image';
import Link from 'next/link';
import type { FC } from 'react';

export interface BlogCardProps {
  title: string;
  href: string;
  imageSrc: string;
  imageAlt?: string;
  author: string;
  authorImageSrc: string;
  date: string;
  category: string;
  className?: string;
  articleClassName?: string;
}

const formatDisplayDate = (isoDate: string) => {
  const d = new Date(isoDate);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

const BlogCard: FC<BlogCardProps> = ({
  title,
  href,
  imageSrc,
  imageAlt = 'blog-post-img',
  author,
  authorImageSrc,
  date,
  category,
  className,
  articleClassName,
}) => {
  return (
    <article
      data-opai-animate
      className={cn(
        'group border border-stroke-3/25 rounded-xl bg-background-6 px-4 pt-4 pb-5 transition-all duration-300 hover:border-white/10',
        articleClassName,
        className
      )}
    >
      <Link href={href}>
        <figure className="h-[260px] max-w-full overflow-hidden rounded-lg md:h-[300px] lg:h-[320px]">
          <SafeImage
            src={imageSrc}
            alt={imageAlt}
            width={800}
            height={430}
            className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-105"
          />
        </figure>
      </Link>
      <div className="pt-4 pl-2">
        <span className="text-[10px] uppercase tracking-widest font-system font-normal text-white/40 border border-stroke-3/25 rounded-full bg-white/5 px-2.5 py-[1px] inline-block">
          {category}
        </span>
        <div className="mt-4 mb-2 flex items-center gap-x-3">
          <div className="flex items-center gap-x-2.5">
            <figure className="size-8 overflow-hidden rounded-full border border-stroke-3/25">
              <SafeImage
                src={authorImageSrc}
                alt={author}
                width={44}
                height={44}
                className="size-full object-cover"
              />
            </figure>
            <div className="space-y-0.5">
              <h4 className="font-system text-[12px] font-normal text-white/80">{author}</h4>
              <p className="font-system text-[11px] flex items-center gap-x-[5px] font-normal text-white/50">
                <span>{formatDisplayDate(date)}</span>
              </p>
            </div>
          </div>
        </div>
        <Link href={href} className="blog-title block">
          <h3 className="text-sora-heading-6 block font-normal text-white/90 transition-colors duration-200 hover:text-white">
            {title}
          </h3>
        </Link>
      </div>
    </article>
  );
};

export { BlogCard };
