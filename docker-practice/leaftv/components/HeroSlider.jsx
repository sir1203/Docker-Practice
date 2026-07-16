"use client";
import { Info, Play } from "lucide-react";
import Image from "next/image";
import React from "react";
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useHandleRedirect } from "@/lib/actions/RedirectURL";

const HeroSlider = ({ data }) => {
  const handleClick = useHandleRedirect();
  return (
    <Carousel
      plugins={[
        Autoplay({
          delay: 4000,
        }),
      ]}
      opts={{ loop: true }}
    >
      <CarouselContent>
        {data.map((item, index) => (
          <CarouselItem key={index}>
            <div>
              <div className="relative   w-full md:h-[69vh] h-[61vh]  overflow-hidden ">
                <div className="absolute  inset-0">
                  <div className="relative w-full h-full">
                    <Image
                      src={`https://image.tmdb.org/t/p/original/${item.backdrop_path}`}
                      width={500}
                      height={100}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bg-linear-to-b from-backgroundColor md:to-30% to-30%  top-0 inset-0" />
                    <div className="absolute inset-0 bg-linear-to-t from-backgroundColor   " />
                    <div className="xxl">
                      <div className="absolute bottom-0  spcae-y-4 px-2  max-w-xl md:px-8 md:pb-8 pb-5">
                        <div className="lg:text-5xl text-white/90 text-2xl line-clamp-1 font-bold">
                          {item.title || "NA"}
                        </div>
                        <div className="lg:pt-3 md:line-clamp-3 line-clamp-2 text-neutral-400">
                          {item.overview}
                        </div>
                        <div className="md:mt-7 mt-5 flex gap-4">
                          <button
                            onClick={() => handleClick(item)}
                            className="bg-white items-center font-semibold  flex gap-2 md:px-6 px-4 py-2 md:py-3 cursor-pointer hover:opacity-80  text-black  "
                          >
                            <Play fill="true" size={23} /> Play Now
                          </button>
                          {/* <button className="bg-neutral-400/20  items-center font-semibold  flex gap-2 md:px-6 px-4 py-2 md:py-3 cursor-pointer hover:opacity-80  text-white  ">
                            <Info size={23} /> Details
                          </button> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default HeroSlider;
