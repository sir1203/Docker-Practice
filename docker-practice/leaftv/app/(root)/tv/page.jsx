import { Compass } from "lucide-react";
import React from "react";
// import VerticalCardContainer from "@/components/VerticalCardContainer";
import { notFound } from "next/navigation";
import { getMyData } from "@/lib/FetchData/getData";
import PageTitle from "@/components/ui/pageTitle";
import PaginationButtons from "@/components/ui/paginationButton";
import VerticalCardContainer from "@/components/ui/verticalCardCont";

const TvScreen = async ({ searchParams }) => {
  const params = await searchParams;
  const page = Number(params?.page) || 1;

  if (page && !/^\d+$/.test(page)) {
    notFound();
  }

  if (page < 1) {
    notFound();
  }

  const data = await getMyData("tv", "popular", page);
  if (!data) {
    return <div />;
  }

  return (
    <div className="flex flex-1 py-16  w-full min-h-screen">
      <div className="flex  flex-1 flex-col md:pt-10 pt-8 md:px-10  w-full xxl">
        <PageTitle
          title={"Discover TV Shows"}
          myicon={<Compass size={32} className="text-myColor" />}
          dis={
            "Find TV shows by genre, rating, year, and more. Use the filters and sorting options to explore TMDB’s vast TV show collection."
          }
        />
        <div className="flex-1  md:border rounded-lg md:p-4 border-borderColor md:mt-14 mt-10">
          <VerticalCardContainer data={data.results} />
        </div>
        <div className=" md:mt-13 mt-11">
          <PaginationButtons
            page={data?.page}
            genra={"tv"}
            total_pages={data?.total_pages}
          />
        </div>
      </div>
    </div>
  );
};

export default TvScreen;
