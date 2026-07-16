import React from "react";
import { Calendar, Play, Star } from "lucide-react";
import { GetDetails } from "@/lib/FetchData/getData";
import Image from "next/image";

const DetailPage = async ({ params, searchParams }) => {
  const { id } = await params;
  const { type } = await searchParams;

  const MyData = await GetDetails(id, type);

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
            alt={MyData.title}
          />
          <div className="inset-0 absolute bg-linear-to-t from-backgroundColor bottom-0 left-0" />
          <div className="inset-0 absolute bg-linear-to-b from-90% to-backgroundColor bottom-0 left-0" />

          <div className="absolute max-w-3xl -bottom-10  lg:left-20 left-4">
            <h2 className="md:text-5xl line-clamp-2 text-3xl font-bold">
              {MyData.name || MyData.title}
            </h2>
            <p className="md:text-lg  md:pt-4 pt-2 line-clamp-3 text-neutral-400">
              {MyData.overview} Lorem ipsum dolor sit amet, consectetur
              adipisicing elit. Eligendi, quo.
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
              {/* <h4 className="text-neutral-600 pt-3 ps- items-center gap-2 flex font-semibold md:text-base text-sm">
                <Calendar className="size-5" />
                {Detail.first_air_date}
              </h4> */}
            </div>

            <button className="md:text-2xl text-xl bg-heroColor/80 px-6 py-2 rounded mt-6 cursor-pointer hover:bg-heroColor/60 font-semibold flex items-center gap-2">
              <Play fill="white" /> Watch now
            </button>
          </div>
        </div>
        {/* Genra  */}
        <div className="text-white mt-20 lg:px-20 px-4">
          {/* Season */}

          {MyData.seasons && (
            <div className="flex-1">
              <div className="text-2xl font-bold mt-8">Seasons</div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 ">
                {MyData.seasons.map((item, index) => (
                  <div
                    key={index}
                    className="mt-6 max-w-lg   hover:bg-neutral-900 cursor-pointer md:p-2"
                  >
                    <Image
                      height={40}
                      width={30}
                      className="h-40 bg-neutral-600 w-full object-cover rounded"
                      src={`https://image.tmdb.org/t/p/w1280/${item.poster_path}`}
                      alt={item.name}
                    />
                    <div className="mt-2 text-xl  font-medium ">
                      Season {item.season_number}
                    </div>
                    <div className="text-neutral-400 text-sm mt-1 line-clamp-2 ">
                      {item.overview}
                    </div>
                    <div className="items-center text-base text-neutral-100 flex mt-2  gap-4">
                      <div className=" ">Episodes {item.episode_count}</div>
                      <div> Rating {item.vote_average}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
