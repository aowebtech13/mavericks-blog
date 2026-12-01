'use client';

import { SearchIcon, CrossIcon } from '@/src/components/shared/icon';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { ComponentPropsWithoutRef } from 'react';

interface BlogSearchBoxProps {
  defaultValue?: string;
}

const BlogSearchBox = (props: Readonly<BlogSearchBoxProps>) => {
  const { defaultValue = '' } = props;
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleSubmit: ComponentPropsWithoutRef<'form'>['onSubmit'] = (e) => {
    e.preventDefault();
    const q = value.trim();
    const params = new URLSearchParams(searchParams.toString());
    if (q) {
      params.set('search', q);
    } else {
      params.delete('search');
    }
    params.delete('page');
    router.push(`/blog?${params.toString()}`);
  };

  const handleReset = () => {
    setValue('');
    const params = new URLSearchParams(searchParams.toString());
    params.delete('search');
    params.delete('page');
    router.push(`/blog?${params.toString()}`);
  };

  const hasValue = value.trim().length > 0;

  return (
    <form className="block" onSubmit={handleSubmit}>
      <div className="relative">
        <input
          type="text"
          placeholder="Search articles..."
          name="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full py-3 pl-4 pr-11 text-white placeholder:text-white/50 bg-background-3/40 border border-stroke-3/25 rounded-lg focus:outline-none focus:border-opai-cyan/60 focus:bg-background-5 transition-all text-tagline-2 font-system"
          autoComplete="off"
        />
        <span className="absolute top-1/2 right-3 -translate-y-1/2 flex items-center gap-1">
          {hasValue ? (
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer p-1 text-white/50 transition-colors hover:text-white"
              aria-label="Clear search"
            >
              <CrossIcon className="size-4 fill-current" />
            </button>
          ) : (
            <button type="submit" className="cursor-pointer p-1 text-white/50 transition-colors hover:text-white" aria-label="Search">
              <SearchIcon className="size-4 fill-current" />
            </button>
          )}
        </span>
      </div>
    </form>
  );
};

export default BlogSearchBox;