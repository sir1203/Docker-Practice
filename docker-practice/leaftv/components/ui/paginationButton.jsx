"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useTransition } from "react";

const PaginationButtons = ({ page, total_pages, genra }) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const gotoPage = (p) => {
    startTransition(() => {
      router.push(`/${genra}?page=${p}`);
    });
  };

  return (
    <div className="flex   space-x-6 md:px-8 md:py-3 rounded-md border-borderColor  max-w-2xl mx-auto items-center justify-center">
      <button
        disabled={page <= 1 || isPending}
        onClick={() => gotoPage(page - 1)}
        className="flex disabled:opacity-50 disabled:cursor-not-allowed  flex-1 items-center  hover:bg-myColor/70 animate cursor-pointer justify-center rounded-md py-3 text-base  font-semibold     border-myColor bg-myColor"
      >
        <ChevronLeft /> Prev
      </button>

      <h1 className=" text-xl  font-semibold">
        {isPending ? "Loading..." : `${page || "NA"} / ${total_pages || "NA"}`}
      </h1>
      <button
        disabled={page >= total_pages || isPending}
        onClick={() => gotoPage(page + 1)}
        className="flex  flex-1 disabled:opacity-50 disabled:cursor-not-allowed items-center   justify-center hover:bg-myColor/70 animate cursor-pointer rounded-md  py-3 text-base font-semibold    border-myColor animate bg-myColor"
      >
        Next <ChevronRight />
      </button>
    </div>
  );
};

export default PaginationButtons;
