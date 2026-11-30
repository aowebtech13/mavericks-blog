import RevealAnimation from '@/src/components/animation/reveal-animation';
import BlogSearchBox from '@/src/components/blog/blog-search-box';
import Categories from '@/src/components/blog/categories';
import CountryDropdown from '@/src/components/blog/country-dropdown';
import RecentArticles from '@/src/components/blog/recent-articles';
import TrendingLabels from '@/src/components/blog/trending-labels';
import type { BlogCategory, BlogDateRecord, BlogPost } from '@/src/interface';

interface BlogSidebarProps {
  posts?: BlogPost[];
  categories: BlogCategory[];
  dateRecords?: BlogDateRecord[];
  currentCategory: string | null;
  currentSearch: string | null;
  currentDate?: string | null;
  currentCountry?: string | null;
}

const Widget = ({ children, title }: { children: React.ReactNode; title?: string }) => {
  return (
    <div className="border border-stroke-3/25 rounded-[3px] bg-background-6 p-5">
      {title && (
        <h3 className="text-sora-heading-6 font-normal text-white/90 mb-4 tracking-tight">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};

const BlogSidebar = ({
  posts = [],
  categories,
  currentCategory,
  currentSearch,
  currentCountry = null,
}: BlogSidebarProps) => {
  return (
    <RevealAnimation delay={0.1}>
      <aside className="space-y-8" aria-label="Blog filters and recent articles">
        <Widget title="Search">
          <BlogSearchBox
            defaultValue={currentSearch ?? ''}
            categories={categories.map((cat) => ({ label: cat.label, slug: cat.slug }))}
            defaultCategory={currentCategory ?? ''}
            defaultCountry={currentCountry ?? ''}
          />
        </Widget>

        <Widget title="Categories">
          <Categories
            items={categories}
            currentCategory={currentCategory}
            totalCount={posts.length}
          />
        </Widget>

        <Widget title="Country">
          <CountryDropdown currentCountry={currentCountry} />
        </Widget>

        <Widget title="Recent stories">
          <RecentArticles posts={posts} limit={5} />
        </Widget>

        <Widget title="Trending labels">
          <TrendingLabels items={categories} currentCategory={currentCategory} />
        </Widget>
      </aside>
    </RevealAnimation>
  );
};

export default BlogSidebar;
