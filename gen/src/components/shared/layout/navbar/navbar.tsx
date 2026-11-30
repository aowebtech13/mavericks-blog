'use client';

import logo from '@/public/images/logo/logo-dark.png';
import MobileMenu from '@/src/components/shared/layout/mobile-menu/mobile-menu';
import MobileMenuButton from './mobile-menu-button';
import { MobileMenuProvider } from '@/src/context/MobileMenuContext';
import { cn } from '@/src/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getCategories } from '@/src/services/categories';
import { getPopularTags } from '@/src/services/tags';
import { apiCategoriesToBlogCategories } from '@/src/utils/apiTransformers';
import { useSearchParams } from 'next/navigation';

const Navbar = () => {
  const [categories, setCategories] = useState<{ label: string; href: string; slug: string }[]>([]);
  const [trendingLabels, setTrendingLabels] = useState<{ label: string; href: string }[]>([]);
  const searchParams = useSearchParams();
  const currentCategory = searchParams?.get('category') ?? '';

  useEffect(() => {
    let cancelled = false;
    Promise.all([getCategories().catch(() => []), getPopularTags().catch(() => [])])
      .then(([apiCategories, apiTags]) => {
        if (cancelled) return;
        const blogCategories = apiCategoriesToBlogCategories(apiCategories);
        setCategories(
          blogCategories.map((cat) => ({
            label: cat.label,
            href: `/blog/category/${cat.slug}`,
            slug: cat.slug,
          }))
        );
        setTrendingLabels(
          (apiTags ?? []).map((tag) => ({
            label: tag.name,
            href: `/blog?tag=${encodeURIComponent(tag.name)}`,
          }))
        );
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <MobileMenuProvider>
      <header
        className={cn(
          'relative z-40 w-full border-b border-stroke-3/25 bg-background-5/40 backdrop-blur-[10px]',
        )}
      >
        <div className="px-4 lg:px-6">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <div className="flex items-center gap-4 shrink-0">
              <Link href="/blog">
                <span className="sr-only">Blog</span>
                <figure className="hidden lg:block max-w-[220px]">
                  <Image src={logo} alt="Mavericksai " className="h-auto w-full" priority />
                </figure>
                <figure className="block max-w-[120px] lg:hidden">
                  <Image src={logo} alt="Mavericksai " className="block w-full" priority />
                </figure>
              </Link>
            </div>
            <nav className="hidden lg:flex items-center gap-8">
              <ul className="flex items-center gap-10 text-sm uppercase tracking-wider font-normal">
                <li>
                  <Link
                    href="/blog"
                    className={cn(
                      'transition-colors duration-200',
                      currentCategory === '' ? 'text-white/90' : 'text-white/60 hover:text-white/90',
                    )}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog/recent"
                    className="text-white/60 transition-colors duration-200 hover:text-white/90"
                  >
                    Recent
                  </Link>
                </li>
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={cat.href}
                      className={cn(
                        'transition-colors duration-200',
                        currentCategory === cat.label
                          ? 'text-white/90'
                          : 'text-white/60 hover:text-white/90',
                      )}
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-3">
              <MobileMenuButton />
            </div>
          </div>
        </div>
        <MobileMenu menuData={[]} categories={categories} trendingLabels={trendingLabels} />
      </header>
    </MobileMenuProvider>
  );
};

export default Navbar;
