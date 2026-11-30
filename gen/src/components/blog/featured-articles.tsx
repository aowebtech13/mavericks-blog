import Link from 'next/link';
import RevealAnimation from '@/src/components/animation/reveal-animation';
import BlogPagination from '@/src/components/blog/blog-pagination';
import BlogSidebar from '@/src/components/blog/blog-sidebar';
import { BlogCard } from '@/src/components/shared/ui/card/blog-card';
import type { BlogCategory, BlogDateRecord, BlogPost } from '@/src/interface';
import type { FC } from 'react';

interface FeaturedArticlesProps {
  posts: BlogPost[];
  allPosts: BlogPost[];
  totalPages: number;
  currentPage: number;
  categories: BlogCategory[];
  dateRecords: BlogDateRecord[];
  currentCategory: string | null;
  currentCategorySlug: string | null;
  currentSearch: string | null;
  currentDate: string | null;
  currentCountry: string | null;
}

const categoryLabel = (post: BlogPost) => post.category?.trim() || post.tags?.[0] || 'Blog';

const groupByCategory = (posts: BlogPost[]) => {
  const groups = new Map<string, BlogPost[]>();
  posts.forEach((post) => {
    const key = categoryLabel(post);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(post);
  });
  return Array.from(groups.entries()).sort((a, b) => b[1].length - a[1].length);
};

const FeaturedArticles: FC<FeaturedArticlesProps> = ({
  posts,
  allPosts,
  totalPages,
  currentPage,
  categories,
  dateRecords,
  currentCategory,
  currentCategorySlug,
  currentSearch,
  currentDate,
  currentCountry,
}) => {
  const categoryGroups = groupByCategory(posts);

  return (
    <section aria-label="Blog listing">
      <div className="px-4 lg:px-6 py-12 lg:py-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-12 gap-x-8 gap-y-16 lg:gap-y-24">
            <div className="col-span-12 lg:col-span-8">
              <div className="space-y-20">
                {categoryGroups.map(([categoryName, categoryPosts]) => (
                  <div key={categoryName} className="mb-12">
                    <div className="flex items-center gap-3 mb-8">
                      <h2 className="text-sora-heading-5 lg:text-sora-heading-4 font-normal text-white/90 tracking-tight">
                        {categoryName}
                      </h2>
                      <span className="h-[1px] w-24 flex-grow bg-stroke-3/25"></span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                      {categoryPosts.slice(0, 9).map((post) => (
                        <div key={post.slug}>
                          <BlogCard
                            title={post.title}
                            href={`/blog/${post.slug}`}
                            imageSrc={post.thumbnail}
                            imageAlt={post.title}
                            author={post.author}
                            authorImageSrc={post.authorImage}
                            date={post.publishDate}
                            category={categoryLabel(post)}
                          />
                        </div>
                      ))}
                    </div>
                    {categoryPosts.length > 9 && (
                      <Link
                        href={`/blog/category/${currentCategorySlug ?? ''}`}
                        className="mt-6 inline-flex items-center gap-2 text-tagline-3 font-system font-normal text-opai-cyan/80 hover:text-opai-cyan transition-colors"
                      >
                        View all {categoryName} stories
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          className="size-3 shrink-0 stroke-current transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden
                        >
                          <path d="M6.75 13.5L11.25 9L6.75 4.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    )}
                  </div>
                ))}
                <div className="mt-12 lg:mt-20">
                  <BlogPagination
                    totalPages={totalPages}
                    currentPage={currentPage}
                    currentCategory={currentCategory}
                    currentCategorySlug={currentCategorySlug}
                    currentSearch={currentSearch}
                    currentDate={currentDate}
                    pageParam="page"
                  />
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 space-y-16">
              <BlogSidebar
                posts={allPosts}
                categories={categories}
                currentCategory={currentCategory}
                currentSearch={currentSearch}
                currentCountry={currentCountry}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArticles;
