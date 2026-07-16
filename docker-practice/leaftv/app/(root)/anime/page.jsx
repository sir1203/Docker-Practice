import { Cat } from "lucide-react";
import React from "react";

import { notFound } from "next/navigation";
// import { GetAnime } from "@/lib/actions/getMovies";
import PaginationButtons from "@/components/ui/paginationButton";
import PageTitle from "@/components/ui/pageTitle";
import { getFilterData } from "@/lib/FetchData/getData";
import VerticalCardContainer from "@/components/ui/verticalCardCont";

const AnimePage = async ({ searchParams }) => {
  const params = await searchParams;
  const page = Number(params?.page) || 1;

  if (page && !/^\d+$/.test(page)) {
    notFound();
  }

  if (page < 1) {
    notFound();
  }

  const data = await getFilterData(
    "movie",

    "with_genres=16&with_original_language=ja&sort_by=popularity.desc",
  );
  if (!data) {
    return <div />;
  }

  return (
    <div className="flex flex-1 py-16 w-full min-h-screen">
      <div className="flex  flex-1 flex-col md:pt-10 pt-8 md:px-10  w-full xxl">
        <PageTitle
          title={"Anime"}
          myicon={<Cat size={32} className="text-myColor" />}
          dis={
            "Embark on an epic journey with our handpicked collection of anime movies. From action-packed adventures to heartwarming stories, immerse yourself in the best anime cinema."
          }
        />
        <div className="flex-1  md:border rounded-lg md:p-4 border-borderColor md:mt-14 mt-10">
          <VerticalCardContainer data={data.results} />
        </div>
        <div className=" md:mt-13 mt-11">
          <PaginationButtons
            page={data?.page}
            genra={"anime"}
            total_pages={data?.total_pages}
          />
        </div>
      </div>
    </div>
  );
};

export default AnimePage;
