'use client';
import logoSmall from '@/public/images/logo/logo-dark.png';
import MenuCloseButton from '@/src/components/shared/layout/mobile-menu/menu-close-button';
import MobileMenuItem from '@/src/components/shared/layout/mobile-menu/mobile-menu-item';
import { useMobileMenuContext } from '@/src/context/MobileMenuContext';
import { cn } from '@/src/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface MobileMenuItem {
  id: string;
  label: string;
  href: string;
}

export interface MobileMenuGroup {
  id: string;
  title: string;
  submenu: MobileMenuItem[];
}

import { COUNTRIES, type Country } from '@/src/data/countries';

interface CategoryItem {
  label: string;
  href: string;
}

interface MobileMenuProps {
  menuData: MobileMenuGroup[];
  categories?: CategoryItem[];
  trendingLabels?: CategoryItem[];
  countries?: Country[];
}

const MobileMenu = ({ menuData, categories = [], trendingLabels = [] }: MobileMenuProps) => {
  const { isOpen, closeMenu } = useMobileMenuContext();
  const pathname = usePathname();

  const isActiveLink = (href: string) =>
    pathname === href || (href !== '#' && pathname.startsWith(href + '/'));

  const isActiveCategory = (href: string) =>
    href === '/blog' ? pathname === '/blog' : pathname === href || pathname.startsWith(href + '/');

  return (
    <aside
      className={cn(
        'scroll-bar bg-background-13 fixed top-0 right-0 z-9999 h-screen w-full translate-x-full transition-all duration-300 sm:w-1/2 sm:rounded-l-3xl xl:hidden',
        isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      )}
    >
      <div className="space-y-4 p-5 sm:p-8 lg:p-9">
        <div className="flex items-center justify-between">
          <Link href="https://www.mavericksai.tech">
            <span className="sr-only">Blog</span>
            <figure className="max-w-[110px]">
              <Image src={logoSmall} alt="MavericksAI " width={110} height={20} className="block h-auto w-full" />
            </figure>
          </Link>
          <MenuCloseButton />
        </div>

        <div className="scroll-bar mt-6 h-[85vh] w-full overflow-x-hidden overflow-y-auto pb-10">
          <ul className="space-y-2">
            {/* Home link */}
            <li>
              <Link
                href="/"
                onClick={closeMenu}
                className={cn(
                  'font-system text-tagline-3 block text-left transition-all duration-500 ease-in-out py-2.5',
                  isActiveLink('/')
                    ? 'font-semibold text-white'
                    : 'font-normal text-white/70'
                )}
              >
                Home
              </Link>
            </li>

            {/* Recent Posts link */}
            <li>
              <Link
                href="/recent"
                onClick={closeMenu}
                className={cn(
                  'font-system text-tagline-3 block text-left transition-all duration-500 ease-in-out py-2.5',
                  isActiveLink('/recent')
                    ? 'font-semibold text-white'
                    : 'font-normal text-white/70'
                )}
              >
                Recent Posts
              </Link>
            </li>

            {menuData.map((item) => (
              <MobileMenuItem
                key={item.id}
                id={item.id}
                title={item.title}
                hasSubmenu={item.submenu.length > 0}
              >
                {item?.submenu?.map((subItem, idx) => (
                  <li key={subItem.id}>
                    <Link
                      href={subItem.href}
                      onClick={closeMenu}
                      className={cn(
                        'font-system text-tagline-3 ml-4 block text-left transition-all duration-500 ease-in-out',
                        idx === 0 ? 'py-1.5' : 'py-2.5',
                        isActiveLink(subItem.href)
                          ? 'font-semibold text-white'
                          : 'font-normal text-white/70'
                      )}
                    >
                      {subItem.label}
                    </Link>
                  </li>
                ))}
              </MobileMenuItem>
            ))}

            {/* Categories section */}
            {categories.length > 0 && (
              <MobileMenuItem id="categories" title="Categories" hasSubmenu>
                {categories.map((cat, idx) => (
                  <li key={cat.href + cat.label}>
                    <Link
                      href={cat.href}
                      onClick={closeMenu}
                      className={cn(
                        'font-system text-tagline-3 ml-4 block text-left transition-all duration-500 ease-in-out',
                        idx === 0 ? 'py-1.5' : 'py-2.5',
                        isActiveCategory(cat.href)
                          ? 'font-semibold text-white'
                          : 'font-normal text-white/70'
                      )}
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </MobileMenuItem>
            )}

            {/* Trending labels section */}
            {trendingLabels.length > 0 && (
              <MobileMenuItem id="trending-labels" title="Trending label" hasSubmenu>
                {trendingLabels.map((tag, idx) => (
                  <li key={tag.href + tag.label}>
                    <Link
                      href={tag.href}
                      onClick={closeMenu}
                      className={cn(
                        'font-system text-tagline-3 ml-4 block text-left transition-all duration-500 ease-in-out',
                        idx === 0 ? 'py-1.5' : 'py-2.5',
                        isActiveCategory(tag.href)
                          ? 'font-semibold text-white'
                          : 'font-normal text-white/70'
                      )}
                    >
                      {tag.label}
                    </Link>
                  </li>
                ))}
              </MobileMenuItem>
            )}
          </ul>
        </div>
      </div>
    </aside>
  );
};

MobileMenu.displayName = 'MobileMenu';
export default MobileMenu;
