"use client";

import { cn } from "@/lib/utils";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";

// Default values extracted directly from your image
const defaultFeatures = [
  {
    title: "Simple interface",
    description:
      "Enjoy our crisp, clean UI and access our intuitive tools when you need them.",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
      </svg>
    ),
  },
  {
    title: "Variety of templates",
    description:
      "Adhere to standard document styles to ensure professionalism and consistency across your organization.",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    title: "Focused writing experience",
    description:
      "Zero in on what you are writing now. Focus Typing highlights your current paragraph by blurring the rest of the document.",
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    ),
  },
];

export default function StackedCarousel({
  title = "Writer",
  subtitle = "Minimalistic and easy-to-use word processor crafted mindfully to serve all your writing needs.",
  features = defaultFeatures,
  iconHeader = null,
  className = "",
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      className={cn("w-full py-16 px-4 md:px-8 max-w-7xl mx-auto", className)}
    >
      {/* Header element */}
      <div className="flex items-end justify-between mb-8 container">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            {iconHeader && <div className="shrink-0">{iconHeader}</div>}
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="text-sm md:text-base text-slate-500 font-normal leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* Action Arrows Navigation */}
        <div className="flex gap-2 shrink-0 pb-1 container">
          <button
            onClick={scrollPrev}
            aria-label="Previous slide"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-all hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={scrollNext}
            aria-label="Next slide"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-all hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Embla Viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6 pl-1 py-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_48%] md:flex-[0_0_31%] lg:flex-[0_0_23.5%]"
            >
              {/* Minimal White Card Panel */}
              <div className="h-full min-h-[330px] rounded-2xl bg-white p-7 border border-slate-100/80 shadow-[0_8px_30px_rgb(0,0,0,0.015)] transition-all duration-300 hover:shadow-[0_8px_35px_rgb(0,0,0,0.05)] flex flex-col justify-start">
                {/* Custom Component Icon */}
                {feature.icon && (
                  <div className="mb-5 flex h-10 w-10 items-center justify-start rounded-lg">
                    {feature.icon}
                  </div>
                )}

                {/* Card Title */}
                <h3 className="mb-2.5 text-xl font-semibold text-black tracking-tight">
                  {feature.title}
                </h3>

                {/* Card Text Content */}
                <p className="text-sm leading-relaxed text-gray-700 font-normal">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
