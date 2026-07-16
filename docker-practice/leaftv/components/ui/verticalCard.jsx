"use client";

import { useHandleRedirect } from "@/lib/actions/RedirectURL";
import Image from "next/image";
import React from "react";

const VerticalCard = ({ data }) => {
  const handleClick = useHandleRedirect();

  // ✅ Skeleton when data is null
  if (!data) {
    return (
      <div className="w-full pb-6 p-2">
        <div className="flex flex-col gap-2 rounded-lg animate-pulse">
          <div className="w-full aspect-[2/3] bg-neutral-800 rounded-lg" />
          <div className="h-4 bg-neutral-700 rounded w-3/4" />
          <div className="h-3 bg-neutral-700 rounded w-full" />
          <div className="h-3 bg-neutral-700 rounded w-5/6" />
        </div>
      </div>
    );
  }

  // ✅ Real content
  return (
    <div className="w-full pb-6 p-2">
      <div
        onClick={() => handleClick(data)}
        className="flex flex-col rounded-lg cursor-pointer"
      >
        <Image
          src={`https://image.tmdb.org/t/p/w342${data.poster_path}`}
          alt={data.title || data.name || "NA"}
          width={342}
          height={500}
          className="rounded-lg bg-neutral-700"
        />

        <div className="pt-2 px-1">
          <h1 className="text-white text-[15px] md:text-[17px] line-clamp-1">
            {data.title || data.name}
          </h1>

          <p className="text-sm text-neutral-500 line-clamp-2">
            {data.overview || ""}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerticalCard;
