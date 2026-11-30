'use client';

import logo from '@/public/images/logo/logo-dark.png';
import MobileMenu from '@/src/components/shared/layout/mobile-menu/mobile-menu';
import MobileMenuButton from './mobile-menu-button';
import { MobileMenuProvider } from '@/src/context/MobileMenuContext';
import { useNavbarScroll } from '@/src/hooks/useScrollHeader';
import { cn } from '@/src/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getCategories } from '@/src/services/categories';
import { getPopularTags } from '@/src/services/tags';
import { apiCategoriesToBlogCategories } from '@/src/utils/apiTransformers';
import { useSearchParams } from 'next/navigation';

const Navbar = () => {
  const { isScrolled } = useNavbarScroll(150);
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
          'fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-in-out',
          isScrolled ? 'bg-background-5/80 backdrop-blur-md border-b border-stroke-3/25' : 'bg-transparent',
        )}
      >
        <div className="main-container relative z-10">
          <div className="flex items-center justify-between h-16 lg:h-20 px-4 lg:px-0">
            <div className="flex items-center gap-3">
              <Link href="/blog">
                <span className="sr-only">Blog</span>
                <figure className="hidden lg:block max-w-[198px]">
                  <Image src={logo} alt="Mavericksai " className="h-auto w-full" priority />
                </figure>
                <figure className="block max-w-[110px] lg:hidden">
                  <Image src={logo} alt="Mavericksai " className="block w-full" priority />
                </figure>
              </Link>
            </div>
            <nav className="hidden items-center gap-8 xl:flex">
              <ul className="flex items-center gap-6">
                <li>
                  <Link
                    href="/blog"
                    className={cn(
                      'text-tagline-3 font-system font-normal transition-colors duration-200',
                      currentCategory === '' ? 'text-white/90' : 'text-white/60 hover:text-white/90',
                    )}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog/recent"
                    className="text-tagline-3 font-system font-normal text-white/60 transition-colors duration-200 hover:text-white/90"
                  >
                    Recent
                  </Link>
                </li>
              </ul>
            </nav>
            <MobileMenuButton />
          </div>
        </div>
        <MobileMenu menuData={[]} categories={categories} trendingLabels={trendingLabels} />
      </header>
    </MobileMenuProvider>
  );
};

export default Navbar;
