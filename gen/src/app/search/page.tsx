import SearchResultsList from '@/src/components/blog/search-results-list';
import BlogPagination from '@/src/components/blog/blog-pagination';
import BlogSidebar from '@/src/components/blog/blog-sidebar';
import type { BlogPost, BlogCategory } from '@/src/interface';
import type { ApiPost } from '@/src/interface/api';
import { apiPostsToBlogPosts } from '@/src/utils/apiTransformers';
import { getPosts } from '@/src/services/posts';
import { getCategories } from '@/src/services/categories';
import { apiCategoriesToBlogCategories } from '@/src/utils/apiTransformers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

interface SearchPageProps {
  searchParams: Promise<{
    q?: string | string[];
    page?: string | string[];
  }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const params = await searchParams;
  const searchValue = params.q ? (typeof params.q === 'string' ? params.q : params.q[0]) : null;

  return {
    title: searchValue
      ? `Search results for "${searchValue}" | MavericksAI Blog`
      : 'Search | MavericksAI Blog',
    description: searchValue
      ? `Browse search results for "${searchValue}" on MavericksAI Blog — practical legal, governance, risk, and compliance briefings.`
      : 'Search the MavericksAI Blog for practical legal, governance, risk, and compliance briefings.',
    openGraph: {
      title: searchValue
        ? `Search results for "${searchValue}" | MavericksAI Blog`
        : 'Search | MavericksAI Blog',
      description: searchValue
        ? `Browse search results for "${searchValue}" on MavericksAI Blog — practical legal, governance, risk, and compliance briefings.`
        : 'Search the MavericksAI Blog for practical legal, governance, risk, and compliance briefings.',
      type: 'website',
      images: [
        {
          url: 'https://res.cloudinary.com/dqi7g7lky/image/upload/v1798547284/MavericksAI-Global-GRC-and-Legal-AI-Platform-12-29-2026_04_27_AM_z8ifm6.png',
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: searchValue
        ? `Search results for "${searchValue}" | MavericksAI Blog`
        : 'Search | MavericksAI Blog',
      description: searchValue
        ? `Browse search results for "${searchValue}" on MavericksAI Blog — practical legal, governance, risk, and compliance briefings.`
        : 'Search the MavericksAI Blog for practical legal, governance, risk, and compliance briefings.',
      images: [
        'https://res.cloudinary.com/dqi7g7lky/image/upload/v1798547284/MavericksAI-Global-GRC-and-Legal-AI-Platform-12-29-2026_04_27_AM_z8ifm6.png',
      ],
    },
  };
}

const SearchPage = async ({ searchParams }: SearchPageProps) => {
  const params = await searchParams;
  const searchValue = params.q
    ? typeof params.q === 'string'
      ? params.q
      : params.q[0]
    : null;
  const pageParam = params.page
    ? typeof params.page === 'string'
      ? params.page
      : params.page[0]
    : null;
  const currentPage = pageParam ? Math.max(1, Number(pageParam) || 1) : 1;

  if (!searchValue) {
    notFound();
  }

  let categories: BlogCategory[] = [];
  try {
    const apiCategories = await getCategories();
    categories = apiCategoriesToBlogCategories(apiCategories);
  } catch {
    // Categories are non-critical
  }

  let posts: BlogPost[] = [];
  let totalPages = 1;

  try {
    const apiResponse = await getPosts({
      q: searchValue,
      page: currentPage,
      per_page: 12,
    });
    const apiPosts: ApiPost[] = apiResponse.data;
    posts = apiPostsToBlogPosts(apiPosts);
    totalPages = apiResponse.meta.last_page;
  } catch {
    posts = [];
    totalPages = 1;
  }

  return (
    <section aria-label="Search results page">
      <div className="px-4 lg:px-6 py-12 lg:py-20">
        <div className="max-w-[1400px] mx-auto">
          {/* Search header */}
          <div className="mb-12 lg:mb-16">
            <h1 className="text-sora-heading-3 lg:text-sora-heading-1 font-normal text-white/90 tracking-tight mb-3">
              Search results for<span className="text-opai-cyan"> &quot;{searchValue}&quot;</span>
            </h1>
            <p className="text-tagline-2 font-normal text-opai-cyan/80">
              {posts.length} result{posts.length !== 1 ? 's' : ''} found
            </p>
          </div>

          <div className="grid grid-cols-12 gap-x-8 gap-y-16 lg:gap-y-24">
            <div className="col-span-12 lg:col-span-9">
              <SearchResultsList posts={posts} />

              {totalPages > 1 && (
                <div className="mt-12 lg:mt-20">
                  <BlogPagination
                    totalPages={totalPages}
                    currentPage={currentPage}
                    currentCategory={null}
                    currentCategorySlug={null}
                    currentSearch={searchValue}
                    currentDate={null}
                    pageParam="page"
                  />
                </div>
              )}
            </div>

            <div className="col-span-12 lg:col-span-3 space-y-16">
              <BlogSidebar
                posts={posts}
                categories={categories}
                currentCategory={null}
                currentSearch={searchValue}
                currentCountry={null}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchPage;
