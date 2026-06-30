"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Data from "@/data/peoples-choice.json";

function StarRating({ count }) {
  const totalStars = 5;
  const filledCount = Math.floor(count ?? 0);

  return (
    <div className="flex gap-1">
      {Array.from({ length: totalStars })?.map((_, i) => (
        <span
          key={i}
          className={`text-[24px] ${i < filledCount ? "text-[#FFC107]" : "text-gray-300"}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function Avatar({ image, name }) {
  const hasValidImage = image && !image.endsWith("/");

  if (hasValidImage) {
    return (
      <Image
        className="w-full h-full object-cover rounded-full size-11.5"
        src={image}
        alt={`${name} avatar`}
        title={name}
        aria-label={`${name} profile picture`}
        width={46}
        height={46}
        loading="lazy"
      />
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center rounded-full  text-white font-semibold uppercase text-sm">
      {name?.charAt(0)}
    </div>
  );
}

function PeoplesChoice({
  bgImage = "",
  bgColor = "",
  trustedText = "rgba(40, 110, 241, 1)",
  trustedBg = "rgba(40, 110, 241, 0.14)",
  list = Data.testimonials,
  title = Data.title,
  tag = Data.tag,
  padding = "py-[2rem]",
  textClassName,
  showStats = false,
  statsColor = "text-white"
}) {
  const autoplayPlugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: false }),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      slidesToScroll: 1,
      breakpoints: {
        "(min-width: 1280px)": { slidesToScroll: 1 },
      },
    },
    [autoplayPlugin.current],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi],
  );

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi],
  );

  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi],
  );

  return (
    <section
      className={`${padding} bg-cover bg-center bg-no-repeat overflow-hidden`}
      style={{
        backgroundImage: bgImage ? `url(${bgImage})` : "none",
        background: bgColor,
      }}
    >
      <div className={`  mb-12 md:mb-14 container ${showStats ? "flex justify-center lg:justify-between flex-col lg:flex-row gap-8 md:gap-4 items-center" : "flex justify-center mb-12 md:mb-14 items-center"}`}>
        {/* Header */}
        <div className={`max-w-5xl ${showStats ? "text-center lg:text-left" : "text-center flex flex-col justify-center items-center"} `}>
          <p
            className="font-bold text-[14px] mb-5 rounded-full mx-auto lg:mx-0 leading-6 px-5 py-1 w-fit "
            style={{ background: trustedBg, color: trustedText }}
          >
            {tag}
          </p>

          <h3 className={`font-semibold  text-[28px] sm:text-[32px] md:text-[40px] max-w-3xl  leading-tight md:tracking-[-1.5px]  ${textClassName}`}>
            {title}
          </h3>
          <div className={`mx-auto hidden md:flex gap-2 font-medium ${!showStats && "items-center justify-center"} mt-5 ${textClassName}`}>
            <p>{Data.rating_label}</p>
            <Image
              alt="Customer star rating on Google"
              title="Customer star rating on Google"
              aria-label="Customer star rating on Google"
              height={200}
              width={200}
              loading="lazy"
              src="/images/optimized/home/reviews.png"
              className="object-contain mb-px h-5 w-auto"
            />
            <p>{Data.review_count}</p>
            <a
              href={Data.review_link}
              className="underline"
              target="_blank"
              rel="noreferrer"
            >
              reviews on
            </a>
            <Image
              alt="Google Reviews"
              title="Google Reviews"
              aria-label="Google Reviews"
              height={20}
              width={80}
              loading="lazy"
              src="/revamp/user/google.png"
              className="object-contain size-4.25 md:size-6"
            />
          </div>
        </div>

        {
          showStats && (
            <div className={`grid grid-cols-2 gap-6 ${statsColor}`}>
              <div className="flex flex-col items-start justify-center ">
                <h3 className={`${statsColor} text-[30px] md:text-[40px]  font-medium`}>20,000+</h3>
                <p>Clients Served</p>
              </div>
              <div className="flex flex-col items-start justify-center ">
                <h3 className={`${statsColor} text-[30px] md:text-[40px]  font-medium`}>25,000+</h3>
                <p>Service Delivered</p>
              </div>
            </div>
          )
        }
      </div>

      {/* Embla Carousel */}
      <div className="overflow-hidden mt-12" ref={emblaRef}>
        <div className="flex gap-4 px-4">
          {list?.map((testimonial) => (
            <div
              key={testimonial.id}
              className="shrink-0 w-full md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-4rem)/3)] pb-2 min-[1800px]:w-[calc((100%-3rem)/3.5)]!"
            >
              <div className="bg-white border rounded-xl border-gray-200 p-6 h-full flex flex-col">
                <section className="flex justify-between gap-3 items-center mb-3.5">
                  <div className="flex gap-4 items-center">
                    <div className="size-[2.8rem] shrink-0">
                      <Avatar
                        image={testimonial.image}
                        name={testimonial.name}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-[16px]">
                        {testimonial.name}
                      </p>
                      <p className="text-[16px] text-gray-500">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <Image
                    alt=""
                    aria-hidden="true"
                    height={42}
                    width={42}
                    loading="lazy"
                    src="/revamp/user/google.png"
                    className="object-contain w-10.5 h-auto"
                  />
                </section>

                <StarRating count={testimonial.star} />
                <p className="text-base md:text-[18px] mt-5 text-[#1D1E20] md:mt-9 font-normal tracking-normal grow">
                  {testimonial.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PeoplesChoice;