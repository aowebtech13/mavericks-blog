'use client';

import logo from '@/public/images/logo/logo-dark.png';
import MobileMenu from '@/src/components/shared/layout/mobile-menu/mobile-menu';
import MobileMenuButton from './mobile-menu-button';
import { MobileMenuProvider } from '@/src/context/MobileMenuContext';
import { cn } from '@/src/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import CountryDropdown from '@/src/components/blog/country-dropdown';
import { COUNTRIES } from '@/src/data/countries';

const NAV_ITEMS: { label: string; href: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'IMMIGRATION', href: '/category/immigration' },
  { label: 'CIVIL RIGHT', href: '/category/civil-right' },
  { label: 'CONTRACT AND BUSINESS', href: '/category/contract-and-business' },
  { label: 'EMPLOYMENT', href: '/category/employment' },
  { label: 'FAMILY LAW', href: '/category/family-law' },
];

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams?.get('category') ?? '';
  const currentSearch = searchParams?.get('search') ?? '';
  const isHome = currentCategory === '' && currentSearch === '';
  const [query, setQuery] = useState<string>('');

  // Convert NAV_ITEMS to CategoryItem format for mobile menu (exclude Home and Recent)
  const categoryItems = NAV_ITEMS.filter((item) => item.label !== 'Home').map((item) => ({
    label: item.label,
    href: item.href,
  }));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const params = new URLSearchParams();
    if (currentCategory) params.set('category', currentCategory);
    if (currentSearch) params.set('search', currentSearch);
    if (pathname.startsWith('/blog')) params.set('country', searchParams.get('country') ?? '');
    params.set('q', query.trim());
    router.push(`/search?${params.toString()}`);
  };

  return (
    <MobileMenuProvider>
      <header className={cn('border-stroke-3/25 bg-background-4 relative z-40 w-full border-b')}>
        <div className="px-4 lg:px-6">
          <div className="flex h-20 items-center justify-between lg:h-24">
            <div className="flex shrink-0 items-center gap-4">
              <Link href="/">
                <span className="sr-only">Blog</span>
                <figure className="hidden max-w-[220px] lg:block">
                  <Image src={logo} alt="Mavericksai " className="h-auto w-full" priority />
                </figure>
                <figure className="block max-w-[120px] lg:hidden">
                  <Image src={logo} alt="Mavericksai " className="block w-full" priority />
                </figure>
              </Link>
            </div>

            <nav className="hidden items-center gap-8 text-sm font-normal tracking-wider uppercase lg:flex">
              <ul className="flex items-center gap-8">
                {NAV_ITEMS.map((item) => {
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={cn(
                          'transition-colors duration-200',
                          item.label === 'Home'
                            ? isHome
                              ? 'text-white/90'
                              : 'text-white/60 hover:text-white/90'
                            : currentCategory === item.label
                              ? 'text-white/90'
                              : 'text-white/60 hover:text-white/90'
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <form
                onSubmit={handleSearch}
                className="border-stroke-3/25 bg-background-3/40 hidden w-[246px] items-center gap-2 rounded-md border px-3 py-2 xl:flex"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  className="shrink-0 text-white/50"
                >
                  <circle cx={8} cy={8} r={7} stroke="currentColor" strokeWidth={1.5} />
                  <path
                    d="M12 12L14.5 14.5"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                  />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full flex-1 bg-transparent text-sm text-white placeholder-white/30 outline-none"
                />
              </form>
              <CountryDropdown basePath="/search" className="hidden xl:block" />
              <MobileMenuButton />
            </div>
          </div>
        </div>
        <MobileMenu
          menuData={[]}
          categories={categoryItems}
          trendingLabels={[]}
          countries={COUNTRIES}
        />
      </header>
    </MobileMenuProvider>
  );
};

export default Navbar;
