import React from "react";
import Card from "./HorizontalCard";

const HorizontalCardContainer = ({ data }) => {
  return (
    <div className="w-full lg:py-4 py-2.5">
      <div className="flex gap-3 overflow-auto lg:px-4 ">
        {data
          ? data.map((item, index) => <Card key={index} data={item} />)
          : [1, 2, 34, 5, 6, 7, 7, 8].map((item, index) => (
              <Card key={index} data={item} />
            ))}
      </div>
    </div>
  );
};

export default HorizontalCardContainer;
