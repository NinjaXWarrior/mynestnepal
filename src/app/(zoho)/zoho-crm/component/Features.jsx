"use client";
import React, { memo, useMemo, useRef, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import Image from "next/image";

// ─── Static data: defined outside component so it's never recreated ───────────
const ROW_CONFIG = [
  {
    tags: ["ARTIFICIAL INTELLIGENCE", "AGENTS", "GENERATIVE AI", "EFFICIENCY", "CANVAS", "CLIENT SCRIPT"],
    direction: "forward" ,
    speed: 0.5,
  },
  {
    tags: ["SALES FORCE AUTOMATION", "FORECASTING", "PIPELINE", "TERRITORY MANAGEMENT", "LAYOUTS"],
    direction: "backward" ,
    speed: 0.4,
  },
  {
    tags: ["LEAD MANAGEMENT", "LEAD CAPTURE", "LEAD ENRICHMENT", "PREDICTIVE SALES", "BUSINESS INTELLIGENCE"],
    direction: "forward" ,
    speed: 0.6,
  },
  {
    tags: ["PROCESS AUTOMATION", "CADENCES", "BLUEPRINT", "PAGE LAYOUTS", "JOURNEY ORCHESTRATION"],
    direction: "backward" ,
    speed: 0.45,
  },
] ;

// ─── Embla carousel options: stable references outside component ──────────────
const EMBLA_OPTIONS = {
  loop: true,
  dragFree: true,
  watchSlides: false,
  watchResize: false, // disable unless layout changes dynamically
  watchDrag: false,   // no user drag needed; saves event listeners
  align: "start" ,
  containScroll: false,
} ;

// ─── Tag pill: memoized to skip re-renders when parent updates ────────────────
const TagPill = memo(({ label }) => (
  <div className="flex-none bg-white/70 backdrop-blur-md text-gray-500 border border-gray-100/80 rounded-xl px-5 py-3 text-xs md:text-sm font-medium tracking-wider shadow-sm whitespace-nowrap">
    {label}
  </div>
));
TagPill.displayName = "TagPill";

const CarouselRow = memo(({ tags, direction, speed }) => {
  // Plugin array memoized on direction + speed; only recreated if those change.
  // AutoScroll must NOT be shared across rows — each needs its own plugin instance.
  const plugins = useMemo(
    () => [
      AutoScroll({
        playOnInit: true,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
        direction,
        speed,
      }),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [direction, speed]
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(EMBLA_OPTIONS, plugins);

  // Ensure AutoScroll is playing after init (guards against hydration timing).
  const onInit = useCallback(() => {
    emblaApi?.plugins()?.autoScroll?.play();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("init", onInit);
    return () => {
      emblaApi.off("init", onInit);
    };
  }, [emblaApi, onInit]);

  // Triple-duplicate so the loop never shows a gap on ultra-wide screens.
  // Memoized so the array isn't rebuilt on every render.
  const tripled = useMemo(() => [...tags, ...tags, ...tags], [tags]);

  return (
    <div className="overflow-hidden w-full select-none" ref={emblaRef}>
      <div className="flex gap-4 py-2 px-4">
        {tripled.map((tag, i) => (
          <TagPill key={i} label={tag} />
        ))}
      </div>
    </div>
  );
});
CarouselRow.displayName = "CarouselRow";

// ─── Background grid: isolated so hero content never triggers its re-render ──
const BackgroundCarousels = memo(() => (
  <div className="absolute inset-0 flex flex-col justify-center gap-2 opacity-40 md:opacity-50 pointer-events-none scale-105 md:scale-110">
    {ROW_CONFIG.map((row, i) => (
      <CarouselRow
        key={i}
        tags={row.tags}
        direction={row.direction}
        speed={row.speed}
      />
    ))}
  </div>
));
BackgroundCarousels.displayName = "BackgroundCarousels";

// ─── Main section ─────────────────────────────────────────────────────────────
export default function Features() {
  return (
    <section className="relative w-full min-height-[600px]  py-28 flex items-center max-w-screen justify-center overflow-hidden!">
      {/* Background image */}
      <div className="absolute inset-0 overflow-visible!">
        <Image
          src="/revamp/zoho/zoho-crm-hero-bg.webp"
          alt="Background Grid"
          fill
          className="object- object-center"
          priority
        />
      </div>

      {/* Frosted blur lens behind hero text */}
      <div className="size-90 w-160 blur-[70px] bg-white absolute z-20 pointer-events-none" />

      {/* Scrolling tag rows */}
      <BackgroundCarousels />

      {/* Hero content */}
      <div className="relative z-30 max-w-3xl mx-auto text-center px-6 flex flex-col items-center justify-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight">
         Features Designed to Make
          <span className="text-blue-600 font-bold block mt-2 animate-fade-in">
            Selling Simpler
          </span>
        </h1>
        <p className="mt-6 text-base md:text-lg lg:text-xl text-gray-700 max-w-xl font-medium leading-relaxed">
          Zoho CRM provides everything you need to capture more leads, run automated follow-ups, and track your sales performance in real time.
        </p>
        <button className="mt-8 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-medium px-8 py-3.5 rounded-lg shadow-lg shadow-blue-600/20 transition-all duration-200 text-sm md:text-base">
         Learn More
        </button>
      </div>
    </section>
  );
}