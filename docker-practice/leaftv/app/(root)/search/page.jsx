import { Suspense } from "react";
import SearchClient from "@/components/search/searchClient";
import VerticalCardContainer from "@/components/ui/verticalCardCont";
import { getFilterData, getSearch } from "@/lib/FetchData/getData";

const SearchPage = async ({ searchParams }) => {
  const type = searchParams?.type ?? "movie";
  const query = searchParams?.query?.trim() ?? "";

  let data;

  try {
    data = query ? await getSearch(type, query) : await getFilterData(type, 1);
  } catch {
    data = { results: [] };
  }

  return (
    <div className="flex-1 w-full min-h-screen py-16">
      {/* ✅ FIX IS HERE */}
      <Suspense fallback={<div>Loading search...</div>}>
        <SearchClient type={type} query={query} />
      </Suspense>

      <div className="mt-10 md:px-10">
        <VerticalCardContainer data={data} />
      </div>
    </div>
  );
};

export default SearchPage;
