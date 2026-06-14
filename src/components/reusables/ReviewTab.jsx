"use client";

import Image from "next/image";
import React, { useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const ReviewTab = () => {
  const reviewItems = [
    {
      img: "/images/optimized/home/trustpilot.png",
      rating: "4.4/5",
      count: "150+",
    },
    {
      img: "/images/optimized/reviews/google.svg",
      rating: "4.6/5",
      count: "290+",
    },
    {
      img: "/images/optimized/reviews/host.png",
      rating: "4.5/5",
      count: "300+",
    },
  ];

  const autoplay = useRef(
    Autoplay({
      delay: 2500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      breakpoints: {
        "(min-width: 1024px)": { active: false }, // disable on lg+
      },
    },
    [autoplay.current],
  );

  return (
    <section className="hidden lg:flex">
      <div className="max-w-[978px] mx-auto">
        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-3 gap-4 rounded-xl">
          {reviewItems.map((item, index) => (
            <ReviewCard
              key={index}
              item={item}
              isLast={reviewItems.length === index + 1}
            />
          ))}
        </div>

        {/*Embla Carousel (Below lg) */}
        <div className="lg:hidden rounded-xl overflow-hidden border-0 md:border-2 border-gray-100">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {reviewItems.map((item, index) => (
                <div key={index} className="flex-[0_0_100%] sm:flex-[0_0_50%]">
                  <ReviewCard item={item} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ReviewCard = ({ item, isLast }) => {
  return (
    <div
      className={`flex justify-center items-center px-2 my-0 md:my-4 bg-white ${isLast ? "" : "lg:border-r-2 lg:pr-8 border-gray-100"
        }`}
    >
      <div className="flex gap-3 items-end md:items-center">
        <Image
          quality={90}
          loading="lazy"
          src={item.img}
          alt="company"
          className=" w-[8rem] sm:w-[7rem] h-auto object-contain"
          width={200}
          height={200}
        />
        <section className="flex flex-row md:flex-col justify-end gap-1.5 sm:gap-0 items-center">
          <div className="flex gap-1.5 items-center font-dm_sans">
            <p className="font-medium md:text-[12px]">{item.rating}</p>|
            <p className="font-medium md:text-[12px]">{item.count}</p>
          </div>
          <h6 className="font-dm_sans text-gray-400 font-[300] caption">
            Reviews
          </h6>
        </section>
      </div>
    </div>
  );
};

export default ReviewTab;
