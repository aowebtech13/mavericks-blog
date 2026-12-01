import { TextReveal } from '@/src/components/animation/text-reveal-animation';
import SafeImage from '@/src/components/shared/ui/safe-image';
import Link from 'next/link';

interface BlogHeroProps {
  title?: string;
  category?: string;
  imageSrc?: string;
  imageAlt?: string;
  author?: string;
  authorImageSrc?: string;
  date?: string;
  excerpt?: string;
  href?: string;
}

const formatDisplayDate = (isoDate: string) => {
  const d = new Date(isoDate);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

const BlogHero = ({
  title = 'Insights, tips, and trends from MavericksAI',
  category = 'Featured',
  imageSrc = '/images/placeholder-hero.jpg',
  imageAlt = 'Hero story',
  author = 'MavericksAI Team',
  authorImageSrc = '/images/placeholder-author.jpg',
  date = new Date().toISOString(),
  excerpt = 'Practical insights and helpful tips about legal process and procedures around the world.',
  href = '/blog/recent',
}: BlogHeroProps) => {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24" data-opai-animate data-delay="0.05">
      <div className="px-4 lg:px-6">
        <article className="max-w-[1200px] mx-auto group">
          <Link href={href}>
            <figure className="h-[520px] w-full overflow-hidden rounded-[3px] mb-6 lg:mb-8">
              <SafeImage
                src={imageSrc}
                alt={imageAlt}
                width={1200}
                height={630}
                className="h-full w-full object-cover transition-all duration-700 ease-in-out group-hover:scale-105"
              />
            </figure>
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8">
            <div className="flex items-center gap-2">
              <span className="inline-block px-2 py-[1px] rounded-full bg-opai-red/10 border border-opai-red/20 text-[10px] uppercase tracking-widest font-system font-normal text-opai-red">
                {category}
              </span>
              <span className="h-3 w-[1px] bg-stroke-3/25"></span>
              <span className="text-[11px] font-system font-normal text-white/50">
                {formatDisplayDate(date)}
              </span>
            </div>
            <TextReveal>
              <Link
                href={href}
                className="mt-2 lg:mt-0 block"
              >
                <h1 className="text-sora-heading-4 lg:text-sora-heading-2 font-normal text-white tracking-tight leading-[110%]">
                  {title}
                </h1>
              </Link>
            </TextReveal>
          </div>
          <div className="mt-6 lg:mt-8 flex items-center gap-4 text-white/60">
            <figure className="size-7 overflow-hidden rounded-full border border-stroke-3/25 shrink-0">
              <SafeImage
                src={authorImageSrc}
                alt={author}
                width={44}
                height={44}
                className="size-full object-cover"
              />
            </figure>
            <div className="space-y-0.5 flex-grow">
              <h4 className="font-system text-tagline-3 font-normal text-white/90">{author}</h4>
              <p className="font-system text-tagline-4 font-normal text-white/50">
                {excerpt}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default BlogHero;
