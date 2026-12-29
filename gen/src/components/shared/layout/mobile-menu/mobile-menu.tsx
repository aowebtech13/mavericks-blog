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

const MobileMenu = ({
  menuData,
  categories = [],
  trendingLabels = [],
  countries = [],
}: MobileMenuProps) => {
  const { isOpen, closeMenu } = useMobileMenuContext();
  const pathname = usePathname();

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
            <figure className="max-w-[115px]">
              <Image
                src={logoSmall}
                alt="MavericksAI "
                width={115}
                height={25}
                className="block h-auto w-full"
              />
            </figure>
          </Link>
          <MenuCloseButton />
        </div>

        <div className="scroll-bar mt-6 h-[85vh] w-full overflow-x-hidden overflow-y-auto pb-10">
          <ul className="space-y-2">
            {/* Home link */}
            <li>
              <Link href="/" onClick={closeMenu} className="text-nav-item">
                Home
              </Link>
            </li>

            {/* Client Login link */}
            <li>
              <Link
                href="https://www.mavericksai.tech/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="text-nav-item"
              >
                Client Login
              </Link>
            </li>

            {/* Recent Posts link */}
            <li>
              <Link href="/recent" onClick={closeMenu} className="text-nav-item">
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
                    <Link href={subItem.href} onClick={closeMenu} className="text-nav-item">
                      {subItem.label}
                    </Link>
                  </li>
                ))}
              </MobileMenuItem>
            ))}

            {/* Countries section */}
            {countries.length > 0 && (
              <MobileMenuItem id="countries" title="Countries" hasSubmenu>
                {countries.map((country) => (
                  <li key={country.code}>
                    <Link
                      href={`/blog?country=${country.code}`}
                      onClick={closeMenu}
                      className="nav-link-mobile flex items-center gap-2"
                    >
                      <span className="relative inline-flex size-4 overflow-hidden rounded-sm">
                        <Image
                          src={country.flag}
                          alt={country.name}
                          fill
                          sizes="16px"
                          className="object-cover"
                          unoptimized
                        />
                      </span>
                      <span>{country.name}</span>
                    </Link>
                  </li>
                ))}
              </MobileMenuItem>
            )}

            {/* Categories section */}
            {categories.length > 0 && (
              <MobileMenuItem id="categories" title="Categories" hasSubmenu>
                {categories.map((cat) => (
                  <li key={cat.href + cat.label}>
                    <Link href={cat.href} onClick={closeMenu} className="text-nav-item">
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </MobileMenuItem>
            )}

            {/* Trending labels section */}
            {trendingLabels.length > 0 && (
              <MobileMenuItem id="trending-labels" title="Trending label" hasSubmenu>
                {trendingLabels.map((tag) => (
                  <li key={tag.href + tag.label}>
                    <Link href={tag.href} onClick={closeMenu} className="text-nav-item">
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
