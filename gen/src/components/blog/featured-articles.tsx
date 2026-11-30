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
      <div className="main-container">
        <div className="flex flex-col items-start gap-y-16 lg:flex-row lg:gap-x-14 xl:gap-x-20">
          <BlogSidebar
            posts={allPosts}
            categories={categories}
            dateRecords={dateRecords}
            currentCategory={currentCategory}
            currentSearch={currentSearch}
            currentDate={currentDate}
            currentCountry={currentCountry}
          />

          <RevealAnimation delay={0.2}>
            <div className="w-full flex-auto space-y-40 pb-20 lg:pb-40">
              <div className="space-y-24">
                <div className="grid grid-cols-12 gap-x-6 gap-y-[50px] 2xl:gap-x-10">
                  {categoryGroups.map(([categoryName, categoryPosts]) => (
                    <div
                      key={categoryName}
                      className="col-span-12 lg:col-span-7 xl:col-span-8"
                    >
                      <div className="mb-8">
                        <h2 className="text-sora-heading-5 font-normal text-white/90 tracking-tight">
                          {categoryName}
                        </h2>
                        <span className="mt-2 inline-block h-[1px] w-20 bg-stroke-3/25"></span>
                      </div>
                      <div className="grid grid-cols-12 gap-x-6 gap-y-[40px] lg:gap-x-8 xl:gap-x-12">
                        {categoryPosts.slice(0, 6).map((post) => (
                          <div key={post.slug} className="col-span-12 lg:col-span-6">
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
                      {categoryPosts.length > 6 && (
                        <Link
                          href={`/blog/category/${currentCategorySlug ?? ''}`}
                          className="mt-8 inline-flex items-center gap-1 text-tagline-3 font-system font-normal text-opai-cyan/80 hover:text-opai-cyan transition-colors"
                        >
                          View all {categoryName} posts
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
                </div>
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
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArticles;
