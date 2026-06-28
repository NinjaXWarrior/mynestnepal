"use client";

import { cn } from "@/lib/utils";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      className={`relative w-full overflow-hidden py-18 bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] "}`}
    >
      <div className="container">

        <section className="relative z-2">
          {/* Header row */}
          <div className="relative z-10 mb-14.5 flex flex-col gap-14 md:flex-row md:items-end md:justify-between">
            <div>
              <h2
                className={cn(
                  "text-3xl font-semibold leading-[110%]",
                  "sm:text-4xl md:text-[48px] ",
                  "max-w-5xl",
                  bgImage ? "text-white!" : "text-black",
                )}
              >
                {title}
              </h2>
              {subtitle && (
                <p
                  className={cn(
                    "mt-4 text-lg text-white font-normal max-w-md lg:max-w-2xl",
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
                  className="min-w-0 cursor-grab  flex-[0_0_85%] sm:flex-[0_0_60%] md:flex-[0_0_45%] lg:flex-[0_0_28%] 2xl:flex-[0_0_28%]"
                >
                  <div className="h-full rounded-2xl bg-white p-8 shadow-lg transition-transform duration-300">
                    {/* Icon container */}
                    <div
                      className={cn(
                        "mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl",
                        bgImage ? "bg-[#0a2a6e]" : "bg-[#3174F0]",
                      )}
                    >
                      {feature.icon}
                    </div>

                    {/* Title */}
                    <h3 className="mb-5 text-2xl font-medium text-[#1A2324]">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-lg leading-6 text-[#414141] font-medium max-w-[90%]">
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
