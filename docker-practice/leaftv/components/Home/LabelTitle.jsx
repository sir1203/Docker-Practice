import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

import React from "react";

const LabelTitle = ({ title, LinkUrl }) => {
  return (
    <div>
      <div className="flex mt-2 items-center justify-between lg:px-4  ">
        <h2 className="lg:text-3xl flex items-center gap-2 text-[22px] text-white font-bold">
          {/* <div className="h-7 rounded-2xl w-1 bg-heroColor" /> */}
          {title}
        </h2>
        {LinkUrl && (
          <Link
            href={LinkUrl}
            className="flex items-center gap rounded animate px-1 hover:bg-neutral-900 cursor-pointer  text-heroColor"
          >
            see all <ChevronRight />
          </Link>
        )}
      </div>
    </div>
  );
};

export default LabelTitle;
