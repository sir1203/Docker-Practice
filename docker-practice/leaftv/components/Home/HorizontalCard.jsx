"use client";

import { useHandleRedirect } from "@/lib/actions/RedirectURL";
import { Play } from "lucide-react";
import Image from "next/image";
import React from "react";

const Card = ({ data }) => {
  const handleClick = useHandleRedirect(data);

  return (
    <div className=" group group-hover:animate cursor-pointer relative min-w-0 grow-0  basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6 xl:basis-1/8 xl:basis shrink-0 pt-1  ">
      <div
        onClick={() => handleClick(data)}
        className="group  rounded-lg cursor-pointer  relative min-h-20"
      >
        <div className="relative group cursor-pointer overflow-hidden rounded-md">
          <Image
            src={`https://image.tmdb.org/t/p/w342/${data.poster_path}`}
            alt={data?.title || "Poster"}
            width={342}
            height={513}
            className="
      w-full h-auto object-cover
      transition duration-500 ease-out
      group-hover:scale-110
    "
          />

          {/* Overlay */}
          <div
            className="
    absolute inset-0
    flex flex-col items-center justify-center
    bg-backgroundColor/70 backdrop-blur-[0.5px]
    opacity-0
    group-hover:opacity-110
    transition duration-400
  "
          >
            <Play
              fill="white"
              className="
        h-12 w-12
        transform scale-75
        group-hover:scale-100
        transition duration-300
      "
            />

            <h2
              className="
      absolute bottom-4
      text-center px-2 font-semibold
      translate-y-4
      group-hover:translate-y-0
      transition duration-300 line-clamp-1
    "
            >
              {data.name || data.title}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
