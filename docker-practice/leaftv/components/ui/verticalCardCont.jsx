import React from "react";
import VerticalCard from "./verticalCard";

const SKELETON_COUNT = 8;

const VerticalCardContainer = ({ data, loading }) => {
  const items = data?.results ?? data ?? [];

  if (loading) {
    return (
      <div
        className="
          grid
          grid-cols-2
          md:[grid-template-columns:repeat(auto-fill,minmax(16rem,1fr))]
        "
      >
        {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
          <VerticalCard key={index} data={null} />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center text-neutral-400 py-10">No content found</div>
    );
  }

  return (
    <div
      className="
        grid
        grid-cols-2
        md:[grid-template-columns:repeat(auto-fill,minmax(16rem,1fr))]
      "
    >
      {items.map((item, index) => (
        <VerticalCard key={index} data={item} />
      ))}
    </div>
  );
};

export default VerticalCardContainer;
