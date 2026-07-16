import React from "react";
import { Calendar, Play, Star } from "lucide-react";
import { GetDetails } from "@/lib/FetchData/getData";
import Image from "next/image";
import Link from "next/link";

const TvDetails = async ({ params, searchParams }) => {
  const { id } = await params;

  const MyData = await GetDetails(id, "tv");

  return (
    <div className="flex-1  ">
      <div>
        <div className="relative">
          <Image
            width={500}
            height={110}
            className="md:h-140 h-120 w-full object-cover"
            priority
            src={`https://image.tmdb.org/t/p/w342
/${MyData.poster_path}`}
            alt={MyData.title || "NA"}
          />
          <div className="inset-0 absolute bg-linear-to-t from-backgroundColor bottom-0 left-0" />
          <div className="inset-0 absolute bg-linear-to-b from-90% to-backgroundColor bottom-0 left-0" />

          <div className="absolute max-w-3xl -bottom-10  lg:left-20 left-4">
            <h2 className="md:text-5xl line-clamp-2 text-3xl font-bold">
              {MyData.name || MyData.title}
            </h2>
            <p className="md:text-lg  md:pt-4 pt-2 line-clamp-3 text-neutral-400">
              {MyData.overview}
            </p>
            <div className=" items-center gap-5">
              <div className="flex items-center  flex-wrap gap-1 ">
                {MyData.genres ? (
                  MyData.genres.map((item, index) => (
                    <div
                      key={index}
                      className="bg-neutral-900 mt-2 text-xs font-medium rounded-full px-4 py-2"
                    >
                      {item.name}
                    </div>
                  ))
                ) : (
                  <div>Not Found</div>
                )}
              </div>
            </div>

            <Link
              href={`/watch/tv/${id}?season=1&ep=1`}
              className="md:text-2xl max-w-fit text-xl bg-heroColor/80 px-6 py-2 rounded mt-6 cursor-pointer hover:bg-heroColor/60 font-semibold flex items-center gap-2"
            >
              <Play fill="white" /> Watch now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TvDetails;
