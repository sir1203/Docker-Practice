import { Clapperboard } from "lucide-react";
import React from "react";
// import VerticalCardContainer from "@/components/VerticalCardContainer";
import { notFound } from "next/navigation";
import { getMyData } from "@/lib/FetchData/getData";
import PageTitle from "@/components/ui/pageTitle";
import PaginationButtons from "@/components/ui/paginationButton";
import VerticalCardContainer from "@/components/ui/verticalCardCont";

const MoviePage = async ({ searchParams }) => {
  const params = await searchParams;
  const page = Number(params?.page) || 1;

  if (page && !/^\d+$/.test(page)) {
    notFound();
  }

  if (page < 1) {
    notFound();
  }

  const data = await getMyData("movie", "popular", page);
  if (!data) {
    return <div />;
  }

  return (
    <div className="flex flex-1 py-16  w-full min-h-screen">
      <div className="flex  flex-1 flex-col md:pt-10 pt-8 md:px-10  w-full xxl">
        <PageTitle
          title={"Discover Movies"}
          myicon={<Clapperboard size={32} className="text-myColor" />}
          dis={
            " Uncover hidden gems and new releases in the world of cinema. Dive into a sea of movies waiting to be discovered by you."
          }
        />
        <div className="flex-1  md:border rounded-lg md:p-4 border-borderColor md:mt-14 mt-10">
          <VerticalCardContainer data={data.results} />
        </div>
        <div className=" md:mt-13 mt-11">
          <PaginationButtons
            page={data?.page}
            genra={"movie"}
            total_pages={data?.total_pages}
          />
        </div>
      </div>
    </div>
  );
};

export default MoviePage;
