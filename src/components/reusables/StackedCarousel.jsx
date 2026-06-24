"use client";
import { cn } from "@/lib/utils";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback } from "react";

export default function StackedCarousel({
  title = "",
  subtitle = "",
  features = [],
  iconHeader = null,
  className = "",
}) {
  // ── Two independent Embla instances ──
  // Mobile and desktop render different DOM nodes at the same time (one is
  // just hidden via CSS), so they need their own ref + api. Sharing a single
  // emblaRef meant only whichever node mounted last actually got tracked,
  // which is why the mobile arrows didn't reliably control the mobile slider.
  const [emblaRefMobile, emblaApiMobile] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const [emblaRefDesktop, emblaApiDesktop] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const scrollPrevMobile = useCallback(() => emblaApiMobile?.scrollPrev(), [emblaApiMobile]);
  const scrollNextMobile = useCallback(() => emblaApiMobile?.scrollNext(), [emblaApiMobile]);

  const scrollPrevDesktop = useCallback(() => emblaApiDesktop?.scrollPrev(), [emblaApiDesktop]);
  const scrollNextDesktop = useCallback(() => emblaApiDesktop?.scrollNext(), [emblaApiDesktop]);

  return (
    <section className={cn("w-full", className)}>

      {/* ── MOBILE layout (< md) ── */}
      <div className="md:hidden rounded-xl mx-4 py-8">

        {/* Mobile header */}
       <div >
         <div className="flex items-center gap-2.5 mb-2">
          {iconHeader && <div className="shrink-0">{iconHeader}</div>}
          <h2 className="text-xl font-bold tracking-tight text-[#000000]">{title}</h2>
        </div>
        {subtitle && (
          <p className="text-sm text-[#000000] font-normal leading-relaxed mb-6">
            {subtitle}
          </p>
        )}
       </div>

        {/* Divider */}
        <div className="mb-6" />

        {/* Mobile: single active card — embla viewport */}
        <div className="overflow-hidden bg-white rounded-md" ref={emblaRefMobile}>
          <div className="flex gap-4">
            {features.map((feature, idx) => (
              <div key={idx} className="flex-[0_0_100%] min-w-0">
                <div className="flex flex-col items-center text-center py-4 px-2">
                  {feature.icon && (
                    <div className="mb-5 flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-50">
                      {feature.icon}
                    </div>
                  )}
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#000000] font-normal max-w-xs">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile arrows — bottom center */}
        <div className="flex justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={scrollPrevMobile}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-all hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={scrollNextMobile}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-all hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* ── DESKTOP layout (md+) ── */}
      <div className="hidden md:block">

        {/* Desktop header row */}
        <div className="flex items-end justify-between mb-8 px-4 lg:px-8">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-3">
              {iconHeader && <div className="shrink-0">{iconHeader}</div>}
              <h2 className="text-2xl lg:text-[32px] font-bold tracking-tight text-[#000000]">
                {title}
              </h2>
            </div>
            {subtitle && (
              <p className="text-sm md:text-base font-normal leading-relaxed text-[#000000] mt-1">
                {subtitle}
              </p>
            )}
          </div>

          {/* Desktop arrows — top right */}
          <div className="flex gap-2 shrink-0 pb-1">
            <button
              type="button"
              onClick={scrollPrevDesktop}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-all hover:bg-slate-50 active:scale-95 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              onClick={scrollNextDesktop}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-all hover:bg-slate-50 active:scale-95 cursor-pointer"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Desktop embla carousel */}
        <div className="overflow-hidden px-1" ref={emblaRefDesktop}>
          <div className="flex gap-5 pl-4 lg:pl-8 py-3">
             {features.map((feature, idx) => (
              <div
                key={idx}
                className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_48%] md:flex-[0_0_31%] lg:flex-[0_0_22.5%]"
              >
                <div className="h-full min-h-[330px] rounded-2xl bg-white p-7 border border-slate-100/80 shadow-[0_8px_30px_rgb(0,0,0,0.015)] transition-all duration-300 hover:shadow-[0_8px_35px_rgb(0,0,0,0.05)] flex flex-col justify-start">
                  {feature.icon && (
                    <div className="mb-7 flex h-10 w-10 items-center justify-start rounded-lg">
                      {feature.icon}
                    </div>
                  )}
                  <h3 className="mb-2.5 text-xl font-semibold text-[#000000] tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#000000] font-normal">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}