"use client";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

export default function CustomCarousel({ gradient, title, content, slides }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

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

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className=" bg-[#fff8dd] flex flex-col items-center justify-center px-6 py-[3rem] md:py-16 ">
      <div className="text-center mb-[2.5rem] xl:mb-[3rem]  max-w-3xl">
        <h2 className="text-[32px] lg:text-[56px] font-[500] leading-[110%] lg:leading-[60px] mb-5 max-w-3xl">
          <span className=" py-2 ">{title}</span>
        </h2>
        <p className="text-[#000000] text-base md:text-[20px] max-w-3xl mx-auto leading-[120%] lg:leading-[30px] font-[400]">
          {content}
        </p>
      </div>

      {/* Carousel Wrapper */}
      <div className="relative w-full max-w-5xl flex items-center">
        <button
          onClick={scrollPrev}
          aria-label="Previous slide"
          className="absolute -left-10 hidden z-20 w-10 h-10 md:flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors text-2xl select-none"
        >
          <ChevronLeft />
        </button>

        {/* Embla Viewport */}
        <div className="overflow-hidden w-full rounded-3xl" ref={emblaRef}>
          <div className="flex gap-4 pl-4">
            {slides.map((slide) => (
              <div key={slide.id} className="flex-[0_0_100%] min-w-0">
                <div className="flex flex-col md:flex-row rounded-3xl overflow-hidden shadow-sm  md:h-[440px] ">
                  {/* Left: Text panel */}
                  <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center px-6 lg:px-10 lg:px-12 py-6 md:py-10 lg:py-14">
                    <h2 className="text-[24px] sm:text-[32px] lg:text-[44px] font-[500] text-[#1e74e8] leading-[100%] mb-5">
                      {slide.heading}
                    </h2>
                    <p className="text-gray-600 text-[16px] md:text-[18px] mb-5 md:mb-7">
                      {slide.body}
                    </p>
                    <Link
                      href={"#plans"}
                      className="text-[#226DB4] font-semibold text-sm hover:underline w-fit"
                    >
                      {slide.cta}
                    </Link>
                  </div>

                  {/* Right: Visual panel */}
                  <div className="w-full lg:w-1/2  relative overflow-hidden content-center">
                    <Image
                      fill
                      src={"/images/optimized/g-suite/Background.png"}
                      alt="Workspace Carousel Visual"
                      className=" object-cover"
                    />
                    <Image
                      height={415}
                      width={435}
                      src={slide.image}
                      alt="Workspace Carousel Visual"
                      className=" relative object-contain z-[2] h-[300px] md:h-auto w-[350px] md:w-[435px] mx-auto"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={scrollNext}
          aria-label="Next slide"
          className="absolute -right-10 z-20 w-10 h-10 hidden md:flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors text-2xl select-none"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex gap-2 mt-7">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === selectedIndex ? "bg-gray-700 scale-110" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export const GradientTitle = ({ title, content, gradient }) => {
  return (
    <div className="text-center mb-10 max-w-3xl">
      <h1 className="text-5xl font-[500] leading-[50px] mb-4 max-w-3xl">
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage: gradient,
          }}
        >
          {title}
        </span>
      </h1>
      <p className="text-gray-600 text-base md:text-[20px] max-w-xl mx-auto leading-[30px] font-[400]">
        {content}
      </p>
    </div>
  );
};
