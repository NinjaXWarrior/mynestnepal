"use client";
import React from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";

const logos = [
  {
    src: "/images/optimized/trusted/tl1.png",
    alt: "Government of Nepal logo",
    className: "lg:py-8",
  },
  {
    src: "/images/optimized/trusted/logo2.png",
    alt: "CAN logo",
    className: "py-4 lg:py-8",
  },
  {
    src: "/images/optimized/trusted/logo3.png",
    alt: "Bizbazar",
  },
  {
    src: "/images/optimized/trusted/logo4.png",
    alt: "Chaudhary Group",
    className: "py-2",
  },
  { src: "/images/optimized/trusted/logo5.png", alt: "Nagarik logo" },
  { src: "/images/optimized/trusted/logo6.png", alt: "IMS Group logo" },
  {
    src: "/images/optimized/trusted/logo7.png",
    alt: "DHI happier logo",
    className: "py-4 lg:py-8",
  },
  {
    src: "/images/optimized/trusted/logo8.png",
    alt: "ing logo",
    className: "py-4 lg:py-8",
  },
  {
    src: "/images/optimized/trusted/logo9.png",
    alt: "triveni logo",
    className: "py-4 lg:py-8",
  },
];


const TrustedBy = ({ bgColor = "bg-white" }) => {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    AutoScroll({ speed: 1, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);

  const validLogos = logos.filter((logo) => logo?.src && logo?.alt);

  return (
    <section className={`${bgColor}`}>
      <div className=" p-2 lg:p-4 mt-4 container">
        <div className=" flex justify-center">
          <div className="w-full">
            <div
              className={
                "text-center font-normal text-[16px] sm:text-3xl md:text-xl text-black w-full leading-none pb-4"
              }
            >
              Already helping{" "}
              <span className="font-semibold">1000+ brands.</span> Why not
              yours?
            </div>
            {/* mobile */}
            <div className="lg:hidden overflow-hidden" ref={emblaRef}>
              <div className="flex items-center">
                {validLogos.map(({ src, alt, className }, index) => (
                  <div
                    className="flex-[0_0_40%] md:flex-[0_0_25%] min-w-0 px-4"
                    key={`${src}-${index}`}
                  >
                    <div className="relative flex items-center justify-center h-20">
                      <Image
                        width={200}
                        height={100}
                        className={`object-contain pointer-events-none h-full w-full ${className || ""}`}
                        src={src}
                        alt={alt}
                        priority
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* desktop */}
            <div className="hidden lg:flex items-center justify-between gap-x-8 w-full">
              {validLogos.map(({ src, alt, className }, index) => (
                <div
                  className="shrink-0 relative flex items-center justify-center h-24"
                  key={src}
                >
                  <Image
                    width={500}
                    height={500}
                    className={`object-contain pointer-events-none h-full w-[7vw] ${className || ""}`}
                    src={src}
                    alt={alt}
                    priority
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
