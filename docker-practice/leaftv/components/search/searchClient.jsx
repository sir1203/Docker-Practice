"use client";

import { Star, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const SearchClient = ({ type, query }) => {
  const router = useRouter();
  const params = useSearchParams();

  const [search, setSearch] = useState(query);
  const [category, setCategory] = useState(type);

  useEffect(() => {
    const timer = setTimeout(() => {
      const searchParams = new URLSearchParams(params);

      if (search) {
        searchParams.set("query", search);
      } else {
        searchParams.delete("query");
      }

      searchParams.set("type", category);

      router.push(`/search?${searchParams.toString()}`);
    }, 600); // debounce delay

    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <div className="flex mx-auto items-center flex-col">
      <h1 className="md:pt-10 pt-6 items-center  font-bold text-2xl md:text-4xl flex gap-4">
        <Star className="max-md:hidden" />
        Discover Your Next Favorite
        <Star className="max-md:hidden" />
      </h1>
      <p className="text-md md:mt-3 mt-2 px-2 max-w-2xl text-center text-neutral-500">
        Find your favorite movie and TV series easily. Type in the title or
        keyword and discover detailed information. Explore our catalogue and
        find what to watch in seconds!
      </p>

      <div className="w-full pt-8 flex justify-center">
        <div className="w-full max-w-4xl md:flex gap-4 p-3 border border-neutral-900 rounded">
          <div className="flex-[5] flex items-center px-4 gap-3">
            <Search />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search here..."
              className="w-full md:text-2xl text-lg font-medium bg-transparent outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchClient;
