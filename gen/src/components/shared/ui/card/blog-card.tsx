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
        'group border-t border-stroke-3/25 border-l border-stroke-3/25 border-r border-stroke-3/25 border-b-0 bg-background-6 px-4 pt-4 pb-5 transition-all duration-300 hover:border-white/10 hover:bg-background-5',
        articleClassName,
        className
      )}
    >
      <Link href={href}>
        <figure className="h-[220px] w-full overflow-hidden rounded-[3px] mb-4">
          <SafeImage
            src={imageSrc}
            alt={imageAlt}
            width={800}
            height={430}
            className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-105"
          />
        </figure>
      </Link>
      <div className="pt-2 pl-1">
        <span className="text-[10px] uppercase tracking-widest font-system font-normal text-white/40 border border-stroke-3/25 rounded-full bg-white/5 px-2.5 py-[1px] inline-block mb-2 block">
          {category}
        </span>
        <Link href={href} className="blog-title block">
          <h3 className="text-sora-heading-6 block font-normal text-white/90 transition-colors duration-200 hover:text-white leading-[140%]">
            {title}
          </h3>
        </Link>
        <div className="mt-3 flex items-center gap-x-3 text-white/50">
          <figure className="size-6 overflow-hidden rounded-full border border-stroke-3/25 shrink-0">
            <SafeImage
              src={authorImageSrc}
              alt={author}
              width={44}
              height={44}
              className="size-full object-cover"
            />
          </figure>
          <div className="space-y-0.5 flex-grow">
            <h4 className="font-system text-[11px] font-normal text-white/80">{author}</h4>
            <p className="font-system text-[10px] flex items-center gap-x-[3px] font-normal text-white/50">
              <span>{formatDisplayDate(date)}</span>
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

export { BlogCard };
