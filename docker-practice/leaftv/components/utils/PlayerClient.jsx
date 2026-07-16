"use client";

import React, { useState } from "react";
import { Servers } from "@/app/constants/server.provider";

const PlayerClient = ({ id, type = "movie", season, ep }) => {
  const [server, setServer] = useState(Servers[0]);
  const [loading, setLoading] = useState(true);

  const handleServerChange = (item) => {
    if (server.url === item.url) return;

    if (loading) return;

    setLoading(true);
    setServer(item);
  };

  return (
    <div className="relative md:pt-14 pt-16 md:pb-8 pb-5 w-full">
      {/* Loader Overlay
      {loading && (
        <div className="absolute top-[0%] left-[50%] flex flex-col gap-4 items-center justify-center  z-10">
          <div className="w-12 h-12 border-4 border-gray-600 border-t-white rounded-full animate-spin" />

          <div className="text-white text-lg font-medium">
            Loading {server.id}...
          </div>
        </div>
      )} */}

      {/* ALWAYS render iframe */}
      <iframe
        key={server.url}
        src={
          type === "movie"
            ? `${server.url}/${type}/${id}`
            : `${server.url}/${type}/${id}/${season}/${ep}`
        }
        className="w-full  md:h-140 h-50 bg-black"
        allow="encrypted-media"
        allowFullScreen
        onLoad={() => {
          // small delay prevents flicker
          setTimeout(() => setLoading(false), 400);
        }}
      />
      {/* Server Switcher */}
      <div className="flex md:px-20 px-1 z-100 flex-col w-fit md:gap-4 gap-2 max-md:ml-4 mt-4">
        <div className="text-lg font-semibold">Servers</div>

        <div className="flex flex-wrap gap-3">
          {Servers.map((item) => {
            const isActive = server.url === item.url;

            return (
              <button
                key={item.id}
                onClick={() => handleServerChange(item)}
                disabled={loading}
                className={`
        px-4 py-2 rounded-full border
        transition-all duration-300
        active:scale-95

        ${
          isActive
            ? "bg-heroColor text-white shadow-lg border-heroColor"
            : "bg-secondaryColor border-borderColor text-gray-300 hover:bg-neutral-800"
        }

        disabled:opacity-50 disabled:cursor-not-allowed
      `}
              >
                {item.id}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PlayerClient;
