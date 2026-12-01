'use client';

import logo from '@/public/images/logo/logo-dark.png';
import MobileMenu from '@/src/components/shared/layout/mobile-menu/mobile-menu';
import MobileMenuButton from './mobile-menu-button';
import { MobileMenuProvider } from '@/src/context/MobileMenuContext';
import { cn } from '@/src/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const NAV_ITEMS: { label: string; href: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'IMMIGRATION', href: '/category/immigration' },
  { label: 'CIVIL RIGHT', href: '/category/civil-right' },
  { label: 'CONTRACT AND BUSINESS', href: '/category/contract-and-business' },
  { label: 'DEBT AND CONSUMER', href: '/category/debt-and-consumer' },
  { label: 'EMPLOYMENT', href: '/category/employment' },
  { label: 'HOUSING', href: '/category/housing' },
  { label: 'FAMILY LAW', href: '/category/family-law' },
];

const Navbar = () => {
  const searchParams = useSearchParams();
  const currentCategory = searchParams?.get('category') ?? '';
  const currentSearch = searchParams?.get('search') ?? '';
  const isHome = currentCategory === '' && currentSearch === '';

  // Convert NAV_ITEMS to CategoryItem format for mobile menu (exclude Home and Recent)
  const categoryItems = NAV_ITEMS.filter(item => item.label !== 'Home').map(item => ({
    label: item.label,
    href: item.href,
  }));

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
            <nav className="hidden lg:flex items-center gap-8">
              <ul className="flex items-center gap-10 text-sm uppercase tracking-wider font-normal">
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
              <MobileMenuButton />
            </div>
          </div>
        </div>
        <MobileMenu menuData={[]} categories={categoryItems} trendingLabels={[]} />
      </header>
    </MobileMenuProvider>
  );
};

export default Navbar;
