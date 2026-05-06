"use client";

import { cn } from "@/lib/utils";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback } from "react";

export default function FeatureCarousel({
  title,
  subtitle,
  features = [],
  bgImage = null,
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 2 },
      "(min-width: 1280px)": { slidesToScroll: 4 },
    },
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      className={`relative w-full overflow-hidden py-[4.5rem] ${
        bgImage ? "" : "bg-[#EBF3FF]"
      }`}
    >
      <div className="container">
        {bgImage && (
          <Image
            fill
            src="/images/optimized/home/blue_frame.png"
            alt="curve"
            className="object-cover"
          />
        )}

        <section className="relative z-[2]">
          {/* Header row */}
          <div className="relative z-10 mb-[58px] flex flex-col gap-14 md:flex-row md:items-end md:justify-between">
            <div>
              <h2
                className={cn(
                  "text-3xl font-[500] leading-[110%]",
                  "sm:text-4xl md:text-[48px] xl:text-[56px]",
                  "max-w-5xl",
                  bgImage ? "text-white" : "text-black",
                )}
              >
                {title}
              </h2>
              {subtitle && (
                <p
                  className={cn(
                    "mt-4 text-lg text-white font-normal max-w-md lg:max-w-xl",
                    bgImage ? "text-white" : "text-black",
                  )}
                >
                  {subtitle}
                </p>
              )}
            </div>

            {/* Navigation buttons */}
            <div className="flex shrink-0 gap-3">
              <button
                onClick={scrollPrev}
                aria-label="Previous"
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-200 active:scale-95 cursor-pointer",
                  bgImage
                    ? "text-white border-white/40  hover:border-white hover:bg-white/10"
                    : "text-black  border-black/80  hover:border-black hover:bg-black/2",
                )}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={scrollNext}
                aria-label="Next"
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-200 active:scale-95 cursor-pointer",
                  bgImage
                    ? "text-white border-white/40  hover:border-white hover:bg-white/10"
                    : "text-black  border-black/80  hover:border-black hover:bg-black/2",
                )}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Embla Carousel */}
          <div className="relative z-10" ref={emblaRef}>
            <div className="flex gap-4">
              {features?.map((feature, idx) => (
                <div
                  key={idx}
                  className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_60%] md:flex-[0_0_45%] lg:flex-[0_0_28%] 2xl:flex-[0_0_28%]"
                >
                  <div className="h-full rounded-2xl bg-white p-6 shadow-lg transition-transform duration-300">
                    {/* Icon Container */}
                    <div
                      className={cn(
                        "mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl",
                        bgImage ? "bg-[#0a2a6e]" : "bg-[#3174F0]",
                      )}
                    >
                      {feature.icon}
                    </div>

                    {/* Title */}
                    <h3 className="mb-5 text-2xl font-medium text-[#000000]">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm leading-[24px] text-[#222] font-medium">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
