import React from "react";
import { Servers } from "../../../../../constants/server.provider";
import PlayerClient from "@/components/utils/PlayerClient";

const WatchScreen = async ({ params, searchParams }) => {
  const { id } = await params;
  const { season, ep } = await searchParams;

  return (
    <div className="flex-1 w-full  ">
      <div className="relative  h-full w-full">
        {/* <iframe
          src="https://player.videasy.net/movie/299534"
          className="w-full  md:h-140 h-50"
          allowFullScreen
        ></iframe> */}
        <PlayerClient />
      </div>
    </div>
  );
};

export default WatchScreen;
