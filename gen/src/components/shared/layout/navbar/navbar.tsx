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
  const categoryItems = NAV_ITEMS.filter(item => item.label !== 'Home').map(item => ({
    label: item.label,
    href: item.href,
  }));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <MobileMenuProvider>
      <header
        className={cn(
          'relative z-40 w-full border-b border-stroke-3/25 bg-background-4',
        )}
      >
        <div className="px-4 lg:px-6">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <div className="flex items-center gap-4 shrink-0">
              <Link href="/">
                <span className="sr-only">Blog</span>
                <figure className="hidden lg:block max-w-[220px]">
                  <Image src={logo} alt="Mavericksai " className="h-auto w-full" priority />
                </figure>
                <figure className="block max-w-[120px] lg:hidden">
                  <Image src={logo} alt="Mavericksai " className="block w-full" priority />
                </figure>
              </Link>
            </div>

            <nav className="hidden lg:flex items-center gap-8 text-sm uppercase tracking-wider font-normal">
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
                            : 'text-white/60 hover:text-white/90',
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
              <form onSubmit={handleSearch} className="hidden md:flex lg:hidden items-center gap-2 rounded-md border border-stroke-3/25 bg-background-3/40 px-3 py-2 w-[253px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  className="text-white/50 shrink-0"
                >
                  <circle cx={8} cy={8} r={7} stroke="currentColor" strokeWidth={1.5} />
                  <path d="M12 12L14.5 14.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  className="flex-1 bg-transparent text-sm text-white placeholder-white/30 outline-none w-full"
                />
              </form>
              <CountryDropdown basePath={pathname} className="hidden md:block lg:hidden" />
              <MobileMenuButton />
            </div>
          </div>
        </div>
        <MobileMenu menuData={[]} categories={categoryItems} trendingLabels={[]} countries={COUNTRIES} />
      </header>
    </MobileMenuProvider>
  );
};

export default Navbar;
