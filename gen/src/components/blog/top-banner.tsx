'use client';

import Link from 'next/link';
import { cn } from '@/src/utils/cn';
import { PrimaryButtonArrowIcon } from '@/src/components/shared/icon';

interface TopBannerProps {
  label: string;
  title: string;
  href: string;
}

const TopBanner = ({ label, title, href }: TopBannerProps) => {
  return (
    <section
      className="relative overflow-hidden bg-background-5 border-b border-stroke-3/25"
      aria-label="Top announcement banner"
    >
      <div className="main-container">
        <div className="flex items-center justify-between gap-4 px-4 lg:px-0 py-3 lg:py-4">
          <div className="flex items-center gap-2">
            <span className="relative z-10 inline-block px-2.5 py-[2px] rounded-full bg-opai-red/10 border border-opai-red/20 text-[10px] uppercase tracking-widest font-system font-normal text-opai-red">
              {label}
            </span>
            <h2 className="relative z-10 text-sora-heading-6 font-normal text-white/90">
              {title}
            </h2>
          </div>
          <Link
            href={href}
            className={cn(
              'relative z-10 inline-flex items-center gap-1.5 rounded-full border border-stroke-3/25 bg-white/5 px-4 py-2 text-[12px] font-system font-normal text-white/70 transition-all duration-300 hover:bg-white/10 hover:border-white/30',
            )}
          >
            Read more <PrimaryButtonArrowIcon className="size-3" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TopBanner;
