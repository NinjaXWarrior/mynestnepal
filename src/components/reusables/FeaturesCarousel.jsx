"use client";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function FeaturesCarousel({
  list,
  title,
  content,
  titleWidth,
  descWidth,
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    slidesToScroll: 1,
  });

  const [prevDisabled, setPrevDisabled] = useState(true);
  const [nextDisabled, setNextDisabled] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevDisabled(!emblaApi.canScrollPrev());
    setNextDisabled(!emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);
  return (
    <section className="w-full py-12 bg-white container">
      {/* Header */}
      <div
        className={`mb-8 md:mb-12  space-y-5 mx-auto text-center ${titleWidth || "max-w-2xl 2xl:max-w-xl"}`}
      >
        <h2 className="text-[32px] sm:text-[36px] text-center  md:text-[50px] leading-[110%] md:leading-[100%] heading2 ">
          {title}
        </h2>
        <p
          className={`text-[16px] font-normal text-[#0A1616] leading-[24px]  mx-auto ${descWidth || " max-w-xl 2xl:max-w-lg "}  text-center`}
        >
          {content}
        </p>
      </div>

      {/* Mobile/Tablet Carousel — hidden on xl+ */}
      <div className="">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-9">
            {list.map((feature) => (
              <div
                key={feature.title}
                className="flex flex-col flex-[0_0_80%] sm:flex-[0_0_40%] lg:flex-[0_0_22.7%] 2xl:flex-[0_0_23%]"
              >
                <Image
                  height={180}
                  width={284}
                  src={feature.image}
                  alt={feature.alt}
                  className="h-auto w-[284px] object-contain 2xl:w-full 2xl:object-cover"
                />
                <div className="mt-[22px] ">
                  <h3 className="font-bold paragraph mb-[24px]">
                    {feature.title}
                  </h3>
                  <p className="text-[16px] font-normal text-[#0A1616] leading-[24px]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3 sm:hidden">
          <button
            onClick={scrollPrev}
            disabled={prevDisabled}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0A1616] text-[#0A1616] transition-colors hover:bg-[#0A1616] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[#0A1616]"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            onClick={scrollNext}
            disabled={nextDisabled}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0A1616] text-[#0A1616] transition-colors hover:bg-[#0A1616] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[#0A1616]"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
