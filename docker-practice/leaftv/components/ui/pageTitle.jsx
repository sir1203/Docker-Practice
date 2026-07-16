import React from "react";

const PageTitle = ({ title, dis, myicon }) => {
  return (
    <div className="max-md:px-3">
      <div className="md:text-4xl flex items-center gap-2 text-3xl font-bold ">
        {myicon && myicon} {title}
      </div>
      <p className="md:pt-2   pt-2 text-neutral-500   max-w-xl">{dis}</p>
    </div>
  );
};

export default PageTitle;
