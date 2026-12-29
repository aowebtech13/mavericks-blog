import Link from 'next/link';
import SafeImage from '@/src/components/shared/ui/safe-image';
import type { BlogPost } from '@/src/interface';

interface SearchResultItemProps {
  post: BlogPost;
}

const formatDate = (dateStr: string | undefined): string => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

const SearchResultItem = ({ post }: SearchResultItemProps) => {
  return (
    <article
      key={post.slug}
      className="group border border-stroke-3/25 rounded-md bg-background-6 overflow-hidden transition-all duration-300 hover:border-white/10 hover:bg-background-5"
    >
      <Link href={`/${post.slug}`} className="flex flex-col lg:flex-row gap-0">
        <figure className="h-[120px] w-[160px] shrink-0 overflow-hidden bg-background-4 flex-shrink-0 lg:flex-shrink-0">
          <SafeImage
            src={post.thumbnail}
            alt={post.title}
            width={160}
            height={120}
            className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-105"
          />
        </figure>
        <div className="flex-1 p-5 lg:p-5 flex flex-col justify-between min-w-0">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-system font-normal text-opai-cyan/80 border border-opai-cyan/20 rounded-full bg-white/5 px-2.5 py-[1px] inline-block mb-2 block">
              {post.category?.trim() || post.tags?.[0] || 'Blog'}
            </span>
            <Link href={`/${post.slug}`} className="block">
              <h3 className="text-sora-heading-6 block font-normal text-white/90 transition-colors duration-200 hover:text-white leading-[140%] mb-1 line-clamp-2">
                {post.title}
              </h3>
            </Link>
            <div className="mt-2 flex items-center gap-x-3 text-white/50">
              <figure className="size-5 overflow-hidden rounded-full border border-stroke-3/25 shrink-0">
                <SafeImage
                  src={post.authorImage}
                  alt={post.author}
                  width={40}
                  height={40}
                  className="size-full object-cover"
                />
              </figure>
              <div className="space-y-0.5 flex-grow min-w-0">
                <h4 className="font-system text-[11px] font-normal text-white/80 truncate">{post.author}</h4>
                <p className="font-system text-[10px] flex items-center gap-x-[3px] font-normal text-white/50 truncate">
                  <span>{formatDate(post.publishDate)}</span>
                </p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-tagline-3 font-normal text-white/70 leading-relaxed line-clamp-3">
            {post.description}
          </p>
        </div>
      </Link>
    </article>
  );
};

interface SearchResultsListProps {
  posts: BlogPost[];
}

const SearchResultsList = ({ posts }: SearchResultsListProps) => {
  if (posts.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-sora-heading-5 font-normal text-white/90 mb-3">No results found</h2>
        <p className="text-tagline-2 font-normal text-white/50">
          Try adjusting your search query or browse our categories.
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Search results" className="space-y-4">
      {posts.map((post) => (
        <SearchResultItem key={post.slug} post={post} />
      ))}
    </section>
  );
};

export default SearchResultsList;
